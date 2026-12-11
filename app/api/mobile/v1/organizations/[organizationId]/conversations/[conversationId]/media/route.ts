import {
  getMessagingActorFromSession,
  getMobileSession,
  jsonCreated,
  jsonError,
  requireSession,
} from "@/lib/mobile/http";
import { prisma } from "@/lib/prisma";
import { saveMessagingUpload } from "@/lib/upload-file.server";
import { publishMobileEvent } from "@/lib/mobile/realtime";
import {
  canSendMessages,
  messagingDeniedMessage,
} from "@/lib/messaging/messaging-policy";
import {
  MessagingError,
  assertConversationAllowsHumanReply,
} from "@/lib/messaging/messaging-service";
import {
  MESSAGING_MAX_BODY_LENGTH,
  MESSAGING_RATE_LIMIT_PER_MINUTE,
  sanitizeMessageBody,
} from "@/lib/messaging/messaging-types";
import type { MessageAttachmentKind } from "@/prisma/generated/prisma/client";
import path from "node:path";

export const runtime = "nodejs";

type Ctx = {
  params: Promise<{ organizationId: string; conversationId: string }>;
};

function kindFromFile(file: File): MessageAttachmentKind | null {
  const mime = (file.type || "").toLowerCase();
  const ext = path.extname(file.name).toLowerCase();
  // Aligné sur ALLOWED_* (pas de GIF / SVG).
  if (
    ["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(mime) ||
    [".png", ".jpg", ".jpeg", ".webp"].includes(ext)
  ) {
    return "IMAGE";
  }
  if (
    mime.startsWith("audio/") ||
    [".mp3", ".m4a", ".aac", ".wav", ".ogg"].includes(ext)
  ) {
    return "AUDIO";
  }
  if (
    ["video/mp4", "video/webm"].includes(mime) ||
    [".mp4", ".webm"].includes(ext)
  ) {
    return mime.startsWith("audio/") ? "AUDIO" : "VIDEO";
  }
  if (
    mime === "application/pdf" ||
    [".pdf", ".doc", ".docx"].includes(ext)
  ) {
    return "FILE";
  }
  return null;
}

/**
 * Vérifie la signature binaire (« magic bytes ») du fichier.
 *
 * MIME et extension viennent du client : un HTML/SVG renommé `photo.png`
 * ou envoyé en `audio/mpeg` passait la liste blanche. On exige que le
 * contenu réel corresponde au type annoncé.
 */
async function contentMatchesKind(
  file: File,
  kind: MessageAttachmentKind,
): Promise<boolean> {
  const b = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  if (b.length < 4) return false;
  const ascii = (from: number, to: number) =>
    String.fromCharCode(...Array.from(b.subarray(from, to)));
  const isPng = b[0] === 0x89 && ascii(1, 4) === "PNG";
  const isJpeg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const isRiff = ascii(0, 4) === "RIFF";
  const isWebp = isRiff && ascii(8, 12) === "WEBP";
  const isWave = isRiff && ascii(8, 12) === "WAVE";
  const isIsoMedia = ascii(4, 8) === "ftyp"; // mp4 / m4a / mov
  const isEbml =
    b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3; // webm
  const isOgg = ascii(0, 4) === "OggS";
  const isId3 = ascii(0, 3) === "ID3";
  // Trame MPEG / ADTS (mp3, aac) : 11 bits de synchro à 1.
  const isMpegFrame = b[0] === 0xff && ((b[1] ?? 0) & 0xe0) === 0xe0;
  const isPdf = ascii(0, 4) === "%PDF";
  const isZip = b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04; // docx
  const isOle =
    b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0; // doc

  switch (kind) {
    case "IMAGE":
      return isPng || isJpeg || isWebp;
    case "AUDIO":
      return isId3 || isMpegFrame || isWave || isOgg || isIsoMedia || isEbml;
    case "VIDEO":
      return isIsoMedia || isEbml;
    case "FILE":
      return isPdf || isZip || isOle;
    default:
      return false;
  }
}

/** Envoie un message média (multipart: file + body optionnel). */
export async function POST(request: Request, context: Ctx) {
  try {
    const session = requireSession(await getMobileSession());
    if (!session) return jsonError("Non authentifié.", 401);

    const { organizationId, conversationId } = await context.params;
    const actor = await getMessagingActorFromSession(session, organizationId);

    if (
      !canSendMessages({
        appRole: actor.appRole,
        memberRole: actor.memberRole,
        memberArchived: actor.memberArchived,
        userBanned: actor.userBanned,
        organizationMessagingEnabled: actor.messagingEnabled,
      })
    ) {
      return jsonError(messagingDeniedMessage("send"), 403);
    }

    const participant = await prisma.conversationParticipant.findFirst({
      where: {
        conversationId,
        userId: actor.userId,
        leftAt: null,
        conversation: { organizationId, deletedAt: null },
      },
      select: { id: true },
    });
    if (!participant) return jsonError("Conversation inaccessible.", 404);

    // Même garde que sendMessage (bot notify + groupes verrouillés).
    await assertConversationAllowsHumanReply(conversationId, actor.userId);

    const form = await request.formData();
    const file = form.get("file");
    const caption = sanitizeMessageBody(String(form.get("body") ?? ""), {
      allowStructured: false,
    });
    const clientMessageIdRaw = String(form.get("clientMessageId") ?? "").trim();
    const clientMessageId =
      /^[a-zA-Z0-9:_.-]{1,80}$/.test(clientMessageIdRaw)
        ? clientMessageIdRaw
        : null;

    if (!(file instanceof File) || file.size === 0) {
      return jsonError("Fichier requis.", 400);
    }
    if (caption.length > MESSAGING_MAX_BODY_LENGTH) {
      return jsonError("Légende trop longue.", 400);
    }

    // Nom de fichier : pas de path traversal / caractères bizarres.
    const safeBase = path
      .basename(file.name)
      .replace(/[^\w.\-()+ ]+/g, "_")
      .slice(0, 180);
    if (!safeBase || safeBase === "." || safeBase === "..") {
      return jsonError("Nom de fichier invalide.", 400);
    }

    if (clientMessageId) {
      const existing = await prisma.message.findFirst({
        where: { senderId: actor.userId, clientMessageId },
        select: { id: true, conversationId: true },
      });
      if (existing) {
        return jsonCreated({
          messageId: existing.id,
          conversationId: existing.conversationId,
          reused: true,
        });
      }
    }

    const kind = kindFromFile(file);
    if (!kind) {
      return jsonError(
        "Format non autorisé. Utilisez une image, un PDF, un audio ou une vidéo.",
        400,
      );
    }

    if (!(await contentMatchesKind(file, kind))) {
      return jsonError(
        "Le contenu du fichier ne correspond pas à son format.",
        400,
      );
    }

    const recent = await prisma.message.count({
      where: {
        senderId: actor.userId,
        createdAt: { gte: new Date(Date.now() - 60_000) },
      },
    });
    if (recent >= MESSAGING_RATE_LIMIT_PER_MINUTE) {
      return jsonError("Trop de messages envoyés. Réessayez dans une minute.", 429);
    }

    const saved = await saveMessagingUpload(file);
    const durationRaw = String(form.get("durationMs") ?? "").trim();
    const durationParsed = durationRaw ? Number.parseInt(durationRaw, 10) : NaN;
    const durationMs =
      Number.isFinite(durationParsed) &&
      durationParsed > 0 &&
      durationParsed < 86_400_000
        ? durationParsed
        : null;
    const bodyText = caption || `[${kind.toLowerCase()}]`;

    const message = await prisma.$transaction(async (tx) => {
      const msg = await tx.message.create({
        data: {
          conversationId,
          senderId: actor.userId,
          body: bodyText,
          clientMessageId,
        },
      });
      await tx.messageAttachment.create({
        data: {
          messageId: msg.id,
          kind,
          url: saved.url,
          mimeType: file.type || null,
          sizeBytes: file.size,
          durationMs,
          fileName: safeBase,
        },
      });
      await tx.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
      });
      await tx.conversationParticipant.update({
        where: {
          conversationId_userId: {
            conversationId,
            userId: actor.userId,
          },
        },
        data: { lastReadAt: new Date(), archivedAt: null },
      });
      return msg;
    });

    const participants = await prisma.conversationParticipant.findMany({
      where: { conversationId, leftAt: null },
      select: { userId: true },
    });
    void publishMobileEvent({
      type: "message.created",
      organizationId,
      conversationId,
      messageId: message.id,
      senderId: actor.userId,
      recipientUserIds: participants.map((p) => p.userId),
    });

    return jsonCreated({
      messageId: message.id,
      conversationId,
      attachmentUrl: saved.url,
      kind,
    });
  } catch (error) {
    console.error("MOBILE_MEDIA_ERROR", error);
    if (error instanceof MessagingError) {
      return jsonError(error.message, error.statusCode);
    }
    const message =
      error instanceof Error ? error.message : "Upload média échoué.";
    const safe =
      /non autorisé|vide|taille|format|trop/i.test(message)
        ? message
        : "Upload média échoué.";
    return jsonError(safe, 500);
  }
}

import {
  getMessagingActorFromSession,
  getMobileSession,
  jsonError,
  jsonOk,
  mobileErrorResponse,
  requireSession,
} from "@/lib/mobile/http";
import {
  getMessagingContact,
  searchMessagingRecipients,
} from "@/lib/messaging/messaging-service";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ organizationId: string }> };

export async function GET(request: Request, context: Ctx) {
  try {
    const session = requireSession(await getMobileSession());
    if (!session) return jsonError("Non authentifié.", 401);

    const { organizationId } = await context.params;
    const url = new URL(request.url);
    const userId = url.searchParams.get("userId")?.trim() ?? "";
    const query = url.searchParams.get("q") ?? "";
    const cursor = url.searchParams.get("cursor");

    const actor = await getMessagingActorFromSession(session, organizationId);
    if (userId) {
      const item = await getMessagingContact({
        organizationId,
        actor,
        userId,
      });
      return jsonOk({ item });
    }
    const data = await searchMessagingRecipients({
      organizationId,
      actor,
      query,
      cursor,
    });
    return jsonOk(data);
  } catch (error) {
    return mobileErrorResponse(error, "Recherche échouée.");
  }
}

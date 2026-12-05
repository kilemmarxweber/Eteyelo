import { saveUploadedFile } from "@/lib/upload-file.server";
import { NextResponse } from "next/server";
import { guardUpload, publicUploadError } from "@/lib/security/upload-guard";

export const runtime = "nodejs";

export async function POST(
  request: Request,
): Promise<Response> {
  const denied = await guardUpload(request, { allowAnonymous: true });
  if (denied) return denied;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Aucun fichier reçu.",
        },
        {
          status: 400,
        },
      );
    }

    const savedFile = await saveUploadedFile(file);

    return NextResponse.json(
      {
        ok: true,
        fileName: savedFile.fileName,
        url: savedFile.url,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error("UPLOAD_API_ERROR:", error);

    return NextResponse.json(
      {
        ok: false,
        message: publicUploadError(error, "Erreur lors de l'upload du fichier."),
      },
      {
        status: 500,
      },
    );
  }
}

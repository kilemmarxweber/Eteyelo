import { notFound } from "next/navigation";

import {
  getOnlineLiveFormOptions,
  listOnlineLives,
  resolveOnlineLiveViewer,
} from "@/lib/online-live/service";

import { CoursEnLigneClient } from "./cours-en-ligne-client";

export const dynamic = "force-dynamic";

export default async function CoursEnLignePage({
  params,
}: {
  params: Promise<{ organizationId: string; branchId: string }>;
}) {
  const { organizationId, branchId } = await params;
  const viewer = await resolveOnlineLiveViewer();
  if (viewer.branchId !== branchId) notFound();

  const [items, formOptions] = await Promise.all([
    listOnlineLives(viewer),
    getOnlineLiveFormOptions(viewer),
  ]);

  return (
    <CoursEnLigneClient
      organizationId={organizationId}
      branchId={branchId}
      mode={viewer.mode}
      initialItems={items}
      formOptions={formOptions}
      liveConfigured={Boolean(
        process.env.LIVEKIT_URL?.trim() &&
          process.env.LIVEKIT_API_KEY?.trim() &&
          process.env.LIVEKIT_API_SECRET?.trim(),
      )}
    />
  );
}

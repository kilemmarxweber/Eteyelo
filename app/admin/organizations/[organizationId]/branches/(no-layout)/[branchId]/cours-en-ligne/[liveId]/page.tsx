import { notFound } from "next/navigation";

import {
  getOnlineLiveState,
  OnlineLiveError,
  resolveOnlineLiveViewer,
} from "@/lib/online-live/service";

import { LiveRoom } from "./live-room";

export const dynamic = "force-dynamic";

export default async function OnlineLiveRoomPage({
  params,
  searchParams,
}: {
  params: Promise<{ organizationId: string; branchId: string; liveId: string }>;
  searchParams: Promise<{ start?: string }>;
}) {
  const { organizationId, branchId, liveId } = await params;
  const { start } = await searchParams;
  const viewer = await resolveOnlineLiveViewer();
  if (viewer.branchId !== branchId) notFound();

  let initial;
  try {
    initial = await getOnlineLiveState(viewer, liveId);
  } catch (error) {
    if (error instanceof OnlineLiveError) notFound();
    throw error;
  }

  return (
    <LiveRoom
      liveId={liveId}
      myUserId={viewer.userId}
      backHref={`/admin/organizations/${organizationId}/branches/${branchId}/cours-en-ligne`}
      initial={initial}
      autoStart={start === "1"}
    />
  );
}

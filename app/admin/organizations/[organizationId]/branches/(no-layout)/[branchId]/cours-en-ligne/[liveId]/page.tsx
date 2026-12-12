import { notFound } from "next/navigation";

import { LiveUnavailable } from "@/components/online-live/live-unavailable";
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
  const backHref = `/admin/organizations/${organizationId}/branches/${branchId}/cours-en-ligne`;

  let initial;
  try {
    initial = await getOnlineLiveState(viewer, liveId);
  } catch (error) {
    // Lien partagé ouvert par une personne non concernée : expliquer.
    if (error instanceof OnlineLiveError && error.status === 403) {
      return (
        <LiveUnavailable
          dark
          message={error.message}
          href={backHref}
          hrefLabel="Voir mes cours en ligne"
        />
      );
    }
    if (error instanceof OnlineLiveError) notFound();
    throw error;
  }

  return (
    <LiveRoom
      liveId={liveId}
      myUserId={viewer.userId}
      backHref={backHref}
      initial={initial}
      autoStart={start === "1"}
    />
  );
}

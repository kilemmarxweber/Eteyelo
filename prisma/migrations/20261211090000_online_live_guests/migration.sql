-- Invités nominatifs d'un live (enseignants, personnel, élèves).
-- Migration additive : aucune donnée existante n'est modifiée.

-- CreateEnum
CREATE TYPE "OnlineLiveGuestRole" AS ENUM ('TEACHER', 'STAFF', 'STUDENT');

-- CreateTable
CREATE TABLE "OnlineLiveGuest" (
    "id" TEXT NOT NULL,
    "liveId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "OnlineLiveGuestRole" NOT NULL,
    "invitedById" TEXT,
    "notifiedAt" TIMESTAMP(3),
    "firstJoinedAt" TIMESTAMP(3),
    "lastSeenAt" TIMESTAMP(3),
    "watchedSeconds" INTEGER NOT NULL DEFAULT 0,
    "handRaisedAt" TIMESTAMP(3),
    "canSpeak" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OnlineLiveGuest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OnlineLiveGuest_userId_idx" ON "OnlineLiveGuest"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "OnlineLiveGuest_liveId_userId_key" ON "OnlineLiveGuest"("liveId", "userId");

-- AddForeignKey
ALTER TABLE "OnlineLiveGuest" ADD CONSTRAINT "OnlineLiveGuest_liveId_fkey" FOREIGN KEY ("liveId") REFERENCES "OnlineLive"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveGuest" ADD CONSTRAINT "OnlineLiveGuest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Réplication serveur local : journaliser la nouvelle table dès sa création.
SELECT eteyelo_node_install_capture();

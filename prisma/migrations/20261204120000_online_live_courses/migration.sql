-- CreateEnum
CREATE TYPE "OnlineLiveKind" AS ENUM ('COURSE', 'MEETING');

-- CreateEnum
CREATE TYPE "OnlineLiveStatus" AS ENUM ('SCHEDULED', 'LIVE', 'ENDED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "OnlineLiveAttendanceStatus" AS ENUM ('PRESENT', 'LATE', 'ABSENT', 'EXCUSED');

-- CreateTable
CREATE TABLE "OnlineLive" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "schoolYearId" TEXT,
    "kind" "OnlineLiveKind" NOT NULL DEFAULT 'COURSE',
    "status" "OnlineLiveStatus" NOT NULL DEFAULT 'SCHEDULED',
    "title" TEXT NOT NULL,
    "description" TEXT,
    "courseId" TEXT,
    "teacherId" TEXT,
    "hostUserId" TEXT NOT NULL,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "startedAt" TIMESTAMP(3),
    "endedAt" TIMESTAMP(3),
    "chatEnabled" BOOLEAN NOT NULL DEFAULT true,
    "notifiedAt" TIMESTAMP(3),
    "registerSyncedAt" TIMESTAMP(3),
    "registerSyncedById" TEXT,
    "videoFilter" TEXT,
    "stageRequestsEnabled" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OnlineLive_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OnlineLiveClass" (
    "id" TEXT NOT NULL,
    "liveId" TEXT NOT NULL,
    "classeId" TEXT NOT NULL,

    CONSTRAINT "OnlineLiveClass_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OnlineLiveAttendance" (
    "id" TEXT NOT NULL,
    "liveId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "userId" TEXT,
    "classeId" TEXT,
    "status" "OnlineLiveAttendanceStatus" NOT NULL DEFAULT 'ABSENT',
    "selfReportedAt" TIMESTAMP(3),
    "markedById" TEXT,
    "markedAt" TIMESTAMP(3),
    "firstJoinedAt" TIMESTAMP(3),
    "lastSeenAt" TIMESTAMP(3),
    "watchedSeconds" INTEGER NOT NULL DEFAULT 0,
    "handRaisedAt" TIMESTAMP(3),
    "canSpeak" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OnlineLiveAttendance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OnlineLiveMessage" (
    "id" TEXT NOT NULL,
    "liveId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OnlineLiveMessage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OnlineLive_branchId_status_scheduledAt_idx" ON "OnlineLive"("branchId", "status", "scheduledAt");

-- CreateIndex
CREATE INDEX "OnlineLive_teacherId_idx" ON "OnlineLive"("teacherId");

-- CreateIndex
CREATE INDEX "OnlineLive_hostUserId_idx" ON "OnlineLive"("hostUserId");

-- CreateIndex
CREATE INDEX "OnlineLiveClass_classeId_idx" ON "OnlineLiveClass"("classeId");

-- CreateIndex
CREATE UNIQUE INDEX "OnlineLiveClass_liveId_classeId_key" ON "OnlineLiveClass"("liveId", "classeId");

-- CreateIndex
CREATE INDEX "OnlineLiveAttendance_liveId_userId_idx" ON "OnlineLiveAttendance"("liveId", "userId");

-- CreateIndex
CREATE INDEX "OnlineLiveAttendance_studentId_idx" ON "OnlineLiveAttendance"("studentId");

-- CreateIndex
CREATE UNIQUE INDEX "OnlineLiveAttendance_liveId_studentId_key" ON "OnlineLiveAttendance"("liveId", "studentId");

-- CreateIndex
CREATE INDEX "OnlineLiveMessage_liveId_createdAt_idx" ON "OnlineLiveMessage"("liveId", "createdAt");

-- AddForeignKey
ALTER TABLE "OnlineLive" ADD CONSTRAINT "OnlineLive_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "Branch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLive" ADD CONSTRAINT "OnlineLive_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Cours"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLive" ADD CONSTRAINT "OnlineLive_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "Teacher"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLive" ADD CONSTRAINT "OnlineLive_hostUserId_fkey" FOREIGN KEY ("hostUserId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveClass" ADD CONSTRAINT "OnlineLiveClass_liveId_fkey" FOREIGN KEY ("liveId") REFERENCES "OnlineLive"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveClass" ADD CONSTRAINT "OnlineLiveClass_classeId_fkey" FOREIGN KEY ("classeId") REFERENCES "Classe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveAttendance" ADD CONSTRAINT "OnlineLiveAttendance_liveId_fkey" FOREIGN KEY ("liveId") REFERENCES "OnlineLive"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveAttendance" ADD CONSTRAINT "OnlineLiveAttendance_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveMessage" ADD CONSTRAINT "OnlineLiveMessage_liveId_fkey" FOREIGN KEY ("liveId") REFERENCES "OnlineLive"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OnlineLiveMessage" ADD CONSTRAINT "OnlineLiveMessage_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;


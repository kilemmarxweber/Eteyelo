-- CreateEnum
CREATE TYPE "PayrollSessionPayType" AS ENUM ('SESSION', 'HOURLY');

-- CreateEnum
CREATE TYPE "PayrollSessionPaymentStatus" AS ENUM ('CONFIRMED', 'VOIDED');

-- CreateTable
CREATE TABLE "PayrollSessionPayment" (
    "id" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "branchMemberId" TEXT NOT NULL,
    "teacherId" TEXT,
    "personnelId" TEXT,
    "payType" "PayrollSessionPayType" NOT NULL,
    "sessionDate" DATE NOT NULL,
    "scheduledStart" TIMESTAMP(3) NOT NULL,
    "actualArrival" TIMESTAMP(3) NOT NULL,
    "durationMinutes" INTEGER NOT NULL,
    "graceMinutes" INTEGER NOT NULL DEFAULT 5,
    "initialAmount" DOUBLE PRECISION NOT NULL,
    "rawLateMinutes" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "deductibleMinutes" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ratePerMinute" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "deductionAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "netAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "currency" "CurrencyCode" NOT NULL,
    "status" "PayrollSessionPaymentStatus" NOT NULL DEFAULT 'CONFIRMED',
    "expenseRef" TEXT,
    "validatedById" TEXT NOT NULL,
    "validatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "voidedAt" TIMESTAMP(3),
    "voidedById" TEXT,
    "voidReason" TEXT,
    "replacesId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PayrollSessionPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PayrollSessionPayment_branchId_sessionDate_idx" ON "PayrollSessionPayment"("branchId", "sessionDate");

-- CreateIndex
CREATE INDEX "PayrollSessionPayment_branchId_status_sessionDate_idx" ON "PayrollSessionPayment"("branchId", "status", "sessionDate");

-- CreateIndex
CREATE INDEX "PayrollSessionPayment_branchMemberId_sessionDate_idx" ON "PayrollSessionPayment"("branchMemberId", "sessionDate");

-- CreateIndex
CREATE INDEX "PayrollSessionPayment_expenseRef_idx" ON "PayrollSessionPayment"("expenseRef");

-- CreateIndex
CREATE INDEX "PayrollSessionPayment_replacesId_idx" ON "PayrollSessionPayment"("replacesId");

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "Branch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_branchMemberId_fkey" FOREIGN KEY ("branchMemberId") REFERENCES "BranchMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "Teacher"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_personnelId_fkey" FOREIGN KEY ("personnelId") REFERENCES "Personnel"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_validatedById_fkey" FOREIGN KEY ("validatedById") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_voidedById_fkey" FOREIGN KEY ("voidedById") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayrollSessionPayment" ADD CONSTRAINT "PayrollSessionPayment_replacesId_fkey" FOREIGN KEY ("replacesId") REFERENCES "PayrollSessionPayment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

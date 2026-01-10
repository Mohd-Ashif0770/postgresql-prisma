/*
  Warnings:

  - You are about to drop the column `address` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `contact` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - Added the required column `acceptedTermsAt` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contactNumber` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `passwordHash` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `trialEndAt` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `trialStartAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "address",
DROP COLUMN "contact",
DROP COLUMN "password",
DROP COLUMN "updatedAt",
ADD COLUMN     "acceptedTermsAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "contactNumber" TEXT NOT NULL,
ADD COLUMN     "emailVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isTrialActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "passwordHash" TEXT NOT NULL,
ADD COLUMN     "phoneVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "trialEndAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "trialStartAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "DemoSchedule" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "demoDate" TIMESTAMP(3) NOT NULL,
    "timeSlot" TEXT NOT NULL,

    CONSTRAINT "DemoSchedule_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DemoSchedule_userId_key" ON "DemoSchedule"("userId");

-- AddForeignKey
ALTER TABLE "DemoSchedule" ADD CONSTRAINT "DemoSchedule_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

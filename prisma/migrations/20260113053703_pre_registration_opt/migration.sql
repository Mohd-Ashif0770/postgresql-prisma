/*
  Warnings:

  - The values [EMAIL_VERIFICATION,PHONE_VERIFICATION] on the enum `OtpPurpose` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `userId` on the `Otp` table. All the data in the column will be lost.
  - Added the required column `identifier` to the `Otp` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "OtpPurpose_new" AS ENUM ('REGISTER_PHONE', 'REGISTER_EMAIL');
ALTER TABLE "Otp" ALTER COLUMN "purpose" TYPE "OtpPurpose_new" USING ("purpose"::text::"OtpPurpose_new");
ALTER TYPE "OtpPurpose" RENAME TO "OtpPurpose_old";
ALTER TYPE "OtpPurpose_new" RENAME TO "OtpPurpose";
DROP TYPE "public"."OtpPurpose_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Otp" DROP CONSTRAINT "Otp_userId_fkey";

-- DropIndex
DROP INDEX "Otp_userId_purpose_idx";

-- AlterTable
ALTER TABLE "Otp" DROP COLUMN "userId",
ADD COLUMN     "identifier" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "dbKey" TEXT NOT NULL DEFAULT 'primary';

-- CreateIndex
CREATE INDEX "Otp_identifier_purpose_idx" ON "Otp"("identifier", "purpose");

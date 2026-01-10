/*
  Warnings:

  - The values [MANUFACTORING,HEATHCARE] on the enum `BusinessType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "BusinessType_new" AS ENUM ('MANUFACTURING', 'RETAIL', 'IT_SERVICES', 'FINANCE', 'HEALTHCARE', 'EDUCATION', 'OTHER');
ALTER TABLE "User" ALTER COLUMN "businessType" TYPE "BusinessType_new" USING ("businessType"::text::"BusinessType_new");
ALTER TYPE "BusinessType" RENAME TO "BusinessType_old";
ALTER TYPE "BusinessType_new" RENAME TO "BusinessType";
DROP TYPE "public"."BusinessType_old";
COMMIT;

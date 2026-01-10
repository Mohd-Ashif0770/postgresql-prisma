/*
  Warnings:

  - Added the required column `businessType` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firmType` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "FirmType" AS ENUM ('INDIVIDUAL', 'PARTNERSHIP', 'LLP', 'PRIVATE_LIMITED', 'PUBLIC_LIMITED');

-- CreateEnum
CREATE TYPE "BusinessType" AS ENUM ('MANUFACTORING', 'RETAIL', 'IT_SERVICES', 'FINANCE', 'HEATHCARE', 'EDUCATION', 'OTHER');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "businessType" "BusinessType" NOT NULL,
ADD COLUMN     "firmType" "FirmType" NOT NULL;

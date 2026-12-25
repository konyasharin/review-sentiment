/*
  Warnings:

  - You are about to drop the column `sentiment` on the `Review` table. All the data in the column will be lost.
  - Added the required column `label` to the `Review` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Review" RENAME COLUMN "sentiment" TO "label";

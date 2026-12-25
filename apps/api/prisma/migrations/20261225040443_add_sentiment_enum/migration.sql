-- CreateEnum
CREATE TYPE "Sentiment" AS ENUM ('positive', 'negative');

-- AlterTable
ALTER TABLE "predictions"
ALTER COLUMN "sentiment" TYPE "Sentiment" USING "sentiment"::"Sentiment";

-- AlterTable
ALTER TABLE "reviews"
ALTER COLUMN "label" TYPE "Sentiment" USING "label"::"Sentiment";

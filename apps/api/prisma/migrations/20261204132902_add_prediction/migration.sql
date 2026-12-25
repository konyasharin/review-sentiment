-- CreateTable
CREATE TABLE "Prediction" (
    "id" SERIAL NOT NULL,
    "reviewId" INTEGER NOT NULL,
    "model" TEXT NOT NULL,
    "sentiment" TEXT NOT NULL,
    "delay" INTEGER NOT NULL,
    "cost" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Prediction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Prediction_reviewId_model_key" ON "Prediction"("reviewId", "model");

-- AddForeignKey
ALTER TABLE "Prediction" ADD CONSTRAINT "Prediction_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "Review"("id") ON DELETE CASCADE ON UPDATE CASCADE;

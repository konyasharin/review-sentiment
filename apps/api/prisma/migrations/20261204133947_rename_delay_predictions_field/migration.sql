ALTER TABLE "predictions" RENAME COLUMN "delay" TO "latency_ms";

ALTER TABLE "reviews" RENAME CONSTRAINT "Review_pkey" TO "reviews_pkey";
ALTER TABLE "predictions" RENAME CONSTRAINT "Prediction_pkey" TO "predictions_pkey";
ALTER TABLE "predictions" RENAME CONSTRAINT "Prediction_reviewId_fkey" TO "predictions_reviewId_fkey";
ALTER INDEX "Prediction_reviewId_model_key" RENAME TO "predictions_reviewId_model_key";

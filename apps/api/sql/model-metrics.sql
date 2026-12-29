SELECT p.model,
       COUNT(*) as total,
       ROUND(AVG(p.latency_ms), 2) as avg_latency_ms,
       ROUND(AVG((p.sentiment = r.label)::int), 2) as accuracy
FROM predictions p
JOIN reviews r ON r.id = p."reviewId"
GROUP BY p.model;
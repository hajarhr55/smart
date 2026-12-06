export function getSentiment(reviews) {
  const total = reviews.length;

  if (!total) return null;

  const pos = reviews.filter((r) => r.rating >= 4).length;
  const neu = reviews.filter((r) => r.rating === 3).length;

  const pPos = Math.round((pos / total) * 100);
  const pNeu = Math.round((neu / total) * 100);
  const pNeg = Math.max(0, 100 - pPos - pNeu);

  return { total, pPos, pNeu, pNeg };
}

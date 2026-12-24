// Returns part as a percentage of whole, or 0 when whole is 0 (avoids NaN).
export function safePercent(part, whole) {
  return whole > 0 ? (part / whole) * 100 : 0
}

// Returns the `count` most and least utilised bins.
export function topAndBottom(bins, count = 3) {
  const sorted = [...bins].sort((a, b) => b.utilization - a.utilization)
  return {
    most: sorted.slice(0, count),
    least: sorted.slice(-count).reverse(),
  }
}

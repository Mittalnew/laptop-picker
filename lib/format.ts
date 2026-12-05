/** Format INR with Indian digit grouping, e.g. ₹74,990 */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatStorage(gb: number): string {
  if (gb >= 1024) {
    const tb = gb / 1024;
    return Number.isInteger(tb) ? `${tb} TB` : `${tb.toFixed(1)} TB`;
  }
  return `${gb} GB`;
}

export function formatWeight(kg: number): string {
  return `${kg.toFixed(2).replace(/\.?0+$/, "")} kg`;
}

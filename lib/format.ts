const nf = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });

/** Formats an LKR amount as "Rs. 1,250". */
export function formatLkr(amount: number): string {
  return `Rs. ${nf.format(Math.round(amount))}`;
}

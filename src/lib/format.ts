export function formatEgp(amount: number): string {
  return `${new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
  }).format(amount)} EGP`;
}

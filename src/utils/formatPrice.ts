/** Western digits + English grouping for catalog prices (Space Grotesk / font-price). */
export function formatPrice(amount: number): string {
  return amount.toLocaleString('en-US');
}

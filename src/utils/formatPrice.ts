export function formatPrice(amount: number): string {
  return `от ${amount.toFixed(2).replace('.', ',')} лв.`
}

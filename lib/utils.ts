export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatAmount(value: string): string {
  const numberValue = parseFloat(value.replace(/[^\d.-]/g, ''));
  if (isNaN(numberValue)) {
    return '';
  }
  // Format with commas
  let parts = numberValue.toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

export function parseAmount(value: string): number {
  return parseFloat(value.replace(/,/g, ''));
}


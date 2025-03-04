export function formatCurrency(amount: string) {
  const currency = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(amount.replace(',', '.')))

  return currency
}

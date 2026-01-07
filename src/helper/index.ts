export function formatCurrency(amount: number | string) {
  const currency = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(amount))

  return currency
}

export function convertToCents(amount: string) {
  const normalizedAmount = amount.replace(',', '.')
  const amountInCents = Math.round(Number(normalizedAmount) * 100)
  return amountInCents
}

export function convertCents(cents: number) {
  const amount = cents / 100
  return amount
}

export function formatDate(dateString: string) {
  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(dateString))

  return formattedDate
}

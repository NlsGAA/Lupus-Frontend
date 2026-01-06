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
  const date = new Date(dateString)
  const formattedDate = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  return formattedDate
}

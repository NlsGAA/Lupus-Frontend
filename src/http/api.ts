export const getAllFinancialBills = async () => {
  return await fetch('http://localhost:3333/financial-bill/list').then(
    (response) => response.json()
  )
}

export type FinancialBill = {
  financialBillId: string
}

export type createFinancialBillBody = {
  title: string
  value: string
  dueDate: string
  paymentKey: string
  paid: boolean
}

export const createFinancialBill = async (
  billProperties: createFinancialBillBody
): Promise<FinancialBill> => {
  const res = await fetch('http://localhost:3333/financial-bill/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(billProperties),
  })

  const body = [204, 205, 304].includes(res.status) ? null : await res.text()
  const data: FinancialBill = body ? JSON.parse(body) : {}

  return data
}

export const getTotalAmount = async () => {
  const res = await fetch('http://localhost:3333/wallet/amount').then(
    (response) => response.json()
  )

  return res
}

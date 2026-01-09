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
  value: number
  dueDate: string
  paymentKey: string
  isPaid: boolean
}

export const createFinancialBill = async (
  billProperties: createFinancialBillBody
): Promise<FinancialBill> => {
  const res = await fetch(`http://localhost:3333/financial-bill/create`, {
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

export type updateFinancialBillBody = {
  id: string
  title: string
  valueInCents: number
  dueDate: string
  paymentKey?: string | null
  isPaid: boolean
}

export const updateFinancialBill = async (
  billProperties: updateFinancialBillBody
): Promise<FinancialBill> => {
  const res = await fetch(
    `http://localhost:3333/financial/${billProperties.id}/update`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(billProperties),
    }
  )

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

export type FinancialBillProps = {
  id: string
  userId: string
  title: string
  valueInCents: string
  dueDate: string
  paymentKey?: string
  isPaid: boolean
  createdAt: string
  updatedAt: string
}

export const getBillByPk = async (id: string): Promise<FinancialBillProps> => {
  const res = await fetch(
    `http://localhost:3333/financial-bill/get/${id}`
  ).then((response) => response.json())

  return res
}

export const deleteBill = async (id: string) => {
  const res = await fetch(`http://localhost:3333/financial/${id}/delete`, {
    method: 'DELETE',
  })

  return res
}

export type CreateUserResponse = {
  userId: string
}

export type createUserBody = {
  email: string
  password: string
}

export const createUser = async (
  userProperties: createUserBody
): Promise<CreateUserResponse> => {
  const res = await fetch('http://localhost:3333/user/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userProperties),
  })

  const body = [204, 205, 304].includes(res.status) ? null : await res.text()
  const data: CreateUserResponse = body ? JSON.parse(body) : {}

  return data
}

export type AuthenticateUserResponse = {
  id: number
  email: string
  wallet: {
    balanceInCents: number
    debtInCents: number
  }
}

export const authenticateUser = async (
  userProperties: createUserBody
): Promise<AuthenticateUserResponse> => {
  const res = await fetch('http://localhost:3333/user/authenticate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userProperties),
  })

  const body = [204, 205, 304].includes(res.status) ? null : await res.text()
  const data: AuthenticateUserResponse = body ? JSON.parse(body) : {}

  return data
}

export const getUserWallet = async (
  userId: number
): Promise<{ wallet: { unpaidBillsAmount: number }; unpaidBillsCount: number }> => {
  const res = await fetch(
    `http://localhost:3333/user/wallet/${userId}`
  ).then((response) => response.json())

  console.log(res)

  return res
}

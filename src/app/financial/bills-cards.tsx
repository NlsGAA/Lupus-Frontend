import { convertCents, formatCurrency, formatDate } from '@/helper'
import { getAllFinancialBills } from '@/http/api'
import {
  FinancingCardFooter,
  FinancingCardHeader,
  FinancingCardRoot,
  FinancingCardValue,
} from './financing-card'

interface FinancialBillsProps {
  id: string
  title: string
  valueInCents: number
  dueDate: string
  paymentKey: string
  isPaid: boolean
}

export default async function Bills() {
  const { financialBills } = await getAllFinancialBills()

  if (financialBills.length === 0) {
    return (
      <div className="mt-9 flex justify-center">
        Você ainda não possui nenhuma conta registrada...
      </div>
    )
  }

  return (
    <div>
      {financialBills.map((financialBill: FinancialBillsProps) => (
        <div className="mt-8" key={financialBill.id}>
          <FinancingCardRoot id={financialBill.id} paid={financialBill.isPaid}>
            <FinancingCardHeader
              title={financialBill.title}
              createdBy="Nicolas (fixo)"
            />
            <FinancingCardValue
              value={formatCurrency(convertCents(financialBill.valueInCents))}
              dueDate={formatDate(financialBill.dueDate)}
            />
            <FinancingCardFooter paymentKey={financialBill.paymentKey} />
          </FinancingCardRoot>
        </div>
      ))}
    </div>
  )
}

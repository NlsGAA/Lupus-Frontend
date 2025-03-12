import { formatCurrency } from '@/helper'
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
  value: string
  dueDate: string
  paymentKey: string
  paid: boolean
}

export default async function Bills() {
  const { financialBills } = await getAllFinancialBills()

  return (
    <div>
      {financialBills.map((financialBill: FinancialBillsProps) => (
        <div className="mt-8" key={financialBill.id}>
          <FinancingCardRoot id={financialBill.id} paid={financialBill.paid}>
            <FinancingCardHeader
              title={financialBill.title}
              createdBy="Nicolas"
            />
            <FinancingCardValue
              value={formatCurrency(financialBill.value)}
              dueDate={financialBill.dueDate}
            />
            <FinancingCardFooter paymentKey={financialBill.paymentKey} />
          </FinancingCardRoot>
        </div>
      ))}
    </div>
  )
}

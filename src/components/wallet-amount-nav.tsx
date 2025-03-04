import { formatCurrency } from '@/helper'
import { getTotalAmount } from '@/http/api'
import { Banknote, CreditCard, ListIcon } from 'lucide-react'

interface walletProps {
  debt: string
}

export async function WalletAmountNav() {
  const { walletAmount } = await getTotalAmount()

  const debt = walletAmount.reduce((acc: number, wallet: walletProps) => {
    return acc + Number(wallet.debt.replace(',', '.'))
  }, 0)

  const balance = 700

  const totalAmount = balance - debt

  return (
    <div className="flex items-center justify-between w-full py-2 border-b border-gray-600">
      <div className="flex flex-col flex-1">
        <div className="text-green-600 flex justify-end">
          <Banknote className="mr-1" />
          <span>Saldo: {formatCurrency(balance.toString())}</span>
        </div>

        <div className="flex justify-between items-center">
          <ListIcon className="w-8 h-8" />
          <div className="text-red-700 flex">
            <CreditCard className="mr-1" />
            <span>Dívida: {formatCurrency(debt.toString())}</span>
          </div>
        </div>

        <span className="text-gray-300 flex justify-end">
          Total: {formatCurrency(totalAmount.toString())}
        </span>
      </div>
    </div>
  )
}

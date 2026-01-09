'use client'

import { getUserWallet } from '@/http/api'
import { useEffect, useState } from 'react'
import { convertCents, formatCurrency } from '@/helper'
import { Banknote, CreditCard, ListIcon } from 'lucide-react'

interface walletProps {
  balanceInCents: number
  debtInCents: number
}

export function WalletAmountNav() {
  const [wallet, setWallet] = useState<walletProps>({
    balanceInCents: 0,
    debtInCents: 0,
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')

    if (userData) {
      const { id: userId } = JSON.parse(userData)

      async function fetchUserWallet() {
        const { wallet, unpaidBillsCount } = await getUserWallet(userId)

        setWallet({
          debtInCents: wallet.unpaidBillsAmount,
          balanceInCents: 0
        })
      }

      fetchUserWallet()
    }
  }, [])

  const { balanceInCents, debtInCents } = wallet

  const balance = convertCents(balanceInCents)

  const debt = convertCents(debtInCents)

  const totalAmount = balance - debt

  return (
    <div className="flex items-center justify-between w-full py-2 border-b border-gray-600">
      <div className="flex flex-col flex-1">
        <div className="text-green-600 flex justify-end">
          <Banknote className="mr-1" />
          <span>Saldo: {formatCurrency(balance)}</span>
        </div>

        <div className="flex justify-between items-center">
          <ListIcon className="w-8 h-8" />
          <div className="text-red-700 flex">
            <CreditCard className="mr-1" />
            <span>Dívida: {formatCurrency(debt)}</span>
          </div>
        </div>

        <span className="text-gray-300 flex justify-end">
          Total: {formatCurrency(totalAmount)}
        </span>
      </div>
    </div>
  )
}

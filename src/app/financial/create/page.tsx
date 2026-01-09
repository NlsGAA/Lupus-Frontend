import { WalletAmountNav } from '@/components/wallet-amount-nav'
import { FinancialBillForm } from './form/create-bill-form'

export default function Home() {
  return (
    <main className="max-w-[1240px] mx-auto px-5 py-8 md:py-0">
      <div className="h-dvh flex flex-col items-center">
        <WalletAmountNav />

        <div className="flex items-center justify-center border border-gray-700 p-5 rounded-3xl w-[1240px] mt-10">
          <div className="flex flex-col items-center w-full">
            <h1 className="font-semibold text-4xl">Registrar conta</h1>

            <FinancialBillForm />
          </div>
        </div>
      </div>
    </main>
  )
}

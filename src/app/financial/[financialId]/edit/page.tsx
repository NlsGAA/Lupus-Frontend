import { WalletAmountNav } from '@/components/wallet-amount-nav'
import { getBillByPk } from '@/http/api'
import { FinancialBillEditForm } from './form/edit-bill-form'

interface PageProps {
  params: { financialId: string }
}

export default async function Page({ params }: PageProps) {
  const { financialId } = await params

  const bill = await getBillByPk(financialId)

  console.log(bill)

  return (
    <main className="max-w-[1240px] mx-auto px-5 py-8 md:py-0">
      <div className="h-dvh flex flex-col items-center">
        <WalletAmountNav />

        <div className="flex items-center justify-center border border-gray-700 p-5 rounded-3xl w-[1240px] mt-10">
          <div className="flex flex-col items-center w-full">
            <h1 className="font-semibold text-4xl">Editar conta</h1>

            <FinancialBillEditForm financialBillId={params.financialId} />
          </div>
        </div>
      </div>
    </main>
  )
}

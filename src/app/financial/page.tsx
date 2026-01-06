import { Button } from '@/components/button'
import { WalletAmountNav } from '@/components/wallet-amount-nav'
import { CirclePlus, RefreshCcw } from 'lucide-react'
import Link from 'next/link'
import Bills from './bills-cards'

export default function Home() {
  return (
    <main className="max-w-[1240px] mx-auto px-5 py-8 md:py-0">
      <div className="h-dvh flex items-center flex-col">
        <WalletAmountNav />

        <div className="py-8 w-full">
          <div className="flex items-center justify-between">
            <div className="cursor-pointer">
              <Button type="button">
                <RefreshCcw className="mr-2" />
                Sincronizar
              </Button>
            </div>

            <div>
              <Button asChild>
                <Link className="flex" href="/financial/create">
                  <CirclePlus className="mr-2" />
                  Criar
                </Link>
              </Button>
            </div>
          </div>

          <Bills />
        </div>
      </div>
    </main>
  )
}

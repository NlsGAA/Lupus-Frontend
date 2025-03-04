import { Button } from '@/components/button'
import { WalletAmountNav } from '@/components/wallet-amount-nav'
import {
  Banknote,
  CirclePlus,
  CreditCard,
  ListIcon,
  RefreshCcw,
} from 'lucide-react'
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
                <RefreshCcw />
                Sincronizar
              </Button>
            </div>
            <div className="">
              <Button type="button">
                <CirclePlus />
                Criar
              </Button>
            </div>
          </div>

          <Bills />
        </div>
      </div>
    </main>
  )
}

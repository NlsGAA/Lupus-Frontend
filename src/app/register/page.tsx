import Image from 'next/image'
import grapeIcon from '../../assets/grapeIcon.svg'
import { RegisterForm } from './register-form'

export default function Home() {
  return (
    <main className="max-w-[1240px] mx-auto px-5 py-8 md:py-0">
      <div className="h-dvh flex items-center justify-center flex-col md:flex-row">
        <div className="flex items-center justify-center border border-violet-500 p-5 rounded-3xl">
          <div className="flex flex-col items-center">
            <Image src={grapeIcon} alt="Lupus Icon" width={100} height={40} />
            <h1 className="font-semibold text-4xl">Lupus</h1>
            <h3>Crie sua conta</h3>

            <div className="py-8">
              <RegisterForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

import './globals.css'
import type { Metadata } from 'next'
import { Lora, Mulish } from 'next/font/google'

export const metadata: Metadata = {
  title: 'Lupus - Gerencie suas finanças pessoais',
}

const lora = Lora({
  weight: ['500', '600'],
  subsets: ['latin'],
  variable: '--font-lora',
})

const mulish = Mulish({
  weight: ['400', '600'],
  subsets: ['latin'],
  variable: '--font-mulish',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${mulish.variable}`}>
      <body className="bg-gray-900 text-gray-100 antialiased">{children}</body>
    </html>
  )
}

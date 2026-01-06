'use client'

import { Button } from '@/components/button'
import { IconButton } from '@/components/icon-button'
import { deleteBill } from '@/http/api'
import { Copy, PencilIcon, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { ComponentProps } from 'react'

interface FinancingCardRootProps extends ComponentProps<'div'> {
  id: string
  paid?: boolean
}

export function FinancingCardRoot({
  id,
  paid = false,
  ...props
}: FinancingCardRootProps) {
  const { push } = useRouter()

  async function editCard() {
    push(`/financial/${id}/edit`)
  }

  async function deleteCard() {
    await deleteBill(id)

    push('/financial')
  }

  return (
    <div
      data-paid={paid}
      className="group flex items-center flex-col border-3 border-gray-600 rounded p-8 shadow-xl data-[paid=true]:relative data-[paid=true]:z-10 data-[paid=true]:before:content-[''] data-[paid=true]:before:absolute data-[paid=true]:before:top-0 data-[paid=true]:before:left-0 data-[paid=true]:before:w-full data-[paid=true]:before:h-full data-[paid=true]:before:bg-gray-700 data-[paid=true]:before:opacity-80 "
    >
      {paid && (
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center opacity-0 group-data-[paid=true]:opacity-100">
          <span>PAGO</span>
          <div className="flex gap-2 absolute bottom-2 right-2">
            <Button className="h-8" onClick={editCard}>
              Editar
              <PencilIcon />
            </Button>
            <Button className="h-8" onClick={deleteCard}>
              Excluir
              <X />
            </Button>
          </div>
        </div>
      )}
      <div className="w-full" {...props} />
    </div>
  )
}

interface FinancingCardHeaderProps extends ComponentProps<'div'> {
  title: string
  createdBy: string
}

export function FinancingCardHeader({
  title,
  createdBy,
  ...props
}: FinancingCardHeaderProps) {
  return (
    <div className="flex items-center justify-between w-full text-[18px]">
      <span>{title}</span>
      <div className="font-semibold text-gray-300">
        <span className="opacity-50">Criado por: {createdBy}</span>
      </div>
    </div>
  )
}

interface FinancingCardValueProps extends ComponentProps<'div'> {
  value: string
  dueDate: string
}

export function FinancingCardValue({
  value,
  dueDate,
  ...props
}: FinancingCardValueProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <div>
        <span className="text-gray-300 text-[18px]">Valor: </span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="text-[12px]">
        <span className="text-gray-300 mr-1">Dt. Vencimento:</span>
        <span className="font-semibold">{dueDate}</span>
      </div>
    </div>
  )
}

interface FinancingCardFooterProps extends ComponentProps<'div'> {
  paymentKey: string
}

function copyPaymentKey() {
  console.log('copiado')
}

export function FinancingCardFooter({
  paymentKey,
  ...props
}: FinancingCardFooterProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="text-gray-300">
        <span className="mr-2 text-[18px]">
          Chave de pagamento: {paymentKey ? paymentKey : 'Não informado'}
        </span>
        {!!paymentKey && (
          <IconButton onClick={copyPaymentKey}>
            <Copy className="w-3 h-3" />
          </IconButton>
        )}
      </div>
    </div>
  )
}

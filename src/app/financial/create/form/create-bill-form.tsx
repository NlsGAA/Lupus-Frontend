'use client'

import { Button } from '@/components/button'
import { InputField, InputIcon, InputRoot } from '@/components/input'
import { convertToCents } from '@/helper'
import { createFinancialBill } from '@/http/api'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Calendar,
  CircleDollarSign,
  CloudUpload,
  Feather,
  KeyRound,
} from 'lucide-react'
import { redirect, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'

const financialBillSchema = z.object({
  userId: z.string().min(1),
  title: z.string().min(3, 'Título deve conter no mínimo 3 caracteres.'),
  value: z.string().min(1, 'Preencha o campo valor.'),
  dueDate: z.string().min(1, 'Preencha a data de vencimento.'),
  paymentKey: z.string(),
  isPaid: z.boolean(),
})

type FinancialBillSchema = z.infer<typeof financialBillSchema>

export function FinancialBillForm() {
  const { push } = useRouter()

  const userData = JSON.parse(localStorage.getItem('user') || '{}')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FinancialBillSchema>({
    resolver: zodResolver(financialBillSchema),
  })

  const isPaidChecked = watch('isPaid')

  async function createBill(financialBill: FinancialBillSchema) {
    const { value: amount } = financialBill

    const value = convertToCents(amount)

    const { financialBillId } = await createFinancialBill({
      ...financialBill,
      value,
    })

    toast('Conta financeira criada com sucesso!', { type: 'success' })

    redirect('/financial')
  }

  return (
    <div className="max-w-[1240px] mx-auto px-5 py-8 md:py-0 w-full">
      <form
        onSubmit={handleSubmit((data) => {
          createBill(data)
        })}
      >
        <InputField type="hidden" value={userData.id} {...register('userId')} />

        <div className="py-2">
          <InputRoot>
            <InputIcon>
              <Feather />
            </InputIcon>
            <InputField placeholder="Título da conta" {...register('title')} />
          </InputRoot>
          {errors.title && (
            <p className="text-danger font-semibold">{errors.title.message}</p>
          )}
        </div>

        <div className="py-2">
          <InputRoot>
            <InputIcon>
              <CircleDollarSign />
            </InputIcon>
            <InputField placeholder="Valor" {...register('value')} />
          </InputRoot>
          {errors.value && (
            <p className="text-danger font-semibold">{errors.value.message}</p>
          )}
        </div>

        <div className="py-2">
          <InputRoot>
            <InputIcon>
              <Calendar />
            </InputIcon>
            <InputField type="date" {...register('dueDate')} />
          </InputRoot>
          {errors.dueDate && (
            <p className="text-danger font-semibold">
              {errors.dueDate.message}
            </p>
          )}
        </div>

        <div className="py-2">
          <InputRoot>
            <InputIcon>
              <KeyRound />
            </InputIcon>
            <InputField
              type="text"
              placeholder="Chave de pagamento"
              {...register('paymentKey')}
            />
          </InputRoot>
        </div>

        <div className="py-2 text-[17px] font-semibold flex items-center">
          <input
            type="checkbox"
            className="mr-2 h-5 w-5 accent-violet-500"
            {...register('isPaid')}
          />
          <span>A conta está paga?</span>
        </div>

        {isPaidChecked && (
          <div className="mb-1 p-3">
            <p>Anexar comprovante: </p>
            <InputRoot>
              <InputIcon>
                <CloudUpload />
              </InputIcon>
              <InputField
                id="file"
                type="file"
                accept=".pdf, .jpg, .jpeg, .png"
              />
            </InputRoot>
          </div>
        )}

        <div className="py-2 float-end">
          <Button type="submit" className="w-fit">
            Salvar
          </Button>
        </div>
      </form>
    </div>
  )
}

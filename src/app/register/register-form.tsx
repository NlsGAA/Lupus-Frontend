'use client'

import { Button } from '@/components/button'
import { InputField, InputIcon, InputRoot } from '@/components/input'
import { createUser } from '@/http/api'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { redirect } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const userSchema = z.object({
  email: z.string().email('Título deve conter no mínimo 3 caracteres.'),
  password: z.string().min(6, 'A senha deve conter no mínimo 6 caracteres.'),
})

type UserSchema = z.infer<typeof userSchema>

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
  })

  async function registerUser({ email, password }: UserSchema) {
    const { userId } = await createUser({ email, password })

    if (!userId) {
      return
    }

    console.log(userId)

    redirect('/')
  }

  return (
    <form onSubmit={handleSubmit(registerUser)}>
      <div className="py-2">
        <InputRoot>
          <InputIcon>
            <Mail />
          </InputIcon>
          <InputField
            type="email"
            placeholder="Digite um e-mail"
            {...register('email')}
          />
        </InputRoot>
        {errors.email && (
          <p className="text-danger font-semibold">{errors.email.message}</p>
        )}
      </div>

      <div className="py-2">
        <InputRoot>
          <InputIcon>
            <Lock />
          </InputIcon>
          <InputField
            type="password"
            placeholder="Senha"
            {...register('password')}
          />
        </InputRoot>
        {errors.password && (
          <p className="text-danger font-semibold">{errors.password.message}</p>
        )}
      </div>

      <div className="text-sm">
        <span>
          Não possui uma conta?
          <a href="/" className="text-gray-300 ml-1 hover:text-violet-500">
            Cadastre-se
          </a>
        </span>
      </div>

      <div className="mt-4">
        <Button type="submit">
          Criar conta
          <ArrowRight />
        </Button>
      </div>
    </form>
  )
}

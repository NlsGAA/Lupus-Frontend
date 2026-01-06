'use client'

import { Button } from '@/components/button'
import { InputField, InputIcon, InputRoot } from '@/components/input'
import { authenticateUser } from '@/http/api'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Lock, Mail, TriangleAlert } from 'lucide-react'
import { redirect } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const userSchema = z.object({
  email: z.string(),
  password: z.string(),
})

let messageError = ''

type UserSchema = z.infer<typeof userSchema>

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
  })

  async function login({ email, password }: UserSchema) {
    try {
      const userData = await authenticateUser({ email, password })

      if (!userData) {
        throw new Error('Credenciais inválidas.')
      }

      localStorage.setItem('user', JSON.stringify(userData))
    } catch (error) {
      messageError = error.message
      return
    }

    redirect('/financial')
  }

  return (
    <form onSubmit={handleSubmit(login)}>
      <div className="flex flex-col items-center">
        {messageError && (
          <div className="flex items-center text-danger">
            <TriangleAlert className="mr-1" />
            <span className="mt-0 text-center">{messageError}</span>
          </div>
        )}

        <div className="py-2">
          <InputRoot>
            <InputIcon>
              <Mail />
            </InputIcon>
            <InputField
              type="email"
              placeholder="Digite seu e-mail"
              {...register('email')}
            />
          </InputRoot>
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
        </div>
      </div>

      <div className="text-sm">
        <span>
          Não possui uma conta?
          <a
            href="/register"
            className="text-gray-300 ml-1 hover:text-violet-500"
          >
            Cadastre-se
          </a>
        </span>
      </div>

      <div className="mt-4">
        <Button>
          Acessar
          <ArrowRight />
        </Button>
      </div>
    </form>
  )
}

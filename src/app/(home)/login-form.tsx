import { Button } from '@/components/button'
import { InputField, InputIcon, InputRoot } from '@/components/input'
import { ArrowRight, Mail } from 'lucide-react'
import { PasswordInput } from './password-input'

export function LoginForm() {
  return (
    <form action="">
      <div className="py-2">
        <InputRoot>
          <InputIcon>
            <Mail />
          </InputIcon>
          <InputField type="email" placeholder="Digite seu e-mail" />
        </InputRoot>
      </div>

      <div className="py-2">
        <PasswordInput />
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
        <Button>
          Acessar
          <ArrowRight />
        </Button>
      </div>
    </form>
  )
}

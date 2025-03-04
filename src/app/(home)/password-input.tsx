'use client'

import { InputField, InputIcon, InputRoot } from '@/components/input'
import { Eye, EyeClosed } from 'lucide-react'
import { useState } from 'react'

export function PasswordInput() {
  const [inputType, setInputType] = useState('password')

  const seePassword = () => {
    setInputType(inputType === 'password' ? 'text' : 'password')
  }

  return (
    <InputRoot>
      <InputIcon>
        {inputType === 'password' ? (
          <Eye className="cursor-pointer" onClick={seePassword} />
        ) : (
          <EyeClosed className="cursor-pointer" onClick={seePassword} />
        )}
      </InputIcon>
      <InputField
        id="passwordField"
        type={inputType}
        name="password"
        placeholder="Senha"
      />
    </InputRoot>
  )
}

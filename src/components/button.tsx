import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

interface ButtonProps extends ComponentProps<'button'> {
  asChild?: boolean
}

export function Button({ asChild, className, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button'

  return (
    <button
      className={twMerge(
        'flex justify-between items-center font-semibold px-5 h-12 bg-violet-500 text-gray-200 rounded-xl w-full cursor-pointer transition-colors duration-300 hover:bg-gray-700 hover:text-violet-500',
        className
      )}
      {...props}
    />
  )
}

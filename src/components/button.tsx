import type { ComponentProps } from 'react'

interface ButtonProps extends ComponentProps<'button'> {}

export function Button(props: ButtonProps) {
  return (
    <button
      className="flex justify-between items-center font-semibold px-5 h-12 bg-violet-500 text-gray-200 rounded-xl w-full cursor-pointer transition-colors duration-300 hover:bg-gray-700 hover:text-violet-500"
      {...props}
    />
  )
}

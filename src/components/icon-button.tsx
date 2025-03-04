import type { ComponentProps } from 'react'

interface IconButtonProps extends ComponentProps<'button'> {}

export function IconButton(props: IconButtonProps) {
  return (
    <button
      className="p-1.5 bg-violet-500 text-gray-200 rounded-xl cursor-pointer transition-colors duration-300 hover:bg-gray-700 hover:text-violet-500"
      {...props}
    />
  )
}

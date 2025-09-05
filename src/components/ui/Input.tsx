'use client'

import { ForwardedRef, InputHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = forwardRef(function Input(
  { className, error = false, ...props }: InputProps,
  ref: ForwardedRef<HTMLInputElement>
) {
  return (
    <input
      ref={ref}
      className={clsx(
        'w-full rounded-md border px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 text-left',
        error
          ? 'border-red-500 focus:ring-red-300'
          : 'border-gray-300 focus:ring-blue-300',
        className
      )}
      aria-invalid={error}
      {...props}
    />
  )
})

Input.displayName = 'Input'
export { Input }
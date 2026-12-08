import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  const look =
    variant === 'primary'
      ? 'bg-primary text-on-primary'
      : 'bg-secondary text-on-secondary'
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-pill px-6 py-1 text-base leading-8 font-semibold ${look} disabled:bg-tint disabled:text-on-surface disabled:opacity-60 ${className}`}
      {...rest}
    />
  )
}

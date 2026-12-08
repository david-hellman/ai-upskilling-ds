import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md'
}

export function Button({ variant = 'primary', size = 'md', className = '', ...rest }: Props) {
  const look =
    variant === 'primary'
      ? 'bg-brand text-white hover:bg-brand-dark'
      : 'bg-card text-brand border border-brand'
  const dims = size === 'sm' ? 'px-2 py-1 text-sm' : 'px-4 py-2 text-base'
  return (
    <button
      className={`rounded-sm ${dims} ${look} disabled:opacity-50 ${className}`}
      {...rest}
    />
  )
}

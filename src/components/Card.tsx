import type { ReactNode } from 'react'

type Props = {
  title: string
  tag?: ReactNode
  action?: ReactNode
  variant?: 'default' | 'muted' | 'featured'
  children: ReactNode
}

export function Card({ title, tag, action, variant = 'default', children }: Props) {
  const fill = variant === 'muted' ? 'bg-background' : 'bg-surface'
  return (
    <article className={`relative flex flex-col gap-4 overflow-hidden rounded-card p-6 text-on-surface ${fill}`}>
      {variant === 'featured' && <div className="absolute inset-x-0 top-0 h-1 bg-highlight" />}
      {tag && (
        <span className="inline-flex items-center gap-1 self-start rounded-pill bg-tint px-2 py-1 text-base leading-8 font-semibold">
          {tag}
        </span>
      )}
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p>{children}</p>
      {action && <div className="font-semibold text-accent">{action}</div>}
    </article>
  )
}

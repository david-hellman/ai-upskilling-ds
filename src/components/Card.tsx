import type { ReactNode } from 'react'

type Props = {
  title: string
  tag?: string
  action?: ReactNode
  children: ReactNode
}

export function Card({ title, tag, action, children }: Props) {
  return (
    <article className="flex flex-col gap-2 rounded-sm border border-line bg-card p-4 shadow-md">
      {tag && <span className="self-start rounded-sm border border-line px-2 text-xs">{tag}</span>}
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm">{children}</p>
      {action && <div className="mt-2">{action}</div>}
    </article>
  )
}

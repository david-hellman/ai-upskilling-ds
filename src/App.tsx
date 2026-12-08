import { useState } from 'react'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { ArrowRight, MapPin, Search } from 'lucide-react'

const assignments = [
  { id: 1, title: 'Data platform lead', tag: 'Remote', text: 'Shape the data platform for a mid-sized retailer and coach a team of six engineers.' },
  { id: 2, title: 'Product designer', tag: 'Berlin', text: 'Own the design of a new onboarding flow, from research to a tested prototype.' },
  { id: 3, title: 'Mobile developer', tag: 'Stockholm', text: 'Build and ship a customer app for a regional energy company.' },
  { id: 4, title: 'Cloud architect', tag: 'Remote', text: 'Design a migration path from on-premise systems to a managed cloud setup.' },
  { id: 5, title: 'Service designer', tag: 'Hybrid', text: 'Map a service end to end and run workshops with frontline staff.' },
  { id: 6, title: 'AI engineer', tag: 'Munich', text: 'Prototype an assistant that helps support agents find answers faster.' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const shown = assignments.filter((a) =>
    (a.title + a.text).toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <div>
      <header className="bg-secondary px-6 py-4 text-on-secondary">
        <h1 className="text-[56px] leading-[1.1] font-extrabold tracking-[var(--tracking-h1)]">Open assignments</h1>
      </header>
      <main className="mx-auto max-w-5xl p-6">
        <p className="mb-4 max-w-xl text-lg">
          Find an assignment that fits what you want to learn next.
        </p>
        <div className="mb-6 flex items-center gap-3">
          <label className="flex flex-1 items-center gap-2 rounded-pill bg-surface px-6 py-1 leading-8">
            <Search size={20} strokeWidth={2} aria-hidden />
            <input
              className="flex-1 outline-none"
              placeholder="Search assignments"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <Button>Post an assignment</Button>
          <Button variant="secondary">Subscribe</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => (
            <Card
              key={a.id}
              title={a.title}
              tag={<><MapPin size={16} strokeWidth={2} aria-hidden />{a.tag}</>}
              action={<Button variant="secondary">Read more <ArrowRight size={20} strokeWidth={2} aria-hidden /></Button>}
            >
              {a.text}
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}

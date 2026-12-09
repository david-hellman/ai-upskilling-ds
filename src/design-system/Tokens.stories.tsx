import type { Meta, StoryObj } from '@storybook/react-vite'
import themeCss from '../theme.css?raw'

// Reads the token names and values straight from src/theme.css, so this page
// always shows what the code currently uses. Change theme.css, the page follows.
type Token = { name: string; value: string }
const tokens: Token[] = [...themeCss.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => ({
  name: m[1],
  value: m[2].trim(),
}))
const group = (prefix: string) => tokens.filter((t) => t.name.startsWith(prefix + '-'))

const label = { fontSize: 14, opacity: 0.7, fontFamily: 'ui-monospace, monospace' } as const
const grid = { display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' } as const

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 24, margin: '0 0 16px' }}>{title}</h2>
      {children}
    </section>
  )
}

function Tokens() {
  return (
    <div style={{ padding: 24 }}>
      <Section title="Colors">
        <div style={grid}>
          {group('color').map((t) => (
            <div key={t.name}>
              <div style={{ height: 72, borderRadius: 12, background: `var(--${t.name})`, border: '1px solid color-mix(in srgb, var(--color-on-surface) 13%, transparent)' }} />
              <div style={{ marginTop: 8, fontWeight: 600 }}>{t.name.replace('color-', '')}</div>
              <div style={label}>{t.value}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Corner radii">
        <div style={grid}>
          {group('radius').map((t) => (
            <div key={t.name}>
              <div style={{ height: 72, background: 'var(--color-primary, var(--color-brand))', borderRadius: `var(--${t.name})` }} />
              <div style={{ marginTop: 8, fontWeight: 600 }}>{t.name.replace('radius-', '')}</div>
              <div style={label}>{t.value}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography">
        {group('font').map((t) => (
          <div key={t.name} style={{ marginBottom: 16 }}>
            <div style={label}>{t.name}: {t.value}</div>
            <div style={{ fontFamily: `var(--${t.name})`, fontSize: 56, fontWeight: 800, lineHeight: 1.1 }}>Open assignments</div>
            <div style={{ fontFamily: `var(--${t.name})`, fontSize: 18 }}>
              Regular text. The quick brown fox jumps over the lazy dog. 0123456789
            </div>
          </div>
        ))}
        {group('tracking').map((t) => (
          <div key={t.name} style={label}>{t.name}: {t.value}</div>
        ))}
      </Section>
    </div>
  )
}

const meta: Meta = { title: 'Design system/Tokens', component: Tokens, parameters: { layout: 'fullscreen' } }
export default meta
export const AllTokens: StoryObj = {}

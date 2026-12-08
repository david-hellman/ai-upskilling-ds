import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ArrowRight, Bell, Calendar, Check, ChevronDown, Clock, Heart, Info, Mail,
  MapPin, Menu, Plus, Search, Settings, Star, TriangleAlert, User, X,
} from 'lucide-react'

// A small, curated subset. DESIGN.md says: Lucide, 24px, 2px stroke, current text color.
// Browse the full set at https://lucide.dev/icons.
const icons = { ArrowRight, Bell, Calendar, Check, ChevronDown, Clock, Heart, Info, Mail, MapPin, Menu, Plus, Search, Settings, Star, TriangleAlert, User, X }

function Icons() {
  return (
    <div style={{ padding: 24 }}>
      <p style={{ maxWidth: 640, marginTop: 0 }}>
        Lucide icons, 24px, 2px stroke, drawn in the current text color. This is a selection, not the full set.
      </p>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        {Object.entries(icons).map(([name, Icon]) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 16, borderRadius: 12, background: 'var(--color-surface, var(--color-card))' }}>
            <Icon size={24} strokeWidth={2} aria-hidden />
            <span style={{ fontSize: 14 }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const meta: Meta = { title: 'Design system/Icons', component: Icons, parameters: { layout: 'fullscreen' } }
export default meta
export const Available: StoryObj = {}

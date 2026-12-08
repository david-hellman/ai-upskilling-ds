import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'

const meta: Meta<typeof Card> = {
  title: 'Card',
  component: Card,
  args: {
    title: 'Card title',
    tag: 'Tag',
    children: 'Short supporting text for the card, two or three lines at most.',
    action: 'Action',
  },
}
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {}
export const Muted: Story = { args: { variant: 'muted' } }
export const Featured: Story = { args: { variant: 'featured' } }

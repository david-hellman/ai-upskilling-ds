import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from './Card'
import { Button } from './Button'

const meta: Meta<typeof Card> = {
  title: 'Card',
  component: Card,
  args: {
    title: 'Card title',
    tag: 'Tag',
    children: 'Short supporting text for the card, two or three lines at most.',
    action: <Button variant="secondary" size="sm">Action</Button>,
  },
}
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {}
export const WithoutTag: Story = { args: { tag: undefined } }
export const WithoutAction: Story = { args: { action: undefined } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import '../../restaurant.css'
import SiteIcons from './SiteIcons'
import Footer from './Footer'

const meta = {
  title: 'Layout/Footer',
  component: Footer,
  decorators: [Story => <><SiteIcons /><Story /></>],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Footer>
export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const call = within(canvasElement).getByRole('link', { name: 'Chiama per prenotare' })
    await expect(call).toBeVisible()
    await expect(call).toHaveAttribute('href', 'tel:+390444490009')
  },
}

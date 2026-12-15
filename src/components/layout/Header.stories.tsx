import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import '../../restaurant.css'
import SiteIcons from './SiteIcons'
import Header from './Header'

const meta = {
  title: 'Layout/Header',
  component: Header,
  decorators: [Story => <><SiteIcons /><Story /></>],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Header>
export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const banner = within(canvasElement).getByRole('link', { name: /ordina ora su deliveroo/i })
    await expect(banner).toBeVisible()
    await expect(banner).toHaveAttribute('href', 'https://deliveroo.it/it/menu/vicenza/montecchio-maggiore/i-capuleti')
  },
}

export const MobileOpen: Story = {
  ...Mobile,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Navigazione' })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const menu = within(canvas.getByRole('navigation', { name: 'Navigazione principale' }))
    await expect(menu.getByRole('link', { name: 'Menù' })).toHaveAttribute('href', '#menu')
    await expect(menu.getByRole('link', { name: 'Chi siamo' })).toHaveAttribute('href', '#chi-siamo')
    await expect(menu.getByRole('link', { name: 'Orari e contatti' })).toHaveAttribute('href', '#visita')
    await expect(menu.queryByRole('link', { name: /deliveroo/i })).toBeNull()
    for (const name of ['Instagram', 'Facebook', 'English']) {
      await expect(menu.getByRole('link', { name })).toBeVisible()
    }
  },
}

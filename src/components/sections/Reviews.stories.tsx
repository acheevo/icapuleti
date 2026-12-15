import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import '../../restaurant.css'
import SiteIcons from '../layout/SiteIcons'
import Reviews from './Reviews'

const meta = {
  title: 'Sections/Reviews',
  component: Reviews,
  decorators: [Story => <><SiteIcons /><Story /></>],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Reviews>
export default meta
type Story = StoryObj<typeof meta>

export const AllReviews: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const list = canvas.getByRole('list', { name: 'Recensioni Google' })
    await userEvent.click(canvas.getByRole('button', { name: 'Recensione successiva' }))
    await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(0))
    await userEvent.click(canvas.getByRole('button', { name: 'Recensione precedente' }))
    await waitFor(() => expect(list.scrollLeft).toBe(0))
  },
}

export const Comments: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('img', { name: '49 recensioni da 1 stella' })).toBeVisible()
    const comments = canvas.getByRole('button', { name: /Con commento/ })
    await userEvent.click(comments)
    await expect(comments).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByText('Betti Gramigna')).toBeVisible()
    await expect(canvas.queryByText('AP G')).toBeNull()
  },
}

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('button', { name: /Recensione (precedente|successiva)/ })).toBeNull()
    const list = canvas.getByRole('list', { name: 'Recensioni Google' })
    await expect(await canvas.findByRole('img', { name: 'Pagina 1 di 10' })).toBeVisible()
    list.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(0))
    await expect(await canvas.findByRole('img', { name: 'Pagina 2 di 10' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /Con commento/ }))
    await expect(await canvas.findByRole('img', { name: 'Pagina 1 di 4' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: /Vedi su Google Maps/ })).toHaveAttribute('href', expect.stringContaining('google.com/maps'))
  },
}

import { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { enhanceFoodGalleries } from '@/lib/restaurant/index.js'
import '../../restaurant.css'
import SiteIcons from '../layout/SiteIcons'
import Kitchen from './Kitchen'

const meta = {
  title: 'Sections/Kitchen',
  component: Kitchen,
  decorators: [function WithGallery(Story) {
    useEffect(enhanceFoodGalleries, [])
    return <><SiteIcons /><Story /></>
  }],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Kitchen>
export default meta
type Story = StoryObj<typeof meta>

export const Thumbnails: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const strip = within(await canvas.findByRole('group', { name: 'Scegli una foto' }))
    const buttons = strip.getAllByRole('button')
    await expect(buttons).toHaveLength(6)
    await expect(canvas.queryByRole('button', { name: /Pagina miniature/ })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Foto successiva' }))
    await expect(buttons[1]).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'Foto precedente' }))
    await expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(buttons[1])
    await expect(buttons[1]).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('group', { name: '2 di 6' })).toBeVisible()
    await userEvent.keyboard('{ArrowRight}')
    await expect(buttons[2]).toHaveFocus()
    await expect(buttons[2]).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(canvas.getByRole('tab', { name: 'Cucina' }))
    await expect(strip.getAllByRole('button')).toHaveLength(13)
    const pages = canvas.getAllByRole('button', { name: /Pagina miniature/ })
    await expect(pages).toHaveLength(3)
    await expect(pages[0]).toHaveAttribute('aria-current', 'page')
    await userEvent.click(pages[2])
    await waitFor(() => expect(pages[2]).toHaveAttribute('aria-current', 'page'))
    await userEvent.click(canvas.getByRole('button', { name: 'Foto successiva' }))
    await waitFor(() => expect(pages[0]).toHaveAttribute('aria-current', 'page'))
  },
}

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const panel = await canvas.findByRole('tabpanel', { name: 'Pizza' })
    await expect(canvas.queryByRole('group', { name: 'Scegli una foto' })).toBeNull()
    await expect(canvas.queryByRole('button', { name: /Foto (precedente|successiva)/ })).toBeNull()
    panel.focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('group', { name: '6 di 6' })).toBeVisible()
    const intro = canvas.getByText(/^Dalla margherita/)
    const details = canvas.getByText(/^A pranzo/)
    const toggle = canvas.getByRole('button', { name: /Leggi di più/ })
    await expect(panel.getBoundingClientRect().bottom).toBeLessThan(intro.getBoundingClientRect().top)
    await expect(details).not.toBeVisible()
    await userEvent.click(toggle)
    await waitFor(() => expect(details).toBeVisible())
    await expect(toggle).toHaveAccessibleName('Leggi meno sulla nostra cucina')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(details).not.toBeVisible())
  },
}

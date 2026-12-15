import { useEffect } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { enhanceMenu } from '@/lib/restaurant/index.js'
import '../../restaurant.css'
import SiteIcons from '../layout/SiteIcons'
import Menu from './Menu'

const meta = {
  title: 'Sections/Menu',
  component: Menu,
  decorators: [function WithMenu(Story) {
    useEffect(enhanceMenu, [])
    return <><SiteIcons /><Story /></>
  }],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Menu>
export default meta
type Story = StoryObj<typeof meta>

export const MobileSearch: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tab = await canvas.findByRole('tab', { name: 'Pizzeria' })
    await userEvent.click(tab)
    const search = canvas.getByRole('button', { name: 'Cerca nel menù' })
    await userEvent.click(search)
    const input = canvas.getByRole('searchbox')
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'birra')
    await expect(canvas.getByRole('status')).toHaveTextContent('13 risultati')
    await userEvent.click(canvas.getByRole('button', { name: 'Cancella' }))
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'dolci')
    await expect(canvas.getByRole('link', { name: /dolci di oggi/ })).toHaveAttribute('href', 'tel:+390444490009')
    await userEvent.keyboard('{Escape}')
    await expect(search).toHaveFocus()
    await expect(tab).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByText(/A pranzo serviamo/)).toBeVisible()
  },
}

export const CategoryAllergens: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.findByRole('searchbox')
    const toggle = canvas.getByRole('switch', { name: 'Mostra allergeni' })
    const enabled = toggle.getAttribute('aria-checked') === 'true'
    if (!enabled) await userEvent.click(toggle)
    await userEvent.type(input, 'crocchette di pollo')
    await expect(canvas.getByRole('status')).toHaveTextContent('2 risultati')
    const notice = canvas.getAllByText(/Allergeni della categoria/).find(item => item.offsetHeight)
    if (!notice) throw new Error('Missing category notice in search results')
    await expect(within(notice).getByRole('link')).toHaveAttribute('href', '#allergeni')
    await expect(canvas.getAllByRole('link', { name: /^Allergeni / })).toHaveLength(2)
    if (!enabled) await userEvent.click(toggle)
  },
}

export const SearchTerms: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = await canvas.findByRole('searchbox')
    for (const [query, status] of [['polpo', '3 risultati'], ['polipo', '3 risultati'],
      ['pasta', '13 risultati'], ['risotto', 'Nessun risultato'], ['menù fisso', 'Proposte del giorno']]) {
      await userEvent.clear(input)
      await userEvent.type(input, query)
      await expect(canvas.getByRole('status')).toHaveTextContent(status)
    }
    await expect(canvas.getByText(/Lo serviamo a pranzo/)).toBeVisible()
  },
}

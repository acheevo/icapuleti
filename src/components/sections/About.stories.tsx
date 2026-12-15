import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import '../../restaurant.css'
import About from './About'

const meta = {
  title: 'Sections/About',
  component: About,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof About>
export default meta
type Story = StoryObj<typeof meta>

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggle = canvas.getByRole('button', { name: /Leggi di più/ })
    const details = canvas.getByText(/^Il nome viene da lontano/)
    await expect(details).not.toBeVisible()
    await userEvent.click(toggle)
    await waitFor(() => expect(details).toBeVisible())
    await expect(toggle).toHaveAccessibleName('Leggi meno su di noi')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(details).not.toBeVisible())
  },
}

export const MobileExpanded: Story = {
  globals: Mobile.globals,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Leggi di più/ }))
    const lastParagraph = canvas.getByText(/^Amiamo fermarci/)
    await waitFor(() => expect(lastParagraph).toBeVisible())
    const collapse = canvas.getByRole('button', { name: 'Leggi meno su di noi' })
    await expect(lastParagraph.compareDocumentPosition(collapse) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  },
}

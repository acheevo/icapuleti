import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import '../../restaurant.css'
import SiteIcons from '@/components/layout/SiteIcons'
import { INSTAGRAM_PROFILE_URL, type InstagramPost } from '@/content/instagram'
import InstagramBento from './InstagramBento'

const images = ['pizza-04', 'cucina-07', 'pizza-03', 'cucina-12', 'cucina-09', 'pizza-05', 'cucina-04']
const samplePosts: InstagramPost[] = images.map((name, index) => ({
  id: `sample-${index + 1}`,
  permalink: `https://www.instagram.com/p/sample${index + 1}/`,
  image: `/assets/gallery/${name}.webp`,
  caption: index === 0
    ? 'Sample caption: tonight’s seafood pizza, fresh from the wood-fired oven. Book a table or call for takeaway!'
    : `Sample caption ${index + 1}`,
  mediaType: index === 2 ? 'VIDEO' : index === 4 ? 'CAROUSEL_ALBUM' : 'IMAGE',
  timestamp: `2026-12-0${(index % 9) + 1}T19:00:00+0000`,
}))

const meta = {
  title: 'Sections/InstagramBento',
  component: InstagramBento,
  args: { posts: samplePosts, english: true },
  decorators: [Story => <><SiteIcons /><Story /></>],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof InstagramBento>
export default meta
type Story = StoryObj<typeof meta>

export const WithPosts: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Fresh from our oven' })).toBeVisible()
    const post = canvas.getByRole('link', { name: /tonight’s seafood pizza/ })
    await expect(post).toHaveAttribute('href', samplePosts[0].permalink)
    await userEvent.tab()
    await expect(canvas.getByRole('link', { name: /Follow us on Instagram/ })).toHaveFocus()
    await userEvent.tab()
    await expect(post).toHaveFocus()
  },
}

export const ProfileFallback: Story = {
  args: { posts: [], english: false },
  play: async ({ canvasElement }) => {
    const links = within(canvasElement).getAllByRole('link', { name: /Altre foto su Instagram/ })
    await expect(links).toHaveLength(6)
    links.forEach(link => expect(link).toHaveAttribute('href', INSTAGRAM_PROFILE_URL))
  },
}

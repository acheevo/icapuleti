import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import '../../restaurant.css';
import AllergenToggle from './AllergenToggle';
import DishList from './DishList';

const meta = {
  title: 'Sections/AllergenToggle',
  component: AllergenToggle,
  decorators: [Story => (
    <div className="menu-body">
      <div className="menu-search-heading"><Story /></div>
      <DishList group="salads" />
    </div>
  )],
} satisfies Meta<typeof AllergenToggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ToggleDetails: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('switch', { name: 'Mostra allergeni' });
    const initiallyOn = toggle.getAttribute('aria-checked') === 'true';
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-checked', String(!initiallyOn));
    await expect(canvas.queryAllByRole('link')).toHaveLength(initiallyOn ? 0 : 2);
    await expect(canvas.getByText('Giulietta')).toBeVisible();
    await userEvent.keyboard(' ');
    await expect(toggle).toHaveAttribute('aria-checked', String(initiallyOn));
    await expect(canvas.queryAllByRole('link')).toHaveLength(initiallyOn ? 2 : 0);
  },
};

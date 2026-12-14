import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import '../../restaurant.css';
import Drinks from './Drinks';

const meta = {
  title: 'Sections/Drinks',
  component: Drinks,
} satisfies Meta<typeof Drinks>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Categories: Story = {};

export const DraughtBeers: Story = {
  play: async ({ canvasElement }) => {
    const menu = within(canvasElement).getByRole('region', { name: 'Bevande' });
    const summary = within(menu).getByText('Birre alla spina');
    await userEvent.click(summary);
    const category = summary.closest('details');
    if (!category) throw new Error('Missing draught beer category');
    await expect(category).toHaveAttribute('open');
    const beers = within(category).getAllByRole('listitem');
    await expect(beers).toHaveLength(4);
    await expect(beers[3]).toHaveTextContent(/Leffe Rossa.*50 cl.*€ 6,50/);
  },
};

export const WineServings: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Vini bianchi'));
    const byGlass = canvas.getByText('Rivalonga Gambellara Classico Menti').closest('li');
    const bottleOnly = canvas.getByText('Soave Danieli Fattori').closest('li');
    if (!byGlass || !bottleOnly) throw new Error('Missing white wines');
    await expect(byGlass).toHaveTextContent(/Calice € 3,50.*Bottiglia € 18,00/);
    await expect(bottleOnly).toHaveTextContent('Bottiglia € 20,00');
    await expect(bottleOnly).not.toHaveTextContent('Calice');
    await expect(within(byGlass).queryByRole('link')).toBeNull();
  },
};

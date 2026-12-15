import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import '../../restaurant.css';
import { AllergenKey } from './AllergenCodes';
import DishList from './DishList';

const meta = {
  title: 'Sections/DishList',
  component: DishList,
} satisfies Meta<typeof DishList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllergenReferences: Story = {
  args: { group: 'seafoodMains' },
  play: async ({ canvasElement }) => {
    const rows = within(canvasElement).getAllByRole('listitem');
    const salmon = rows.find(row => row.textContent.includes('Filetti di salmone'));
    if (!salmon) throw new Error('Missing grilled salmon');
    const link = within(salmon).getByRole('link', { name: 'Allergeni 4 Pesce' });
    await expect(link).toHaveAttribute('href', '#allergeni');
    await expect(link).toHaveStyle({ fontSize: '14px' });
  },
};

export const PartialReferences: Story = {
  args: { group: 'salads' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('link')).toHaveLength(2);
    const link = canvas.getByRole('link', { name: 'Allergeni 2 Crostacei, 4 Pesce' });
    await expect(within(link).getByTitle('Crostacei')).toHaveTextContent('2');
    await expect(within(link).getByTitle('Pesce')).toHaveTextContent('4');
  },
};

export const Legend: Story = {
  args: { group: 'salads' },
  render: () => <AllergenKey />,
  play: async ({ canvasElement }) => {
    const rows = within(canvasElement).getAllByRole('listitem');
    await expect(rows).toHaveLength(14);
    await expect(rows[3]).toHaveTextContent('Pesce');
    await expect(rows[13]).toHaveTextContent('Molluschi');
  },
};

export const Molluscs: Story = {
  args: { group: 'seafoodStarters' },
  play: async ({ canvasElement }) => {
    const mussels = within(canvasElement).getByText('Pepata di cozze').closest('li');
    if (!mussels) throw new Error('Missing mussels');
    await expect(within(mussels).getByRole('link', { name: 'Allergeni 14 Molluschi' })).toBeVisible();
  },
};

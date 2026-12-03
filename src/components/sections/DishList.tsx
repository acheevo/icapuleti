import menu from '@/content/menu.json';
import { language } from '@/content/restaurant';

interface Dish {
  id: string;
  name: string;
  description?: string;
  price: string;
  searchAlias?: string;
}

export default function DishList({ group }: { group: keyof typeof menu }) {
  const dishes: Dish[] = menu[group][language];

  return (
    <ul className="dishes" role="list">
      {dishes.map(dish => (
        <li key={dish.id}>
          <span className="dish-description" data-search-alias={dish.searchAlias}>
            <strong>{dish.name}</strong>
            {dish.description && <span>{dish.description}</span>}
          </span>
          <span className="dish-price">{dish.price}</span>
        </li>
      ))}
    </ul>
  );
}

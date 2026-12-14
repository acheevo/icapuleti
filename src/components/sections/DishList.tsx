import { AllergenCodes } from './AllergenCodes';
import allergens from '@/content/allergens.json';
import menu from '@/content/menu.json';
import { language } from '@/content/restaurant';

const codesByDish: Partial<Record<string, string>> = allergens.dishes;

interface Dish {
  id: string;
  name: string;
  description?: string;
  price: string;
  glassPrice?: string;
  searchAlias?: string;
}

export default function DishList({ group }: { group: keyof typeof menu }) {
  const bottledWine = group === 'whiteWines' || group === 'redWines' || group === 'sparklingWines';
  const dishes: Dish[] = menu[group][language];

  return (
    <ul className="dishes" role="list">
      {dishes.map(dish => (
        <li key={dish.id}>
          <span className="dish-description" data-search-alias={dish.searchAlias}>
            <strong>{dish.name}</strong><AllergenCodes codes={codesByDish[dish.id]} />
            {dish.description && <span>{dish.description}</span>}
          </span>
          {bottledWine ? (
            <span className="dish-price wine-price">
              {dish.glassPrice && <span><small>{language === 'it' ? 'Calice' : 'Glass'}</small> {dish.glassPrice}</span>}
              <span><small>{language === 'it' ? 'Bottiglia' : 'Bottle'}</small> {dish.price}</span>
            </span>
          ) : (
            <span className="dish-price">{dish.price}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

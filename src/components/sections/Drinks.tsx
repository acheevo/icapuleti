import { isEnglish } from '@/content/restaurant';
import DishList from './DishList';

const categories = [
  ['tapWines', 'Vini alla spina', 'Wines on tap'],
  ['whiteWines', 'Vini bianchi', 'White wines'],
  ['sparklingWines', 'Bollicine', 'Sparkling wines'],
  ['redWines', 'Vini rossi', 'Red wines'],
  ['beverages', 'Acqua, bibite e spritz', 'Water, soft drinks and spritz'],
  ['coffeeBar', 'Caffetteria e bar', 'Coffee and spirits'],
  ['tapBeers', 'Birre alla spina', 'Draught beers'],
  ['bottledBeers', 'Birre in bottiglia artigianali tedesche', 'German bottled craft beers'],
  ['laVillana', 'Birre artigianali La Villana', 'La Villana craft beers'],
] as const;

export default function Drinks() {
  return (
    <section className="menu-column" data-menu-search-group="bevande drinks" id="menu-bevande" aria-labelledby="menu-bevande-titolo">
      <h3 id="menu-bevande-titolo">{isEnglish ? 'Drinks' : 'Bevande'}</h3>
      {categories.map(([group, italian, english]) => (
        <details className="menu-category" key={group}>
          <summary data-search-alias={isEnglish ? italian : undefined}>{isEnglish ? english : italian}</summary>
          <div className="menu-category-content">
            <DishList group={group} />
          </div>
        </details>
      ))}
    </section>
  );
}

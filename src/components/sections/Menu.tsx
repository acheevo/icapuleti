import AllergenToggle from './AllergenToggle';
import { AllergenCodes, AllergenKey } from './AllergenCodes';
import allergens from '@/content/allergens.json';
import Drinks from './Drinks';
import DishList from './DishList';
import { isEnglish, language } from '@/content/restaurant';

export default function Menu() {
  return (
    <section className="menu-section" id="menu" aria-labelledby="menu-titolo">
      <div className="menu-intro">
        <div className="wrap">
          <h2 id="menu-titolo" data-scroll-reveal="heading">{isEnglish ? "The menu" : "Il menù"}</h2>
        </div>
      </div>
      <div className="wrap menu-body">
        <div className="menu-controls" data-scroll-reveal="content">
          <div className="menu-search-heading">
            <label htmlFor="menu-query">{isEnglish ? "Search the menu" : "Cerca nel menù"}</label>
            <button type="button" className="menu-search-trigger" aria-controls="menu-search" aria-expanded="false">
              <svg className="icon" aria-hidden="true"><use href="#search" /></svg>
              <span>{isEnglish ? "Search" : "Cerca"}<span className="visually-hidden">{isEnglish ? " the menu" : " nel menù"}</span></span>
              <span>{isEnglish ? "Close" : "Chiudi"}<span className="visually-hidden">{isEnglish ? " search" : " ricerca"}</span></span>
            </button>
            <AllergenToggle />
            <a className="menu-call" href="tel:+390444490009" aria-label={isEnglish ? "Call to book" : "Chiama per prenotare"}>
              <svg width="21" height="21" fill="currentColor" aria-hidden="true"><use href="#material-phone" /></svg>
            </a>
          </div>
          <form className="menu-search" id="menu-search" lang={language} role="search" aria-label={isEnglish ? "Search the menu" : "Cerca nel menù"} hidden>
            <div className="menu-search-field">
              <svg className="icon" aria-hidden="true"><use href="#search" /></svg>
              <input id="menu-query" aria-label={isEnglish ? "Search the menu" : "Cerca nel menù"} type="search" placeholder={isEnglish ? "E.g. pizza, beer, lemon" : "Es. pizza, birra, limone"} autoComplete="off" enterKeyHint="search" />
              <button type="reset" hidden>{isEnglish ? "Clear" : "Cancella"}</button>
            </div>
            <p className="menu-search-status" role="status" aria-atomic="true" />
          </form>
          <div className="menu-tabs" role="tablist" aria-label={isEnglish ? "Choose a menu" : "Scegli il menù"} hidden>
            <button type="button" id="tab-ristorante" role="tab" aria-controls="menu-ristorante" aria-selected="true">{isEnglish ? "Restaurant" : "Ristorante"}</button>
            <button type="button" id="tab-pizzeria" role="tab" aria-controls="menu-pizzeria" aria-selected="false" tabIndex={-1}>{"Pizzeria"}</button>
            <button type="button" id="tab-bevande" role="tab" aria-controls="menu-bevande" aria-selected="false" tabIndex={-1}>{isEnglish ? "Drinks" : "Bevande"}</button>
          </div>
        </div>
        <p className="allergen-reminder">
          {isEnglish ? "Dishes without codes may still contain allergens. Ask us before ordering." : "Anche i piatti senza codice possono contenere allergeni. Chiedi al personale prima di ordinare."}
        </p>
        <div className="menu-search-results" hidden />
        <p className="menu-suggestion" data-query="dessert" hidden>
          {isEnglish ? "Our desserts change often. " : "I dolci cambiano spesso. "}<a href="tel:+390444490009">{isEnglish ? "Call us to ask about today’s desserts" : "Chiamaci per conoscere i dolci di oggi"}</a>.
        </p>
        <p className="menu-suggestion" data-query="lunch" hidden>
          {isEnglish ? <><a href="tel:+390444490009">Call for today’s set lunch</a>, served Monday to Friday.</> : <>Per il menù fisso di oggi, <a href="tel:+390444490009">chiamaci</a>. Lo serviamo a pranzo dal lunedì al venerdì.</>}
        </p>
        <div className="menu-browser" data-scroll-reveal="content">
          <div className="menu-columns">
            <div className="menu-side">
              <section className="menu-column" data-menu-search-group="" id="menu-ristorante" aria-labelledby="menu-ristorante-titolo">
                <h3 id="menu-ristorante-titolo">{isEnglish ? "Restaurant" : "Il ristorante"}</h3>
                <details className="menu-category">
                  <summary>{isEnglish ? "Seafood" : "Specialità di pesce"}</summary>
                  <div className="menu-category-content">
                    <h4>{isEnglish ? "Seafood starters" : "Antipasti di pesce"}</h4>
                    <DishList group="seafoodStarters" />
                    <h4 data-search-alias="pasta">{isEnglish ? "Seafood first courses" : "Primi piatti di pesce"}</h4>
                    <DishList group="seafoodFirstCourses" />
                    <h4>{isEnglish ? "Seafood mains" : "Secondi piatti di pesce"}</h4>
                    <DishList group="seafoodMains" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "Starters and meat dishes" : "Antipasti e specialità di carne"}</summary>
                  <div className="menu-category-content">
                    <h4>{isEnglish ? "Starters" : "Antipasti"}</h4>
                    <DishList group="starters" />
                    <h4 data-search-alias="primi piatti">{isEnglish ? "Pasta and gnocchi" : "Pasta e gnocchi"}</h4>
                    <DishList group="firstCourses" />
                    <h4>{isEnglish ? "Meat mains" : "Secondi piatti di carne"}</h4>
                    <DishList group="meatMains" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "Vegetarian dishes, salads and sides" : "Piatti vegetariani, insalatone e contorni"}</summary>
                  <div className="menu-category-content">
                    <h4>{isEnglish ? "Vegetarian dishes" : "Piatti vegetariani"}</h4>
                    <DishList group="vegetarian" />
                    <h4>{isEnglish ? "Salads" : "Insalatone"}</h4>
                    <DishList group="salads" />
                    <h4>{isEnglish ? "Sides" : "Contorni"}</h4>
                    <DishList group="sides" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "For children" : "Per i più piccoli"}</summary>
                  <div className="menu-category-content">
                    <DishList group="children" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "Snacks" : "Stuzzicherie"}</summary>
                  <div className="menu-category-content">
                    <div className="category-allergens">
                      {isEnglish ? "Category allergens for snacks" : "Allergeni della categoria Stuzzicherie"}
                      <AllergenCodes codes={allergens.categories.snacks} />
                    </div>
                    <DishList group="snacks" />
                  </div>
                </details>
              </section>
              <div className="menu-notes" role="group" aria-label={isEnglish ? "Extras and allergens" : "Extra e allergeni"}>
                <details className="menu-category" data-menu-search-group="">
                  <summary>{isEnglish ? "Extras and supplements" : "Extra e supplementi"}</summary>
                  <div className="menu-category-content">
                    <DishList group="extras" />
                    <p>{isEnglish ? "Removing an ingredient does not change the price. We may use frozen ingredients when fresh ones are unavailable." : "Togliere un ingrediente non cambia il prezzo. Quando i prodotti freschi non sono disponibili, possono essere usati prodotti surgelati o congelati."}</p>
                  </div>
                </details>
                <details className="menu-category">
                  <summary id="allergeni">{isEnglish ? "Allergens" : "Allergeni"}</summary>
                  <div className="menu-category-content">
                    <p>{isEnglish ? "The icons and numbers beside menu items refer to the list below. Drinks are not labelled. Items without numbers may still contain allergens." : "Le icone e i numeri accanto alle voci del menù rimandano all’elenco qui sotto. Le bevande non riportano codici. Anche le voci senza numeri possono contenere allergeni."}</p>
                    <p>{isEnglish ? "For dish-specific allergen information, " : "Per gli allergeni dei singoli piatti, "}<a href="tel:+390444490009">{isEnglish ? "call us" : "chiamaci"}</a>{isEnglish ? " or ask our team before ordering." : " o chiedi al personale prima di ordinare."}</p>
                    <AllergenKey />
                  </div>
                </details>
              </div>
            </div>
            <div className="menu-side">
              <section className="menu-column" data-menu-search-group="pizza pizze" id="menu-pizzeria" aria-labelledby="menu-pizzeria-titolo">
                <h3 id="menu-pizzeria-titolo">{isEnglish ? "Pizzeria" : "La pizzeria"}</h3>
                <p className="pizza-hours">{isEnglish ? "At lunchtime, we serve pizza on Thursdays only." : "A pranzo serviamo la pizza solo il giovedì."}</p>
                <details className="menu-category">
                  <summary>{isEnglish ? "Classic pizzas" : "Pizze tradizionali"}</summary>
                  <div className="menu-category-content">
                    <DishList group="classicPizzas" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "Speciality pizzas" : "Pizze speciali"}</summary>
                  <div className="menu-category-content">
                    <DishList group="specialityPizzas" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "White pizzas" : "Pizze bianche"}</summary>
                  <div className="menu-category-content">
                    <DishList group="whitePizzas" />
                  </div>
                </details>
                <details className="menu-category">
                  <summary>{isEnglish ? "Calzones" : "I nostri calzoni"}</summary>
                  <div className="menu-category-content">
                    <DishList group="calzones" />
                    <p>{isEnglish ? "Topped with tomato sauce and Parmigiano Reggiano while baking." : "All’esterno, in cottura, salsa di pomodoro e parmigiano reggiano."}</p>
                  </div>
                </details>
              </section>
              <Drinks />
              <section className="daily-specials" aria-labelledby="daily-specials-title" hidden>
                <h3 id="daily-specials-title">{isEnglish ? "Today’s specials" : "I piatti del giorno"}</h3>
                <time className="daily-specials-date" />
                <div className="daily-specials-board">
                  <p className="daily-specials-text" />
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

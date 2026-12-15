import MobileDetails from '@/components/ui/MobileDetails';
import GalleryArrow from '@/components/ui/GalleryArrow';
import { isEnglish } from '@/content/restaurant';

export default function Kitchen() {
  return (
    <section className="kitchen-section" id="cucina" aria-labelledby="cucina-titolo">
      <div className="wrap kitchen">
        <div className="kitchen-copy">
          <h2 id="cucina-titolo" data-scroll-reveal="heading">{isEnglish ? "From our kitchen" : "La nostra cucina"}</h2>
          <div className="kitchen-text" data-scroll-reveal="content">
            <p>{isEnglish
              ? "A margherita, a plate of pasta or baccalà alla vicentina. We cook with the seasons, choosing ingredients each day for simple, honest dishes that let the flavours speak for themselves. Autumn brings salt cod, summer brings vegetables from the garden. We give our dough all the time it needs to rest, so the pizza comes out light and easy to digest. In the kitchen, we prepare traditional favourites with care. We want you to feel at home with every course."
              : "Una margherita, un piatto di pasta o il baccalà alla vicentina. La nostra cucina segue il ritmo delle stagioni: ingredienti scelti ogni giorno, piatti semplici e sinceri, dove il sapore parla da solo. In autunno arriva il baccalà, in estate le verdure dell'orto. La pizza esce leggera e digeribile, con un impasto che riposa quanto serve; la cucina propone i classici della tradizione, preparati con cura. Ogni portata è pensata per farti stare bene a tavola."}</p>
            <MobileDetails id="kitchen-details">
              <p>{isEnglish
                ? "From Monday to Friday, our set lunch lets you eat well and head back to work happy. You’ll also find wines and beers chosen to go with each course."
                : "A pranzo, dal lunedì al venerdì, c'è il menù fisso: si mangia bene e si torna al lavoro contenti. In carta trovi anche vini e birre scelti per accompagnare ogni portata."}</p>
              <p>{isEnglish
                ? "And to finish? Ask your waiter what’s for dessert today. Our special changes often, so let us tempt you and end dinner on a sweet note."
                : "E per finire? Chiedici quali dolci ci sono oggi: il dolce del giorno cambia spesso, chiedilo al cameriere e lasciati tentare. Chiudi la cena in dolcezza."}</p>
            </MobileDetails>
          </div>
        </div>
        <div className="food-gallery" data-scroll-reveal="media" role="region" aria-label={isEnglish ? "I Capuleti photos" : "Foto dei Capuleti"} data-carousel={isEnglish ? "carousel" : "carosello"} data-photo-label={isEnglish ? "photo" : "foto"} data-separator={isEnglish ? "of" : "di"}>
          <div className="food-gallery-tabs" role="tablist" aria-label={isEnglish ? "Photo category" : "Tipo di foto"} hidden>
            <button id="gallery-tab-pizza" type="button" role="tab" aria-controls="pizza-gallery" aria-selected="true">{"Pizza"}</button>
            <button id="gallery-tab-dishes" type="button" role="tab" aria-controls="dishes-gallery" aria-selected="false" tabIndex={-1}>{isEnglish ? "Cuisine" : "Cucina"}</button>
          </div>
          <div className="food-gallery-stage">
            <section className="food-gallery-set" id="pizza-gallery" aria-labelledby="pizza-gallery-title" data-interval="6200">
              <h3 id="pizza-gallery-title">{isEnglish ? "Our pizzas" : "Le nostre pizze"}</h3>
              <div className="food-gallery-photos" id="pizza-gallery-photos" role="group" aria-labelledby="pizza-gallery-title" tabIndex={0}>
                <div className="food-gallery-photo photo-position-50-55">
                  <img src="/assets/gallery/pizza-03.webp" alt={isEnglish ? "Pizza with cherry tomatoes, mozzarella and basil" : "Pizza con pomodorini, mozzarella e basilico"} width={1000} height={991} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-40">
                  <img src="/assets/gallery/pizza-01.webp" alt={isEnglish ? "Three pizzas on the counter, one topped with rocket" : "Tre pizze sul banco, una guarnita con rucola"} width={1000} height={1000} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-38">
                  <img src="/assets/gallery/pizza-02.webp" alt={isEnglish ? "Pizza with cured meat and red onion" : "Pizza con salumi e cipolla rossa"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-40">
                  <img src="/assets/gallery/pizza-04.webp" alt={isEnglish ? "Five pizzas with different toppings" : "Cinque pizze con farciture diverse"} width={1000} height={1000} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-72">
                  <img src="/assets/gallery/pizza-05.webp" alt={isEnglish ? "Seafood pizza topped with mussels in their shells" : "Pizza ai frutti di mare con cozze in guscio"} width={1000} height={1000} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-86">
                  <img src="/assets/gallery/pizza-06.webp" alt={isEnglish ? "Two pizzas with salami and red onion" : "Due pizze con salame e cipolla rossa"} width={840} height={1120} loading="lazy" decoding="async" />
                </div>
              </div>
            </section>
            <section className="food-gallery-set" id="dishes-gallery" aria-labelledby="dishes-gallery-title" data-interval="7600">
              <h3 id="dishes-gallery-title">{isEnglish ? "Our dishes" : "I nostri piatti"}</h3>
              <div className="food-gallery-photos" id="dishes-gallery-photos" role="group" aria-labelledby="dishes-gallery-title" tabIndex={0}>
                <div className="food-gallery-photo">
                  <img src="/assets/gallery/cucina-12.webp" alt={isEnglish ? "Pasta with shellfish on patterned plates" : "Pasta con crostacei su piatti decorati"} width={1000} height={750} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-42">
                  <img src="/assets/gallery/cucina-01.webp" alt={isEnglish ? "Spaghetti with mussels in their shells" : "Spaghetti con cozze in guscio"} width={1000} height={1000} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-43">
                  <img src="/assets/gallery/cucina-02.webp" alt={isEnglish ? "Slices of grilled meat on a dark plate" : "Fette di carne alla griglia su un piatto scuro"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-52-58">
                  <img src="/assets/gallery/cucina-03.webp" alt={isEnglish ? "Shellfish cooking on the grill" : "Crostacei sulla griglia"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-40">
                  <img src="/assets/gallery/cucina-04.webp" alt={isEnglish ? "Fried calamari on a blue plate" : "Calamari fritti su un piatto azzurro"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-52">
                  <img src="/assets/gallery/cucina-05.webp" alt={isEnglish ? "Pans of mussels on the stove" : "Padelle di cozze sui fornelli"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-61">
                  <img src="/assets/gallery/cucina-06.webp" alt={isEnglish ? "Grilled squid with cherry tomatoes on a patterned plate" : "Calamaro alla griglia con pomodorini su un piatto decorato"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-61">
                  <img src="/assets/gallery/cucina-07.webp" alt={isEnglish ? "Spaghetti with shellfish and mussels on a blue plate" : "Spaghetti con crostacei e cozze su un piatto azzurro"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-70">
                  <img src="/assets/gallery/cucina-08.webp" alt={isEnglish ? "Yellow rice with mussels and shellfish" : "Riso giallo con cozze e crostacei"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-54">
                  <img src="/assets/gallery/cucina-09.webp" alt={isEnglish ? "Scallops in their shells with a green topping" : "Capesante nei gusci con una guarnizione verde"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-52">
                  <img src="/assets/gallery/cucina-10.webp" alt={isEnglish ? "Grilled shellfish on a patterned plate" : "Crostacei alla griglia su un piatto decorato"} width={896} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-74">
                  <img src="/assets/gallery/cucina-11.webp" alt={isEnglish ? "Two seafood dishes with lemon wedges" : "Due piatti di mare con spicchi di limone"} width={630} height={1120} loading="lazy" decoding="async" />
                </div>
                <div className="food-gallery-photo photo-position-50-89">
                  <img src="/assets/gallery/cucina-13.webp" alt={isEnglish ? "Paccheri in tomato sauce on a patterned plate" : "Paccheri al sugo su un piatto decorato"} width={840} height={1120} loading="lazy" decoding="async" />
                </div>
              </div>
            </section>
            <div className="gallery-steps" hidden>
              <button type="button" data-step="-1" aria-label={isEnglish ? "Previous photo" : "Foto precedente"} aria-controls="pizza-gallery-photos"><GalleryArrow /></button>
              <button type="button" data-step="1" aria-label={isEnglish ? "Next photo" : "Foto successiva"} aria-controls="pizza-gallery-photos"><GalleryArrow /></button>
            </div>
          </div>
          <div className="food-gallery-thumbnails" role="group" aria-label={isEnglish ? "Choose a photo" : "Scegli una foto"} />
          <div className="thumbnail-pages" data-label={isEnglish ? "Thumbnail page" : "Pagina miniature"} />
          <div className="pagination-dots" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

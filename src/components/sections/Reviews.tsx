import { isEnglish } from '@/content/restaurant';

export default function Reviews() {
  return (
    <section className="reviews" id="recensioni" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" data-scroll-reveal="heading">{isEnglish ? "Google reviews" : "Recensioni su Google"}</h2>
        <div className="reviews-inner">
          <div className="reviews-copy" data-scroll-reveal="content">
            <div className="review-source"><svg className="google-mark" aria-hidden="true"><use href="#google-mark" /></svg><span>{"Google Maps"}</span></div>
            <div className="review-aggregate">
              <strong aria-hidden="true">{isEnglish ? "4.2" : "4,2"}</strong>
              <div>
                <div className="review-stars rating-84" role="img" aria-label={isEnglish ? "4.2 out of 5 stars" : "4,2 stelle su 5"} />
                <p>{isEnglish ? "1,090 reviews" : "1.090 recensioni"}</p>
              </div>
            </div>
            <p className="review-snapshot">{isEnglish ? "The 10 newest Google reviews as of " : "Le 10 recensioni Google più recenti al "}<time dateTime="2026-11-29">{isEnglish ? "29 November 2026" : "29 novembre 2026"}</time>{isEnglish ? ". Written comments are summarised." : ". I commenti sono riassunti."}</p>
            <a className="text-link" href="https://www.google.com/maps/place/I+Capuleti+di+Innamorato+Giuseppe/@45.5054698,11.406078,17z/data=!3m1!4b1!4m6!3m5!1s0x477f37c24755e1b5:0xc2faad54557f5c9f!8m2!3d45.5054698!4d11.406078!16s%2Fg%2F1vwlmzz2">{isEnglish ? "Read reviews on Google Maps " : "Leggi le recensioni su Google Maps "}<svg className="icon" aria-hidden="true"><use href="#external" /></svg></a>
          </div>
          <div className="review-carousel" data-scroll-reveal="content" data-carousel-label={isEnglish ? "carousel" : "carosello"} data-slide-label={isEnglish ? "review" : "recensione"} data-separator={isEnglish ? "of" : "di"}>
            <div className="review-controls" role="group" aria-label={isEnglish ? "Review controls" : "Comandi delle recensioni"} hidden>
              <button className="review-play" type="button" data-play={isEnglish ? "Start rotation" : "Avvia scorrimento"} data-pause={isEnglish ? "Pause rotation" : "Ferma scorrimento"}><svg className="icon review-play-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg><svg className="icon review-pause-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6v12m6-12v12" /></svg><span className="review-play-label">{isEnglish ? "Start rotation" : "Avvia scorrimento"}</span></button>
              <div className="review-steps">
                <button type="button" data-step="-1" aria-label={isEnglish ? "Previous review" : "Recensione precedente"} aria-controls="review-slides"><svg className="icon" aria-hidden="true"><use href="#review-arrow" /></svg></button>
                <span className="review-count" aria-hidden="true" />
                <button type="button" data-step="1" aria-label={isEnglish ? "Next review" : "Prossima recensione"} aria-controls="review-slides"><svg className="icon" aria-hidden="true"><use href="#review-arrow" /></svg></button>
              </div>
            </div>
            <div className="review-slides" id="review-slides">
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"BG"}</span>
                  <div><strong className="review-author">{"Betti Gramigna"}</strong><span className="review-meta">{isEnglish ? "7 reviews" : "7 recensioni"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Praised the pizzas and dough, the value, the punctual service and the friendly welcome." : "Apprezza le pizze e gli impasti, il rapporto qualità-prezzo, la puntualità e la gentilezza."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"СВ"}</span>
                  <div><strong className="review-author">{"Сергей Варфоломеев"}</strong><span className="review-meta">{isEnglish ? "3 photos" : "3 foto"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Gave top marks for food, service and atmosphere, and noted that it was quiet and parking was plentiful." : "Ha dato il massimo a cibo, servizio e atmosfera. Ha trovato il locale tranquillo e con molti posti auto liberi."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"FC"}</span>
                  <div><strong className="review-author">{"Fornasa Cinzia"}</strong><span className="review-meta">{isEnglish ? "4 reviews" : "4 recensioni"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-80" role="img" aria-label={isEnglish ? "4 out of 5 stars" : "4 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"4/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "At dinner, rated the food and service 5 out of 5 and the atmosphere 2 out of 5." : "A cena ha valutato cibo e servizio 5 su 5 e l’atmosfera 2 su 5."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"ED"}</span>
                  <div><strong className="review-author">{"Elisa Dalla Grana"}</strong><span className="review-meta">{isEnglish ? "Local Guide · 29 reviews" : "Local Guide · 29 recensioni"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Really enjoyed the food when dining in." : "Ha apprezzato molto il cibo, mangiando al ristorante."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"NM"}</span>
                  <div><strong className="review-author">{"Nicolò Meggiolaro"}</strong></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Rated the food 5 out of 5 and the service and atmosphere 4 out of 5." : "Ha valutato il cibo 5 su 5, il servizio e l’atmosfera 4 su 5."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"F"}</span>
                  <div><strong className="review-author">{"fimi"}</strong><span className="review-meta">{isEnglish ? "Local Guide · 105 reviews · 401 photos" : "Local Guide · 105 recensioni · 401 foto"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-60" role="img" aria-label={isEnglish ? "3 out of 5 stars" : "3 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"3/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Enjoyed the pizza, the presentation and the welcome. Rated food and atmosphere 4 out of 5 and service 3 out of 5." : "Ha apprezzato la pizza, la presentazione dei piatti e l’accoglienza. Ha dato 4 su 5 a cibo e atmosfera e 3 su 5 al servizio."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"BV"}</span>
                  <div><strong className="review-author">{"beppe vereco"}</strong><span className="review-meta">{isEnglish ? "Local Guide · 59 reviews" : "Local Guide · 59 recensioni"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "In town for a concert, enjoyed the pizza, the varied menu, the warm welcome and the good value." : "In città per un concerto, ha apprezzato la pizza, il menù vario, l’accoglienza e il buon rapporto qualità-prezzo."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"ML"}</span>
                  <div><strong className="review-author">{"Mauro Lovato"}</strong><span className="review-meta">{isEnglish ? "Local Guide · 285 reviews · 25 photos" : "Local Guide · 285 recensioni · 25 foto"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-60" role="img" aria-label={isEnglish ? "3 out of 5 stars" : "3 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"3/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Rated food, service and atmosphere 4 out of 5." : "Ha valutato cibo, servizio e atmosfera 4 su 5."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"BL"}</span>
                  <div><strong className="review-author">{"Badr Lachgar"}</strong><span className="review-meta">{isEnglish ? "2 reviews · 1 photo" : "2 recensioni · 1 foto"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Rating without a written review." : "Valutazione senza commento."}</p>
              </div>
              <div className="review-slide">
                <div className="review-reviewer">
                  <span className="review-initials" aria-hidden="true">{"EP"}</span>
                  <div><strong className="review-author">{"Elisabetta Pretto"}</strong><span className="review-meta">{isEnglish ? "4 reviews" : "4 recensioni"}</span></div>
                </div>
                <div className="review-rating">
                  <div className="review-stars rating-100" role="img" aria-label={isEnglish ? "5 out of 5 stars" : "5 stelle su 5"} />
                  <span className="review-rating-score" aria-hidden="true">{"5/5"}</span>
                </div>
                <p className="review-summary">{isEnglish ? "Rating without a written review." : "Valutazione senza commento."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

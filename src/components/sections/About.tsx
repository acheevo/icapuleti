import { isEnglish } from '@/content/restaurant';

export default function About() {
  return (
    <section className="about" id="chi-siamo" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <h2 id="about-title" data-scroll-reveal="heading">{isEnglish ? "About us" : "Chi siamo"}</h2>
        <figure className="about-portrait" data-scroll-reveal="media">
          <img src="/assets/squadra.webp" alt={isEnglish ? "Two members of the I Capuleti team behind the counter" : "Due membri della squadra dei Capuleti al bancone"} width={640} height={640} loading="lazy" decoding="async" />
          <figcaption>{isEnglish ? "The I Capuleti team" : "La squadra dei Capuleti"}</figcaption>
        </figure>
        <div className="about-copy" data-scroll-reveal="content">
          <p>{isEnglish ? "Giuseppe Innamorato took over I Capuleti on 1 October 2017. At number 9 Largo Vittorio Boschetti, you can stop in for a margherita, sit down to Vicenza-style cod, or finish dinner with a homemade dessert." : "Giuseppe Innamorato ha preso in gestione I Capuleti il 1º ottobre 2017. Da allora, al numero 9 di Largo Vittorio Boschetti, la pizzeria e la cucina condividono la stessa tavola. Puoi passare per una margherita, fermarti per il baccalà alla vicentina o chiudere la cena con un dolce fatto in casa."}</p>
          <p>{isEnglish ? "The name recalls Romeo and Juliet, whose story is associated with the two castles above Montecchio Maggiore." : "Il nome richiama la storia di Giulietta e Romeo, che a Montecchio Maggiore si ritrova nei due castelli sopra la città."}</p>
        </div>
      </div>
    </section>
  );
}

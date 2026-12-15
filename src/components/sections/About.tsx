import MobileDetails from '@/components/ui/MobileDetails';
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
          <p>{isEnglish
            ? "We’re passionate about cooking, about making pizza and about bringing honest flavours and a touch of elegance to the same table. Every day, we welcome our guests into a warm, familiar setting where they can feel at home."
            : "C'è una passione autentica, qui dentro: per la cucina e per la pizzeria, e per l'idea che i sapori genuini possano stare bene insieme all'eleganza, allo stesso tavolo. Ogni giorno accogliamo i nostri ospiti in un ambiente familiare, dove sentirsi a casa."}</p>
          <MobileDetails id="about-details" context={isEnglish ? "about us" : "su di noi"}>
            <p>{isEnglish
              ? "Our name goes back to a love story and the city that tells it. Around our table, we keep that story alive. Giuseppe Innamorato took over I Capuleti on 1 October 2017. Ever since, the pizzeria and the kitchen have shared a table at 9 Largo Vittorio Boschetti. Giuseppe brings years of experience to the dining room, along with an easy way with people that comes from loving what he does."
              : "Il nome viene da lontano: da una storia d'amore e da una città che la racconta. Qui la tavola è il nostro modo di farla durare. Dal 1º ottobre 2017 Giuseppe Innamorato ha preso in gestione I Capuleti e da allora, al numero 9 di Largo Vittorio Boschetti, pizzeria e cucina condividono la stessa tavola. È lui a portare in sala la sua esperienza e il suo modo di stare tra la gente, con la semplicità di chi ama questo mestiere."}</p>
            <p>{isEnglish
              ? "We love taking a moment before service to look around the dining room. We love it even more when it’s full of people, the sound of your conversations and the aromas drifting out of the kitchen. For a taste of the real thing, come and see us here in the neighbourhood, among the people of Montecchio. We’ll be waiting with a smile."
              : "Amiamo fermarci prima del servizio e osservare la sala. Ma ci piace ancora di più quando è piena di gente, delle vostre parole e dei profumi che escono dalla cucina. Se cerchi un'esperienza genuina, vieni a trovarci: siamo nel quartiere, tra la gente di Montecchio. Ti aspettiamo con il sorriso."}</p>
          </MobileDetails>
        </div>
      </div>
    </section>
  );
}

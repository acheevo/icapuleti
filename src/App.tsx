import { useEffect } from 'react';
import { Header, Footer, Hero, Features, Instagram, CTA } from '@/components';
import SiteIcons from '@/components/layout/SiteIcons';
import { restaurant } from '@/content/restaurant';
import { enhanceRestaurant } from '@/lib/restaurant/index.js';

function App() {
  useEffect(() => {
    const cleanup = enhanceRestaurant();
    const fragment = window.location.hash.slice(1);
    if (fragment) document.getElementById(fragment)?.scrollIntoView({ behavior: 'instant' });
    return cleanup;
  }, []);

  return (
    <div id="inizio">
      <a className="skip-link" href="#contenuto">{restaurant.skip}</a>
      <SiteIcons />
      <Header />
      <main id="contenuto" tabIndex={-1}>
        <Hero />
        <Features />
        <Instagram />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;

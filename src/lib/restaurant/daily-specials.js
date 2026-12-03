import { formatServiceDate, serviceDate } from './specials-date.js';

export default function mount({ setInterval, listen, signal }) {
  const section = document.querySelector('.daily-specials');
  const dailyDate = section.querySelector('.daily-specials-date');
  const dailyText = section.querySelector('.daily-specials-text');
  const language = document.documentElement.lang;
  let specials = null;
  let loading = false;

  function renderSpecials() {
    const date = serviceDate();
    const entry = specials?.date === date ? specials : null;
    const text = entry?.[language] || entry?.it || '';

    section.hidden = !text;
    if (!text) return;

    dailyDate.dateTime = date;
    dailyDate.textContent = formatServiceDate(date, language === 'it' ? 'it-IT' : 'en-GB');
    dailyText.lang = entry[language] ? language : 'it';
    dailyText.textContent = text;
  }

  async function refreshSpecials() {
    renderSpecials();
    if (loading) return;
    loading = true;

    try {
      const response = await fetch('/assets/daily-specials.json', { cache: 'no-cache', signal });
      if (!response.ok) return;

      const entry = await response.json();
      specials = entry ? { date: entry.date, it: entry.it?.trim(), en: entry.en?.trim() } : null;
      renderSpecials();
    } catch {
      // Keep an already loaded entry for the current day when the connection drops.
    } finally {
      loading = false;
    }
  }

  function refreshWhenVisible() {
    if (!document.hidden) refreshSpecials();
  }

  refreshSpecials();
  setInterval(refreshWhenVisible, 60_000);
  listen(document, 'visibilitychange', refreshWhenVisible);
}

export default function mount({ listen, onCleanup }) {
  const languageSwitches = document.querySelectorAll('.language-switch');
  const languageLinks = Array.from(document.querySelectorAll('.language-options a'), link => ({
    link,
    page: link.getAttribute('href'),
  }));
  const menuSection = document.getElementById('menu');

  function updateLanguageLinks() {
    for (const { link, page } of languageLinks) {
      link.setAttribute('href', page + window.location.hash);
    }
  }

  for (const { link, page } of languageLinks) {
    const picker = link.closest('.language-switch');

    listen(link, 'click', event => {
      if (link.hasAttribute('aria-current')) {
        event.preventDefault();
        picker.open = false;
        picker.querySelector('summary').focus();
        return;
      }

      if (!link.closest('.mobile-actions')) return;
      const { top, bottom } = menuSection.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      if (top > viewportCenter || bottom < viewportCenter) return;

      const selectedTab = menuSection.querySelector('.menu-tabs [aria-selected="true"]');
      const browsingPizzeria = selectedTab?.getAttribute('aria-controls') === 'menu-pizzeria'
        && menuSection.querySelector('.menu-search-results').hidden;
      link.setAttribute('href', page + (browsingPizzeria ? '#menu-pizzeria' : '#menu'));
    });
  }

  for (const picker of languageSwitches) {
    listen(picker, 'keydown', event => {
      if (event.key !== 'Escape' || !picker.open) return;
      event.preventDefault();
      picker.open = false;
      picker.querySelector('summary').focus();
    });
  }

  function closeLanguageSwitchesOutside(event) {
    for (const picker of languageSwitches) {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    }
  }

  listen(document, 'click', closeLanguageSwitchesOutside);
  listen(document, 'focusin', closeLanguageSwitchesOutside);
  listen(window, 'hashchange', updateLanguageLinks);
  listen(window, 'pageshow', () => {
    for (const picker of languageSwitches) picker.open = false;
    updateLanguageLinks();
  });
  updateLanguageLinks();
  onCleanup(() => {
    for (const { link, page } of languageLinks) link.setAttribute('href', page);
  });
}

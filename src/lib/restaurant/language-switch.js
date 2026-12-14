export default function mount({ listen, onCleanup }) {
  const disclosures = document.querySelectorAll('.language-switch');
  const languageLinks = Array.from(document.querySelectorAll('.language-options a, .mobile-language'), link => ({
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
    listen(link, 'click', () => {
      if (!link.matches('.mobile-language')) return;
      const { top, bottom } = menuSection.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      if (top > viewportCenter || bottom < viewportCenter) return;

      const selectedTab = menuSection.querySelector('.menu-tabs [aria-selected="true"]');
      const panel = selectedTab?.getAttribute('aria-controls');
      const browsingPanel = panel && panel !== 'menu-ristorante'
        && menuSection.querySelector('.menu-search-results').hidden;
      link.setAttribute('href', page + (browsingPanel ? '#' + panel : '#menu'));
    });
  }

  for (const picker of disclosures) {
    listen(picker, 'click', event => {
      if (event.target.closest('a')) picker.open = false;
    });
    listen(picker, 'keydown', event => {
      if (event.key !== 'Escape' || !picker.open) return;
      event.preventDefault();
      picker.open = false;
      picker.querySelector('summary').focus();
    });
  }

  function closeOutside(event) {
    for (const picker of disclosures) {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    }
  }

  listen(document, 'click', closeOutside);
  listen(document, 'focusin', closeOutside);
  listen(window, 'hashchange', updateLanguageLinks);
  listen(window, 'pageshow', () => {
    for (const picker of disclosures) picker.open = false;
    updateLanguageLinks();
  });
  updateLanguageLinks();
  onCleanup(() => {
    for (const { link, page } of languageLinks) link.setAttribute('href', page);
  });
}

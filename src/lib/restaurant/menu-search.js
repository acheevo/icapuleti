const aliases = new Map([
  ['birra', 'birre'], ['beer', 'beers'], ['polpo', 'polipo'], ['vino', 'vini'],
  ['wine', 'wines'], ['pizze', 'pizza'], ['desserts', 'dessert'], ['dolce', 'dolci'],
]);

function words(value) {
  const tokens = value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .match(/[\p{L}\p{N}]+/gu) ?? [];
  return tokens.map(word => aliases.get(word) ?? word);
}

function matches(tokens, term) {
  return tokens.some(word => term.length <= 3 ? word === term : word.includes(term));
}

export default function mount({ listen }) {
  const searchForm = document.querySelector('.menu-search');
  const controls = searchForm.parentElement;
  const trigger = controls.querySelector('.menu-search-trigger');
  const queryField = searchForm.querySelector('input');
  const clearSearch = searchForm.querySelector('button[type="reset"]');
  const searchStatus = searchForm.querySelector('[role="status"]');
  const searchResults = document.querySelector('.menu-search-results');
  const suggestions = document.querySelectorAll('.menu-suggestion');
  const menuBrowser = document.querySelector('.menu-browser');
  const mobile = window.matchMedia('(max-width: 760px)');
  const english = searchForm.lang === 'en';
  const empty = english ? 'No matches. Try an ingredient or clear your search.'
    : 'Nessun risultato. Prova con un ingrediente o cancella la ricerca.';

  // Index only menu text. Allergen numbers and screen reader labels are not ingredients.
  const menus = Array.from(document.querySelectorAll('[data-menu-search-group]'), panel => ({
    title: panel.querySelector('h3, summary').textContent,
    dishes: Array.from(panel.querySelectorAll('.dishes li'), row => {
      const description = row.querySelector('.dish-description');
      const subcategory = row.parentElement.previousElementSibling;
      const details = row.closest('details');
      const category = subcategory?.matches('h4') ? subcategory : details.querySelector('summary');
      const text = Array.from(description.querySelectorAll(':scope > strong, :scope > span'), child => child.textContent);
      return {
        row,
        notice: details.querySelector('.category-allergens'),
        local: words([...text, category.textContent, panel.dataset.menuSearchGroup].join(' ')),
        extra: words([description.dataset.searchAlias, category.dataset.searchAlias].join(' ')),
      };
    }),
  }));

  function searchMenu() {
    const terms = words(queryField.value);
    const searching = terms.length > 0;
    clearSearch.hidden = !queryField.value;
    menuBrowser.classList.toggle('is-searching', searching);
    searchResults.hidden = !searching;
    searchResults.replaceChildren();
    searchStatus.textContent = '';
    suggestions.forEach(item => { item.hidden = true; });
    if (!searching) return;

    let total = 0;
    for (const menu of menus) {
      const results = menu.dishes.filter(dish =>
        terms.every(term => matches(dish.local, term) || matches(dish.extra, term)));
      if (!results.length) continue;
      const local = dish => terms.every(term => matches(dish.local, term));
      results.sort((a, b) => Number(local(b)) - Number(local(a)));

      const group = document.createElement('div');
      const heading = document.createElement('h3');
      heading.textContent = menu.title;
      group.append(heading);
      // Keep category notices separate from individual dish codes.
      for (const notice of new Set(results.map(dish => dish.notice))) {
        if (notice) group.append(notice.cloneNode(true));
        const list = document.createElement('ul');
        list.className = 'dishes';
        list.setAttribute('role', 'list');
        for (const dish of results) {
          if (dish.notice === notice) list.append(dish.row.cloneNode(true));
        }
        group.append(list);
      }
      searchResults.append(group);
      total += results.length;
    }

    if (total) {
      const label = english ? (total === 1 ? 'result' : 'results') : (total === 1 ? 'risultato' : 'risultati');
      searchStatus.textContent = total + ' ' + label;
      return;
    }
    const query = terms.join(' ');
    const suggestion = Array.from(suggestions).find(item => item.dataset.query === 'dessert'
      ? /\b(dolci|dessert)\b/.test(query) : /\b(menu fisso|set lunch|pranzo|lunch)\b/.test(query));
    if (suggestion) suggestion.hidden = false;
    searchStatus.textContent = suggestion ? (english ? 'Daily selection' : 'Proposte del giorno') : empty;
  }

  function setOpen(open) {
    trigger.setAttribute('aria-expanded', String(open));
    searchForm.hidden = !open;
  }

  function clear() {
    queryField.value = '';
    searchMenu();
  }

  function close() {
    clear();
    setOpen(false);
    trigger.focus();
  }

  listen(trigger, 'click', () => {
    if (!searchForm.hidden) return close();
    // Opening search can unstick the controls on a short screen.
    if (controls.parentElement.getBoundingClientRect().top < 0) {
      controls.parentElement.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    setOpen(true);
    queryField.focus();
  });
  listen(controls.parentElement, 'keydown', event => {
    if (event.key !== 'Escape' || searchForm.hidden) return;
    if (!mobile.matches && !searchForm.contains(event.target) && !queryField.value) return;
    event.preventDefault();
    if (mobile.matches) close();
    else clear();
  });
  listen(searchForm, 'submit', event => event.preventDefault());
  listen(searchForm, 'reset', event => {
    event.preventDefault();
    clear();
    queryField.focus();
  });
  listen(queryField, 'input', searchMenu);
  listen(mobile, 'change', () => setOpen(!mobile.matches || !!queryField.value || searchForm.contains(document.activeElement)));
  setOpen(!mobile.matches);
  searchMenu();
}

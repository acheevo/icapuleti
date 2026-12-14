export default function mount({ listen }) {
  const searchForm = document.querySelector('.menu-search');
  const searchControls = searchForm.parentElement;
  const queryField = searchForm.querySelector('input');
  const clearSearch = searchForm.querySelector('button[type="reset"]');
  const searchStatus = searchForm.querySelector('[role="status"]');
  const searchResults = document.querySelector('.menu-search-results');
  const menuBrowser = document.querySelector('.menu-browser');
  const searchMessages = document.documentElement.lang === 'en'
    ? { empty: 'No results. Try “margherita” or “mozzarella”.', one: '1 result', many: 'results' }
    : { empty: 'Nessun risultato. Prova «margherita» o «mozzarella».', one: '1 risultato', many: 'risultati' };

  function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  const searchableMenus = Array.from(document.querySelectorAll('[data-menu-search-group]'), panel => ({
    title: panel.querySelector('h3, summary').textContent,
    dishes: Array.from(panel.querySelectorAll('.dishes li'), row => {
      const description = row.querySelector('.dish-description');
      const subcategory = row.parentElement.previousElementSibling;
      const category = subcategory?.matches('h4') ? subcategory : row.closest('details').querySelector('summary');
      const descriptionText = Array.from(description.querySelectorAll(':scope > strong, :scope > span'), child => child.textContent).join(' ');
      const terms = [descriptionText, description.dataset.searchAlias, category.dataset.searchAlias,
        (category.querySelector('[data-category-name]') ?? category).textContent, panel.dataset.menuSearchGroup];
      return { row, text: normalizeSearch(terms.join(' ')) };
    }),
  }));

  function searchMenu() {
    const query = normalizeSearch(queryField.value);
    const stickyTop = parseFloat(getComputedStyle(searchControls).top);
    if (!searchResults.hidden && searchControls.getBoundingClientRect().top <= stickyTop) {
      searchControls.parentElement.scrollIntoView({ behavior: 'instant' });
    }
    clearSearch.hidden = !queryField.value;
    menuBrowser.classList.toggle('is-searching', Boolean(query));
    searchResults.hidden = !query;
    searchResults.replaceChildren();

    if (!query) {
      searchStatus.textContent = '';
      return;
    }

    const terms = query.split(' ');
    let total = 0;

    for (const menu of searchableMenus) {
      const matches = menu.dishes.filter(dish => terms.every(term => dish.text.includes(term)));
      if (!matches.length) continue;

      const group = document.createElement('div');
      const heading = document.createElement('h3');
      const list = document.createElement('ul');
      heading.textContent = menu.title;
      list.className = 'dishes';
      list.setAttribute('role', 'list');
      list.append(...matches.map(dish => dish.row.cloneNode(true)));
      group.append(heading, list);
      searchResults.append(group);
      total += matches.length;
    }

    searchStatus.textContent = total === 0
      ? searchMessages.empty
      : total === 1 ? searchMessages.one : `${total} ${searchMessages.many}`;
  }

  listen(searchForm, 'submit', event => event.preventDefault());
  listen(searchForm, 'reset', event => {
    event.preventDefault();
    queryField.value = '';
    queryField.focus();
    searchMenu();
  });
  listen(queryField, 'input', searchMenu);
  searchForm.hidden = false;
  searchMenu();
}

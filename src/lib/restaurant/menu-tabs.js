export default function mount({ listen, onCleanup }) {
  const menuTabs = document.querySelector('.menu-tabs');
  const tabs = Array.from(menuTabs.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const headings = panels.map(panel => panel.querySelector('h3'));
  const menuNotes = document.querySelector('.menu-notes');
  const dailySpecialsSection = document.querySelector('.daily-specials');
  const restaurantSide = panels[0].parentElement;
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  let activeIndex = Math.max(0, panels.findIndex(panel => '#' + panel.id === window.location.hash));

  function updateLayout() {
    const useTabs = mobileLayout.matches;
    const focusedTab = tabs.indexOf(document.activeElement);
    menuTabs.hidden = !useTabs;

    const notesParent = useTabs ? dailySpecialsSection.parentElement : restaurantSide;
    if (menuNotes.parentElement !== notesParent) {
      const focusedNote = menuNotes.contains(document.activeElement) ? document.activeElement : null;
      notesParent.insertBefore(menuNotes, useTabs ? dailySpecialsSection : null);
      focusedNote?.focus({ preventScroll: true });
    }

    for (const [index, tab] of tabs.entries()) {
      const panel = panels[index];
      const selected = index === activeIndex;

      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      headings[index].classList.toggle('visually-hidden', useTabs);
      panel.hidden = useTabs && !selected;
      panel.setAttribute('aria-labelledby', useTabs ? tab.id : headings[index].id);

      if (useTabs) {
        panel.setAttribute('role', 'tabpanel');
      } else {
        panel.removeAttribute('role');
      }
    }

    if (!useTabs && focusedTab !== -1) {
      headings[focusedTab].tabIndex = -1;
      headings[focusedTab].focus();
    }
  }

  function selectTab(index, focus = false) {
    const controls = menuTabs.parentElement;
    const pinned = controls.getBoundingClientRect().top <= parseFloat(getComputedStyle(controls).top);
    activeIndex = index;
    updateLayout();
    if (pinned) controls.parentElement.scrollIntoView({ behavior: 'instant' });
    if (focus) tabs[index].focus({ preventScroll: true });
  }

  for (const [index, tab] of tabs.entries()) {
    listen(tab, 'click', () => selectTab(index));
    listen(tab, 'keydown', event => {
      const target = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];

      if (target === undefined) return;
      event.preventDefault();
      selectTab(target, true);
    });
  }

  listen(mobileLayout, 'change', ({ matches }) => {
    const focusedPanel = panels.findIndex(panel => panel.contains(document.activeElement));
    if (matches && focusedPanel !== -1) activeIndex = focusedPanel;
    updateLayout();
  });
  updateLayout();

  function openLinkedAllergens() {
    if (window.location.hash === '#allergeni') {
      const legend = document.getElementById('allergeni');
      legend.parentElement.open = true;
      legend.focus({ preventScroll: true });
    }
  }

  // A repeated link to the same fragment won't fire hashchange.
  listen(document.getElementById('menu'), 'click', event => {
    if (event.target.closest('.allergen-codes')) {
      document.getElementById('allergeni').parentElement.open = true;
    }
  });
  listen(window, 'hashchange', openLinkedAllergens);
  openLinkedAllergens();
  onCleanup(() => restaurantSide.append(menuNotes));
}

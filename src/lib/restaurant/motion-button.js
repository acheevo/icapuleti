// Remember explicit choices within the tab, including across language changes.
export function motionButton(container, name, listen, update) {
  const button = container.querySelector('.motion-button');
  const key = 'icapuleti.pause.' + name;
  let enabled = true;
  try {
    enabled = sessionStorage.getItem(key) !== 'true';
  } catch {
    // The control still works without storage.
  }
  listen(button, 'click', () => {
    enabled = !enabled;
    try {
      sessionStorage.setItem(key, String(!enabled));
    } catch {
      // Keep the choice for the current page.
    }
    update();
  });
  return {
    button,
    get enabled() { return enabled; },
    stop() { enabled = false; },
    render(available) {
      button.hidden = !available;
      button.toggleAttribute('data-paused', !enabled);
      button.title = enabled ? button.dataset.pause : button.dataset.play;
      button.setAttribute('aria-label', button.title);
    },
  };
}

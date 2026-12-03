export default function mount({ listen }) {
  const headerSocial = document.querySelector('.header-social');

  listen(headerSocial, 'pointerenter', () => {
    if (!headerSocial.querySelector(':focus-visible')) headerSocial.removeAttribute('data-label-dismissed');
  });

  listen(headerSocial, 'focusin', () => headerSocial.removeAttribute('data-label-dismissed'));

  listen(document, 'keydown', event => {
    if (event.key === 'Escape' && headerSocial.matches(':hover, :has(a:focus-visible)')) {
      headerSocial.setAttribute('data-label-dismissed', '');
    }
  });
}

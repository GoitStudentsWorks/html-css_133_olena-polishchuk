const header = document.querySelector('.header');
const mobileMenu = document.querySelector('#mobile-menu');
const menuOpenButton = header?.querySelector('.header-menu-open');
const menuCloseButton = header?.querySelector('.header-menu-close');

if (header && mobileMenu && menuOpenButton && menuCloseButton) {
  const setMenuOpen = (isOpen, restoreFocus = false) => {
    mobileMenu.hidden = !isOpen;
    header.classList.toggle('is-menu-open', isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
    menuOpenButton.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      menuCloseButton.focus();
    } else if (restoreFocus) {
      menuOpenButton.focus({ preventScroll: true });
    }
  };

  menuOpenButton.addEventListener('click', () => setMenuOpen(true));
  menuCloseButton.addEventListener('click', () => setMenuOpen(false, true));

  mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
      requestAnimationFrame(() => menuOpenButton.focus({ preventScroll: true }));
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      setMenuOpen(false, true);
    }
  });

  window.matchMedia('(min-width: 1440px)').addEventListener('change', event => {
    if (event.matches && !mobileMenu.hidden) {
      setMenuOpen(false);
    }
  });
}

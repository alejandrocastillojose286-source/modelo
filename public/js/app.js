document.documentElement.classList.add('js');

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

const filterButtons = document.querySelectorAll('[data-filter]');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    productCards.forEach((card) => {
      const matches = filter === 'Todas' || card.dataset.category === filter;
      clearTimeout(card.filterTimeout);

      if (matches) {
        card.hidden = false;
        requestAnimationFrame(() => card.classList.remove('is-filter-hidden'));
        return;
      }

      card.classList.add('is-filter-hidden');
      card.filterTimeout = setTimeout(() => {
        if (card.classList.contains('is-filter-hidden')) {
          card.hidden = true;
        }
      }, 240);
    });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.navigation-links');

if (menuToggle && navigationLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    navigationLinks.classList.toggle('is-open', !isOpen);
  });

  navigationLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
      navigationLinks.classList.remove('is-open');
    });
  });
}

const bagCount = document.querySelector('#bag-count');
const toast = document.querySelector('#bag-toast');
let bagItems = 0;
let toastTimeout;

document.querySelectorAll('[data-add-to-bag]').forEach((button) => {
  button.addEventListener('click', () => {
    bagItems += 1;
    bagCount.textContent = String(bagItems);
    toast.textContent = `${button.getAttribute('aria-label').replace('Añadir ', '').replace(' a la bolsa', '')} añadido a tu bolsa`;
    toast.classList.add('is-visible');
    button.querySelector('span').textContent = '✓';

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2200);
    setTimeout(() => {
      button.querySelector('span').textContent = '+';
    }, 1000);
  });
});

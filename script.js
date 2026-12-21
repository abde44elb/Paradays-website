const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.querySelector('.search-panel');
const searchForm = document.querySelector('.search-form');
const searchClose = document.querySelector('.search-close');
const searchInput = document.querySelector('.search-form input');
const cartCount = document.querySelector('.cart-count');
const toast = document.querySelector('.toast');
const toastProduct = toast ? toast.querySelector('small') : null;
const productCards = Array.from(document.querySelectorAll('.product-card'));

function setMobileMenu(open) {
  if (!menuToggle || !mobileNav) return;
  mobileNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
}

menuToggle?.addEventListener('click', () => {
  setMobileMenu(!mobileNav?.classList.contains('open'));
});

document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => setMobileMenu(false));
});

function filterProducts(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  productCards.forEach(card => {
    const haystack = `${card.textContent} ${card.dataset.keywords || ''}`.toLowerCase();
    card.classList.toggle('is-hidden', query.length > 0 && !haystack.includes(query));
  });
}

searchToggle?.addEventListener('click', () => {
  if (!searchPanel) return;
  const open = searchPanel.classList.toggle('open');
  if (open && searchInput) {
    setTimeout(() => searchInput.focus(), 300);
  }
});

searchInput?.addEventListener('input', () => filterProducts(searchInput.value));

searchClose?.addEventListener('click', () => {
  if (!searchPanel || !searchInput) return;
  searchPanel.classList.remove('open');
  searchInput.value = '';
  filterProducts('');
});

searchForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!searchInput) return;
  filterProducts(searchInput.value);
  document.querySelector('#bestsellers')?.scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    const active = button.classList.toggle('active');
    button.textContent = active ? '♥' : '♡';
  });
});

let bagCount = 0;
let toastTimer;

document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', () => {
    bagCount += 1;
    if (cartCount) cartCount.textContent = String(bagCount);
    if (toast && toastProduct) {
      toastProduct.textContent = button.dataset.product || 'Item';
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.desktop-nav a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-40% 0px -55%' });

sections.forEach(section => navObserver.observe(section));
/* ============================================
   MobiKart - Simple Animated Homepage
   Tailwind classes, vanilla JS, and IntersectionObserver.
   ============================================ */

const MobiKartHome = (() => {
  'use strict';

  const CART_KEY = 'mobikartCartCount';
  const WISHLIST_KEY = 'mobikartWishlist';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroIndex = 0;
  let heroTimer;

  const heroSlides = [
    {
      offer: 'Latest 5G Smartphones',
      title: 'Powerful performance at smarter prices.',
      text: 'Shop smooth 5G mobiles with long battery life, bright displays, and trusted MobiKart service.',
      price: 14999,
      image: 'assets/images/banners/hero-phones.svg',
      primary: 'Shop Now',
      secondary: 'Explore Mobiles'
    },
    {
      offer: 'Smart Mobile Deals',
      title: 'Upgrade your phone without overspending.',
      text: 'Find popular phones from Apple, Samsung, OnePlus, Xiaomi, Realme, Vivo, Oppo, and more.',
      price: 10999,
      image: 'assets/images/banners/hero-sale.svg',
      primary: 'Shop Now',
      secondary: 'Explore Mobiles'
    }
  ];

  const benefits = [
    { icon: 'fa-truck-fast', title: 'Free Delivery', text: 'On selected orders' },
    { icon: 'fa-shield-halved', title: 'Genuine Products', text: 'Original mobile phones' },
    { icon: 'fa-rotate-left', title: 'Easy Returns', text: 'Simple return support' },
    { icon: 'fa-lock', title: 'Secure Payments', text: 'Safe online checkout' }
  ];

  const categoriesList = [
    { icon: 'fa-mobile-screen-button', name: 'Smartphones' },
    { icon: 'fa-signal', name: '5G Phones' },
    { icon: 'fa-gamepad', name: 'Gaming Phones' },
    { icon: 'fa-camera', name: 'Camera Phones' },
    { icon: 'fa-indian-rupee-sign', name: 'Budget Phones' },
    { icon: 'fa-crown', name: 'Premium Phones' },
    { icon: 'fa-clock', name: 'Smartwatches' },
    { icon: 'fa-headphones-simple', name: 'Accessories' }
  ];

  const budgetList = [
    { range: 'Under ₹10,000', text: 'Good phones for daily use' },
    { range: '₹10,000-₹20,000', text: 'Balanced 5G choices' },
    { range: '₹20,000-₹30,000', text: 'Better cameras and display' },
    { range: 'Above ₹30,000', text: 'Premium mobile experience' }
  ];

  const brandList = ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme', 'Motorola', 'Vivo', 'Oppo'];

  const featuredMobiles = [
    { id: 1, brand: 'Samsung', name: 'Samsung Galaxy A Series', rating: 4.3, price: 18999, originalPrice: 22999, image: 'assets/images/products/phone-samsung.svg' },
    { id: 2, brand: 'Apple', name: 'Apple iPhone 15', rating: 4.6, price: 69999, originalPrice: 79999, image: 'assets/images/products/phone-iphone.svg' },
    { id: 3, brand: 'OnePlus', name: 'OnePlus Nord 5G', rating: 4.4, price: 24999, originalPrice: 27999, image: 'assets/images/products/phone-oneplus.svg' },
    { id: 4, brand: 'Xiaomi', name: 'Xiaomi Redmi Note 5G', rating: 4.2, price: 15999, originalPrice: 18999, image: 'assets/images/products/phone-xiaomi.svg' },
    { id: 5, brand: 'Realme', name: 'Realme Narzo Pro', rating: 4.1, price: 12999, originalPrice: 14999, image: 'assets/images/products/phone-realme.svg' },
    { id: 6, brand: 'Motorola', name: 'Motorola Edge Series', rating: 4.3, price: 22999, originalPrice: 25999, image: 'assets/images/products/phone-motorola.svg' },
    { id: 7, brand: 'Vivo', name: 'Vivo V Series Camera Phone', rating: 4.4, price: 27999, originalPrice: 32999, image: 'assets/images/products/phone-vivo.svg' },
    { id: 8, brand: 'Oppo', name: 'Oppo Reno 5G', rating: 4.2, price: 29999, originalPrice: 34999, image: 'assets/images/products/phone-oppo.svg' }
  ];

  const accessories = [
    { name: 'Wireless Earbuds', price: 1999, image: 'assets/images/accessories/earbuds-modern.svg' },
    { name: 'Fast Charger', price: 899, image: 'assets/images/accessories/charger-modern.svg' },
    { name: 'Power Bank', price: 1499, image: 'assets/images/accessories/power-bank-modern.svg' },
    { name: 'Smartwatch', price: 2999, image: 'assets/images/accessories/smartwatch-modern.svg' },
    { name: 'Mobile Cover', price: 399, image: 'assets/images/accessories/cover-modern.svg' },
    { name: 'Charging Cable', price: 299, image: 'assets/images/accessories/cable-modern.svg' }
  ];

  const whyChoose = [
    { icon: 'fa-tags', title: 'Affordable Prices', text: 'Useful phones at student-friendly prices.' },
    { icon: 'fa-circle-check', title: 'Quality Products', text: 'Simple catalogue with trusted brands.' },
    { icon: 'fa-truck-fast', title: 'Fast Delivery', text: 'Quick delivery details for every order.' },
    { icon: 'fa-headset', title: 'Customer Support', text: 'Help when you need shopping support.' }
  ];

  const cardClasses = 'group transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg hover:border-blue-300';
  const buttonClasses = 'transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:scale-95';

  function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
  }

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  function revealAttributes(direction = 'up', index = 0) {
    const delay = Math.min((index % 5) * 100, 400);
    return `data-reveal="${direction}" data-delay="${delay}" style="--reveal-delay:${delay}ms"`;
  }

  function sectionTitle(id, title, text, direction = 'up') {
    return `
      <div class="mb-6" ${revealAttributes(direction, 0)}>
        <h2 id="${id}" class="text-2xl font-bold text-slate-900">${title}</h2>
        <p class="mt-1 text-sm text-slate-500">${text}</p>
      </div>
    `;
  }

  function getStoredNumber(key) {
    return Number(localStorage.getItem(key)) || 0;
  }

  function setStoredNumber(key, value) {
    localStorage.setItem(key, String(Math.max(0, value)));
  }

  function updateHeaderCounts() {
    const cartCount = getStoredNumber(CART_KEY);
    const wishlistCount = getStoredNumber(WISHLIST_KEY);

    setBadge('cart-count', cartCount);
    setBadge('mobile-cart-count', cartCount);
    setBadge('wishlist-count', wishlistCount);

    const subtotal = document.getElementById('cart-subtotal');
    if (subtotal) subtotal.textContent = '₹0';
  }

  function setBadge(id, count) {
    const badge = document.getElementById(id);
    if (!badge) return;
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }

  function showToast(message) {
    if (window.MobiKart?.ui?.toast) {
      MobiKart.ui.toast(message, 'success');
      return;
    }

    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-enter flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-lg';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-green-500"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }

  function addToCart(button, name) {
    const nextCount = getStoredNumber(CART_KEY) + 1;
    setStoredNumber(CART_KEY, nextCount);
    updateHeaderCounts();
    showToast(`${name} added to cart`);
    animateCartButton(button);
  }

  function animateCartButton(button) {
    if (!button) return;

    const originalHTML = button.innerHTML;
    button.classList.add('button-success', 'bg-green-600');
    button.innerHTML = '<span aria-hidden="true">✓</span> Added';
    button.disabled = true;

    setTimeout(() => {
      button.classList.remove('button-success', 'bg-green-600');
      button.innerHTML = originalHTML;
      button.disabled = false;
    }, 1000);
  }

  function toggleWishlist(button, id, name) {
    const activeClass = 'is-wishlisted';
    const isActive = button.classList.toggle(activeClass);
    const icon = button.querySelector('i');
    let count = getStoredNumber(WISHLIST_KEY);

    button.classList.add('heart-pop');

    if (isActive) {
      count += 1;
      icon.className = 'fa-solid fa-heart text-red-500 transition-transform duration-200';
      button.classList.add('bg-red-50');
      showToast(`${name} added to wishlist`);
    } else {
      count = Math.max(0, count - 1);
      icon.className = 'fa-regular fa-heart text-slate-500 transition-transform duration-200';
      button.classList.remove('bg-red-50');
      showToast(`${name} removed from wishlist`);
    }

    setTimeout(() => button.classList.remove('heart-pop'), 300);
    setStoredNumber(WISHLIST_KEY, count);
    updateHeaderCounts();
    localStorage.setItem(`mobikartWishlistItem${id}`, isActive ? 'yes' : 'no');
  }

  function renderHero() {
    const container = document.getElementById('home-hero');
    if (!container) return;

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8 py-5">
        <div class="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 shadow-xl animate-glow-soft">
          <div class="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-blue-400/20 blur-2xl animate-pulse-soft"></div><div class="pointer-events-none absolute -bottom-20 right-12 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl animate-pulse-soft"></div><div id="hero-slide-area" class="relative min-h-[520px] md:min-h-[360px]"></div>
          <button type="button" id="hero-prev" class="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-sm ${buttonClasses}" aria-label="Previous slide">
            <i class="fa-solid fa-chevron-left text-sm"></i>
          </button>
          <button type="button" id="hero-next" class="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-sm ${buttonClasses}" aria-label="Next slide">
            <i class="fa-solid fa-chevron-right text-sm"></i>
          </button>
          <div class="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            <button type="button" class="hero-dot h-2.5 w-2.5 rounded-full bg-white transition-all duration-300" aria-label="Show first slide"></button>
            <button type="button" class="hero-dot h-2.5 w-2.5 rounded-full bg-white/50 transition-all duration-300" aria-label="Show second slide"></button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('hero-prev')?.addEventListener('click', () => changeHero(-1));
    document.getElementById('hero-next')?.addEventListener('click', () => changeHero(1));
    document.querySelectorAll('.hero-dot').forEach((dot, index) => {
      dot.addEventListener('click', () => showHero(index));
    });

    showHero(0);
    startHeroSlider();
  }

  function showHero(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[heroIndex];
    const area = document.getElementById('hero-slide-area');
    if (!area) return;

    const imageClass = prefersReducedMotion ? 'animate-zoom-in' : 'hero-image-animation';

    area.innerHTML = `
      <div class="grid min-h-[520px] items-center gap-4 px-5 py-8 md:min-h-[360px] md:grid-cols-2 md:px-10 lg:px-14">
        <div class="text-white">
          <p class="hero-title-animation text-sm font-semibold uppercase tracking-wide text-blue-200">${slide.offer}</p>
          <h2 class="hero-title-animation mt-3 text-3xl font-bold leading-tight md:text-4xl">${slide.title}</h2>
          <p class="hero-description-animation mt-3 max-w-xl text-sm leading-6 text-slate-200">${slide.text}</p>
          <div class="hero-price-animation mt-4">
            <p class="text-sm text-blue-100">Starting from</p>
            <p class="text-3xl font-bold">${formatPrice(slide.price)}</p>
          </div>
          <div class="hero-buttons-animation mt-5 flex flex-col gap-3 min-[380px]:flex-row">
            <a href="products.html" class="group inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white ${buttonClasses} hover:bg-blue-700">
              ${slide.primary}<span class="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a href="products.html" class="inline-flex items-center justify-center rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white ${buttonClasses} hover:bg-white/10">${slide.secondary}</a>
          </div>
        </div>
        <div class="flex justify-center">
          <img src="${slide.image}" alt="Featured mobile phone" class="image-fade mx-auto max-h-72 w-full max-w-md object-contain opacity-0 drop-shadow-2xl md:max-h-80 ${imageClass}">
        </div>
      </div>
    `;

    document.querySelectorAll('.hero-dot').forEach((dot, dotIndex) => {
      dot.classList.toggle('bg-white', dotIndex === heroIndex);
      dot.classList.toggle('bg-white/50', dotIndex !== heroIndex);
      dot.classList.toggle('w-7', dotIndex === heroIndex);
    });

    initializeImageAnimations(area);
  }

  function changeHero(direction) {
    showHero(heroIndex + direction);
    startHeroSlider();
  }

  function startHeroSlider() {
    clearInterval(heroTimer);
    if (prefersReducedMotion) return;
    heroTimer = setInterval(() => showHero(heroIndex + 1), 5000);
  }

  function renderBenefits() {
    const container = document.getElementById('quick-services');
    if (!container) return;
    container.innerHTML = `
      <h2 id="quick-services-title" class="sr-only">MobiKart service highlights</h2>
      <div class="max-w-7xl mx-auto grid grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-6 xl:px-8">
        ${benefits.map((item, index) => `
          <div ${revealAttributes('up', index)} class="${cardClasses} flex gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"><i class="fa-solid ${item.icon}"></i></span>
            <span>
              <span class="block text-sm font-bold text-slate-900">${item.title}</span>
              <span class="block text-xs text-slate-500">${item.text}</span>
            </span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderCategories() {
    const container = document.getElementById('shop-categories');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('shop-categories-title', 'Shop by Category', 'Choose the mobile products you want to explore.')}
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          ${categoriesList.map((item, index) => `
            <a href="products.html" ${revealAttributes('up', index)} class="${cardClasses} active:scale-[0.98] rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm">
              <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"><i class="fa-solid ${item.icon}"></i></span>
              <span class="mt-3 block text-sm font-semibold text-slate-800">${item.name}</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderBudgets() {
    const container = document.getElementById('shop-budget');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('shop-budget-title', 'Shop by Budget', 'Quickly find mobiles in your price range.', 'left')}
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${budgetList.map((item, index) => `
            <a href="products.html" ${revealAttributes('right', index)} class="${cardClasses} active:scale-[0.98] flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm">
              <span>
                <span class="block font-bold text-slate-900">${item.range}</span>
                <span class="mt-1 block text-sm text-slate-500">${item.text}</span>
              </span>
              <i class="fa-solid fa-arrow-right text-blue-600 transition-transform duration-300 group-hover:translate-x-1"></i>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderBrands() {
    const container = document.getElementById('popular-brands');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('popular-brands-title', 'Popular Brands', 'Shop mobile phones from trusted brands.')}
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          ${brandList.map((brand, index) => `
            <a href="products.html" ${revealAttributes('zoom', index)} class="${cardClasses} active:scale-[0.98] rounded-lg border border-slate-200 bg-white p-4 text-center shadow-sm">
              <img src="assets/images/brands/${slug(brand)}.svg" alt="${brand} logo" class="image-fade mx-auto h-8 w-auto max-w-full object-contain opacity-0 transition-opacity duration-500">
              <span class="mt-3 block text-sm font-semibold text-slate-800">${brand}</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderProducts() {
    const container = document.getElementById('featured-mobiles');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('featured-mobiles-title', 'Featured Mobile Phones', 'Popular mobiles selected for the MobiKart homepage.')}
        <div class="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          ${featuredMobiles.map(productCard).join('')}
        </div>
      </div>
    `;
    initializeScrollReveal(container);
    initializeImageAnimations(container);
  }

  function productCard(product, index) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const wished = localStorage.getItem(`mobikartWishlistItem${product.id}`) === 'yes';

    return `
      <article ${revealAttributes('up', index)} class="${cardClasses} rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <div class="relative overflow-hidden rounded-lg bg-slate-50 p-4">
          <img src="${product.image}" alt="${product.name}" class="image-fade mx-auto h-44 w-full object-contain opacity-0 transition-transform duration-500 ease-out group-hover:scale-110">
          <button type="button" data-wishlist-id="${product.id}" class="${wished ? 'is-wishlisted ' : ''}absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-200 hover:scale-110" aria-label="Add ${product.name} to wishlist">
            <i class="${wished ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart text-slate-500'} transition-transform duration-200"></i>
          </button>
        </div>
        <div class="pt-3">
          <p class="text-xs font-semibold uppercase text-blue-600">${product.brand}</p>
          <h3 class="mt-1 min-h-10 text-sm font-bold leading-5 text-slate-900">${product.name}</h3>
          <p class="mt-2 text-xs font-semibold text-amber-500">${product.rating} <i class="fa-solid fa-star"></i></p>
          <div class="mt-2 flex flex-wrap items-baseline gap-2">
            <span class="font-bold text-slate-900">${formatPrice(product.price)}</span>
            <span class="text-xs text-slate-400 line-through">${formatPrice(product.originalPrice)}</span>
            <span class="text-xs font-semibold text-green-600">${discount}% Off</span>
          </div>
          <button type="button" data-cart-name="${product.name}" class="mt-3 w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white ${buttonClasses} hover:bg-blue-700">
            <i class="fa-solid fa-cart-plus mr-1"></i>Add to Cart
          </button>
        </div>
      </article>
    `;
  }

  function renderPromo() {
    const container = document.getElementById('promo-offer');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        <div class="promo-shine grid items-center gap-6 rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-lg md:grid-cols-2 md:p-8">
          <div ${revealAttributes('left', 0)}>
            <h2 id="promo-offer-title" class="text-2xl font-bold">Exchange Your Old Phone</h2>
            <p class="mt-2 text-sm leading-6 text-blue-50">Get an extra exchange discount when purchasing a new smartphone.</p>
            <a href="products.html" class="group mt-5 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-700 ${buttonClasses} hover:bg-blue-50">
              Explore Exchange Offers<span class="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
          <img src="assets/images/banners/exchange-offer-modern.svg" alt="Phone exchange offer" ${revealAttributes('right', 0)} class="image-fade mx-auto max-h-52 w-full max-w-sm object-contain opacity-0 transition-all duration-700">
        </div>
      </div>
    `;
  }

  function renderAccessories() {
    const container = document.getElementById('mobile-accessories');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('mobile-accessories-title', 'Mobile Accessories', 'Simple everyday accessories for your phone.')}
        <div class="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          ${accessories.map((item, index) => `
            <article ${revealAttributes('up', index)} class="${cardClasses} rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
              <div class="overflow-hidden rounded-lg bg-slate-50 p-4">
                <img src="${item.image}" alt="${item.name}" class="image-fade mx-auto h-32 w-full object-contain opacity-0 transition-transform duration-500 ease-out group-hover:scale-110">
              </div>
              <h3 class="mt-3 min-h-10 text-sm font-bold text-slate-900">${item.name}</h3>
              <p class="mt-1 font-bold text-blue-600">${formatPrice(item.price)}</p>
              <button type="button" data-cart-name="${item.name}" class="mt-3 w-full rounded-lg border border-blue-600 px-3 py-2 text-sm font-semibold text-blue-600 ${buttonClasses} hover:bg-blue-50">Add to Cart</button>
            </article>
          `).join('')}
        </div>
      </div>
    `;
    initializeScrollReveal(container);
    initializeImageAnimations(container);
  }

  function renderWhyChoose() {
    const container = document.getElementById('why-choose');
    if (!container) return;
    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 lg:px-6 xl:px-8">
        ${sectionTitle('why-choose-title', 'Why Choose MobiKart', 'A simple shopping experience for mobile products.')}
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${whyChoose.map((item, index) => `
            <article ${revealAttributes('zoom', index)} class="${cardClasses} rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"><i class="fa-solid ${item.icon}"></i></span>
              <h3 class="mt-4 font-bold text-slate-900">${item.title}</h3>
              <p class="mt-2 text-sm leading-6 text-slate-500">${item.text}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
    initializeScrollReveal(container);
  }

  const revealItems = new Set();
  let revealFramePending = false;

  function runRevealCheck() {
    revealFramePending = false;
    const triggerPoint = window.innerHeight * 0.88;

    revealItems.forEach((element) => {
      if (!element.isConnected || element.classList.contains('is-visible')) {
        revealItems.delete(element);
        return;
      }

      const rect = element.getBoundingClientRect();
      if (rect.top <= triggerPoint && rect.bottom >= 0) {
        element.classList.add('is-visible');
        revealItems.delete(element);
      }
    });
  }

  function requestRevealCheck() {
    if (revealFramePending) return;
    revealFramePending = true;
    window.requestAnimationFrame(runRevealCheck);
  }

  function initializeScrollReveal(root = document) {
    document.documentElement.classList.add('mk-animations-ready');

    const elements = root.querySelectorAll('[data-reveal]:not([data-reveal-ready])');
    elements.forEach((element) => {
      element.setAttribute('data-reveal-ready', 'true');
      revealItems.add(element);
    });

    requestRevealCheck();
  }

  window.addEventListener('scroll', requestRevealCheck, { passive: true });
  window.addEventListener('resize', requestRevealCheck, { passive: true });
  window.addEventListener('load', requestRevealCheck, { once: true });

  function initializeImageAnimations(scope = document) {
    scope.querySelectorAll('.image-fade').forEach((image) => {
      const showImage = () => image.classList.add('image-loaded', 'opacity-100');

      if (image.complete) {
        showImage();
      } else {
        image.addEventListener('load', showImage, { once: true });
        image.addEventListener('error', showImage, { once: true });
      }
    });
  }

  function bindButtons() {
    document.addEventListener('click', (event) => {
      const cartButton = event.target.closest('[data-cart-name]');
      if (cartButton) addToCart(cartButton, cartButton.dataset.cartName);

      const wishlistButton = event.target.closest('[data-wishlist-id]');
      if (wishlistButton) {
        const id = wishlistButton.dataset.wishlistId;
        const product = featuredMobiles.find((item) => String(item.id) === id);
        if (product) toggleWishlist(wishlistButton, id, product.name);
      }
    });
  }

  function init() {
    renderHero();
    renderBenefits();
    renderCategories();
    renderBudgets();
    renderBrands();
    renderProducts();
    renderPromo();
    renderAccessories();
    renderWhyChoose();
    updateHeaderCounts();
    initializeScrollReveal();
    initializeImageAnimations();
    bindButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    init,
    formatPrice,
    addToCart,
    updateHeaderCounts,
    initializeScrollReveal
  };
})();

/* ============================================
   MobiKart — Common JavaScript Utilities
   Cart, Wishlist, Compare, Toast, Search,
   Navigation, and all shared functionality.
   ============================================ */

const MobiKart = (() => {
  'use strict';

  // ---- LocalStorage Keys ----
  const KEYS = {
    cart: 'mobileStoreCart',
    wishlist: 'mobileStoreWishlist',
    compare: 'mobileStoreCompare',
    recentlyViewed: 'mobileStoreRecentlyViewed',
    orders: 'mobileStoreOrders',
    addresses: 'mobileStoreAddresses',
    searchHistory: 'mobileStoreSearchHistory',
    user: 'mobileStoreUser',
  };

  // ---- Storage Helpers ----
  const storage = {
    get(key) {
      try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('LocalStorage full or unavailable:', e);
      }
    },
    remove(key) {
      localStorage.removeItem(key);
    },
  };

  // ---- Price Formatting ----
  function formatPrice(amount) {
    return priceFormatter.format(amount);
  }

  // ---- Get Product by ID ----
  function getProductById(id) {
    return products.find((p) => p.id === Number(id)) || null;
  }

  // ---- Star Rating HTML ----
  function getStarRatingHTML(rating, size = 'text-xs') {
    let html = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.3;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < fullStars; i++) {
      html += `<i class="fa-solid fa-star star-filled ${size}"></i>`;
    }
    if (hasHalf) {
      html += `<i class="fa-solid fa-star-half-stroke star-filled ${size}"></i>`;
    }
    for (let i = 0; i < emptyStars; i++) {
      html += `<i class="fa-regular fa-star star-empty ${size}"></i>`;
    }
    return html;
  }

  // ---- Cart Management ----
  const cart = {
    getItems() {
      return storage.get(KEYS.cart) || [];
    },
    addItem(productId, options = {}) {
      const items = this.getItems();
      const product = getProductById(productId);
      if (!product) return false;

      const color = options.color || (product.colors[0] ? product.colors[0].name : '');
      const storageOption = options.storage || (product.storage[0] !== '-' ? product.storage[0] : '');
      const ramOption = options.ram || (product.ram[0] !== '-' ? product.ram[0] : '');

      const existingIndex = items.findIndex(
        (item) =>
          item.productId === productId &&
          item.color === color &&
          item.storage === storageOption &&
          item.ram === ramOption
      );

      if (existingIndex > -1) {
        if (items[existingIndex].quantity < product.stock) {
          items[existingIndex].quantity += 1;
        } else {
          ui.toast('Maximum stock limit reached', 'warning');
          return false;
        }
      } else {
        items.push({
          productId,
          color,
          storage: storageOption,
          ram: ramOption,
          quantity: 1,
          addedAt: new Date().toISOString(),
        });
      }

      storage.set(KEYS.cart, items);
      ui.updateHeaderCounters();
      ui.toast(`${product.name} added to cart`, 'success');
      return true;
    },
    removeItem(productId, color, storageOption, ramOption) {
      let items = this.getItems();
      items = items.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.color === color &&
            item.storage === storageOption &&
            item.ram === ramOption
          )
      );
      storage.set(KEYS.cart, items);
      ui.updateHeaderCounters();
    },
    updateQuantity(productId, color, storageOption, ramOption, newQty) {
      const items = this.getItems();
      const product = getProductById(productId);
      const item = items.find(
        (i) =>
          i.productId === productId &&
          i.color === color &&
          i.storage === storageOption &&
          i.ram === ramOption
      );
      if (item && product) {
        if (newQty < 1) newQty = 1;
        if (newQty > product.stock) newQty = product.stock;
        item.quantity = newQty;
        storage.set(KEYS.cart, items);
        ui.updateHeaderCounters();
      }
    },
    getCount() {
      return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
    },
    getSubtotal() {
      return this.getItems().reduce((sum, item) => {
        const product = getProductById(item.productId);
        return product ? sum + product.price * item.quantity : sum;
      }, 0);
    },
    clear() {
      storage.set(KEYS.cart, []);
      ui.updateHeaderCounters();
    },
  };

  // ---- Wishlist Management ----
  const wishlist = {
    getItems() {
      return storage.get(KEYS.wishlist) || [];
    },
    addItem(productId) {
      const items = this.getItems();
      if (items.includes(productId)) {
        ui.toast('Already in wishlist', 'info');
        return false;
      }
      const product = getProductById(productId);
      if (!product) return false;
      items.push(productId);
      storage.set(KEYS.wishlist, items);
      ui.updateHeaderCounters();
      ui.toast(`${product.name} added to wishlist`, 'success');
      return true;
    },
    removeItem(productId) {
      let items = this.getItems();
      items = items.filter((id) => id !== productId);
      storage.set(KEYS.wishlist, items);
      ui.updateHeaderCounters();
    },
    hasItem(productId) {
      return this.getItems().includes(productId);
    },
    getCount() {
      return this.getItems().length;
    },
    toggle(productId) {
      if (this.hasItem(productId)) {
        this.removeItem(productId);
        const product = getProductById(productId);
        if (product) ui.toast(`${product.name} removed from wishlist`, 'info');
        return false;
      }
      return this.addItem(productId);
    },
  };

  // ---- Compare Management ----
  const compare = {
    MAX_ITEMS: 4,
    getItems() {
      return storage.get(KEYS.compare) || [];
    },
    addItem(productId) {
      const items = this.getItems();
      if (items.includes(productId)) {
        ui.toast('Already in comparison', 'info');
        return false;
      }
      if (items.length >= this.MAX_ITEMS) {
        ui.toast('Maximum 4 products can be compared', 'warning');
        return false;
      }
      const product = getProductById(productId);
      if (!product) return false;
      items.push(productId);
      storage.set(KEYS.compare, items);
      ui.updateHeaderCounters();
      ui.toast(`${product.name} added to comparison`, 'success');
      return true;
    },
    removeItem(productId) {
      let items = this.getItems();
      items = items.filter((id) => id !== productId);
      storage.set(KEYS.compare, items);
      ui.updateHeaderCounters();
    },
    hasItem(productId) {
      return this.getItems().includes(productId);
    },
    getCount() {
      return this.getItems().length;
    },
    toggle(productId) {
      if (this.hasItem(productId)) {
        this.removeItem(productId);
        return false;
      }
      return this.addItem(productId);
    },
  };

  // ---- Recently Viewed ----
  const recentlyViewed = {
    MAX_ITEMS: 12,
    getItems() {
      return storage.get(KEYS.recentlyViewed) || [];
    },
    add(productId) {
      let items = this.getItems();
      items = items.filter((id) => id !== productId);
      items.unshift(productId);
      if (items.length > this.MAX_ITEMS) items = items.slice(0, this.MAX_ITEMS);
      storage.set(KEYS.recentlyViewed, items);
    },
  };

  // ---- Search ----
  const search = {
    MAX_HISTORY: 8,
    query(term) {
      if (!term || term.trim().length < 2) return { products: [], brands: [], categories: [] };
      const q = term.toLowerCase().trim();
      const matchedProducts = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q))
      ).slice(0, 6);
      const matchedBrands = brands.filter((b) => b.name.toLowerCase().includes(q)).slice(0, 4);
      const matchedCategories = categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 4);
      return { products: matchedProducts, brands: matchedBrands, categories: matchedCategories };
    },
    getHistory() {
      return storage.get(KEYS.searchHistory) || [];
    },
    addToHistory(term) {
      if (!term || term.trim().length < 2) return;
      let history = this.getHistory();
      history = history.filter((t) => t.toLowerCase() !== term.toLowerCase().trim());
      history.unshift(term.trim());
      if (history.length > this.MAX_HISTORY) history = history.slice(0, this.MAX_HISTORY);
      storage.set(KEYS.searchHistory, history);
    },
    clearHistory() {
      storage.set(KEYS.searchHistory, []);
    },
  };

  // ---- UI Utilities ----
  const ui = {
    // Toast Notifications
    toast(message, type = 'info', duration = 3000) {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const icons = {
        success: 'fa-circle-check text-green-500',
        error: 'fa-circle-xmark text-red-500',
        warning: 'fa-triangle-exclamation text-amber-500',
        info: 'fa-circle-info text-blue-500',
      };

      const toast = document.createElement('div');
      toast.className = 'flex items-center gap-3 bg-white border border-slate-200 shadow-lg rounded-xl px-4 py-3 min-w-[260px] max-w-[calc(100vw-2rem)] sm:min-w-[280px] sm:max-w-[380px] opacity-0 translate-y-5 md:translate-y-0 md:translate-x-8 transition-all duration-300 ease-out';
      toast.setAttribute('role', 'alert');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = `
        <i class="fa-solid ${icons[type] || icons.info} text-lg shrink-0"></i>
        <p class="text-sm text-slate-700 flex-1">${message}</p>
        <button class="text-slate-400 hover:text-slate-600 shrink-0" aria-label="Close notification" onclick="this.closest('[role=alert]').remove()">
          <i class="fa-solid fa-xmark text-xs"></i>
        </button>
      `;
      container.appendChild(toast);
      requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-5', 'md:translate-x-8');
        toast.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
      });

      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0', 'translate-x-0');
        toast.classList.add('opacity-0', 'translate-y-5', 'md:translate-x-8');
        setTimeout(() => toast.remove(), 300);
      }, duration);
    },

    // Update all header counter badges
    updateHeaderCounters() {
      const cartCount = cart.getCount();
      const wishlistCount = wishlist.getCount();
      const compareCount = compare.getCount();
      const subtotal = cart.getSubtotal();

      // Desktop counters
      this._setBadge('cart-count', cartCount);
      this._setBadge('wishlist-count', wishlistCount);
      this._setBadge('compare-count', compareCount);

      // Mobile counters
      this._setBadge('mobile-cart-count', cartCount);

      // Subtotal
      const subtotalEl = document.getElementById('cart-subtotal');
      if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    },

    _setBadge(id, count) {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = count;
      if (count > 0) {
        el.classList.remove('hidden');
        el.classList.add('badge-pulse');
        setTimeout(() => el.classList.remove('badge-pulse'), 400);
      } else {
        el.classList.add('hidden');
      }
    },

    // Mobile Navigation Drawer
    initMobileNav() {
      const menuBtn = document.getElementById('mobile-menu-btn');
      const closeBtn = document.getElementById('mobile-nav-close');
      const drawer = document.getElementById('mobile-nav-drawer');
      const backdrop = document.getElementById('mobile-nav-backdrop');

      if (!menuBtn || !drawer || !backdrop) return;
      const openDrawer = () => {
        backdrop.classList.add('drawer-backdrop-visible');
        drawer.classList.add('drawer-open');
        document.body.classList.add('nav-open');
        menuBtn.setAttribute('aria-expanded', 'true');
        closeBtn?.focus();
      };

      const closeDrawer = () => {
        drawer.classList.remove('drawer-open');
        backdrop.classList.remove('drawer-backdrop-visible');
        document.body.classList.remove('nav-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      };

      menuBtn.addEventListener('click', openDrawer);
      closeBtn?.addEventListener('click', closeDrawer);
      backdrop.addEventListener('click', closeDrawer);

      // Escape key closes drawer
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('drawer-open')) {
          closeDrawer();
        }
      });

      // Accordion toggles inside drawer
      const accordionBtns = drawer.querySelectorAll('[data-accordion-toggle]');
      accordionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.accordionToggle);
          const isOpen = target && !target.classList.contains('hidden');
          // Close all first
          drawer.querySelectorAll('[data-accordion-content]').forEach((c) => c.classList.add('hidden'));
          drawer.querySelectorAll('[data-accordion-toggle]').forEach((b) => {
            b.querySelector('.accordion-arrow')?.classList.remove('accordion-open');
            b.setAttribute('aria-expanded', 'false');
          });
          // Open clicked one if it was closed
          if (!isOpen && target) {
            target.classList.remove('hidden');
            btn.querySelector('.accordion-arrow')?.classList.add('accordion-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    },

    // Mobile Search Overlay
    initMobileSearch() {
      const searchBtn = document.getElementById('mobile-search-btn');
      const overlay = document.getElementById('mobile-search-overlay');
      const closeBtn = document.getElementById('mobile-search-close');
      const input = document.getElementById('mobile-search-input');

      if (!searchBtn || !overlay) return;

      searchBtn.addEventListener('click', () => {
        overlay.classList.add('search-overlay-open');
        document.body.classList.add('nav-open');
        setTimeout(() => input?.focus(), 100);
      });

      const closeOverlay = () => {
        overlay.classList.remove('search-overlay-open');
        document.body.classList.remove('nav-open');
      };

      closeBtn?.addEventListener('click', closeOverlay);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('search-overlay-open')) {
          closeOverlay();
        }
      });

      // Search input handling
      if (input) {
        let debounceTimer;
        input.addEventListener('input', () => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            this._renderMobileSearchResults(input.value);
          }, 250);
        });

        // Form submit
        const form = input.closest('form');
        if (form) {
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const term = input.value.trim();
            if (term.length >= 2) {
              search.addToHistory(term);
              window.location.href = `search-results.html?q=${encodeURIComponent(term)}`;
            }
          });
        }
      }
    },

    _renderMobileSearchResults(term) {
      const resultsContainer = document.getElementById('mobile-search-results');
      if (!resultsContainer) return;

      if (!term || term.trim().length < 2) {
        // Show recent + trending searches
        const history = search.getHistory();
        let html = '';
        if (history.length > 0) {
          html += `<div class="px-4 py-2">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-xs font-semibold text-slate-500 uppercase">Recent Searches</h3>
              <button onclick="MobiKart.search.clearHistory(); MobiKart.ui._renderMobileSearchResults('');" class="text-xs text-blue-600 hover:text-blue-700">Clear</button>
            </div>
            ${history.map((t) => `<a href="search-results.html?q=${encodeURIComponent(t)}" class="flex items-center gap-2 py-2 text-sm text-slate-700 hover:text-blue-600"><i class="fa-solid fa-clock-rotate-left text-slate-400 text-xs"></i>${t}</a>`).join('')}
          </div>`;
        }
        html += `<div class="px-4 py-2 border-t border-slate-100">
          <h3 class="text-xs font-semibold text-slate-500 uppercase mb-2">Trending</h3>
          <div class="flex flex-wrap gap-2">
            ${trendingSearches.slice(0, 6).map((t) => `<a href="search-results.html?q=${encodeURIComponent(t)}" class="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 rounded-full px-3 py-1.5 transition-colors">${t}</a>`).join('')}
          </div>
        </div>`;
        resultsContainer.innerHTML = html;
        return;
      }

      const results = search.query(term);
      let html = '';

      if (results.products.length === 0 && results.brands.length === 0 && results.categories.length === 0) {
        html = `<div class="px-4 py-8 text-center">
          <i class="fa-solid fa-magnifying-glass text-slate-300 text-3xl mb-3"></i>
          <p class="text-sm text-slate-500">No results found for "${term}"</p>
          <p class="text-xs text-slate-400 mt-1">Try a different search term</p>
        </div>`;
      } else {
        if (results.categories.length > 0) {
          html += `<div class="px-4 py-2">
            <h3 class="text-xs font-semibold text-slate-500 uppercase mb-1">Categories</h3>
            ${results.categories.map((c) => `<a href="products.html?category=${c.slug}" class="flex items-center gap-2 py-2 text-sm text-slate-700 hover:text-blue-600"><i class="fa-solid ${c.icon} text-slate-400 text-xs"></i>${c.name}</a>`).join('')}
          </div>`;
        }
        if (results.brands.length > 0) {
          html += `<div class="px-4 py-2 border-t border-slate-100">
            <h3 class="text-xs font-semibold text-slate-500 uppercase mb-1">Brands</h3>
            ${results.brands.map((b) => `<a href="products.html?brand=${b.slug}" class="flex items-center gap-2 py-2 text-sm text-slate-700 hover:text-blue-600"><i class="fa-solid fa-tag text-slate-400 text-xs"></i>${b.name}</a>`).join('')}
          </div>`;
        }
        if (results.products.length > 0) {
          html += `<div class="px-4 py-2 border-t border-slate-100">
            <h3 class="text-xs font-semibold text-slate-500 uppercase mb-1">Products</h3>
            ${results.products.map((p) => `<a href="product-details.html?id=${p.id}" class="flex items-center gap-3 py-2 hover:bg-slate-50 rounded-lg">
              <div class="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0"><i class="fa-solid fa-mobile-screen text-slate-400"></i></div>
              <div class="min-w-0">
                <p class="text-sm text-slate-700 truncate">${p.name}</p>
                <p class="text-xs font-semibold text-blue-600">${formatPrice(p.price)}</p>
              </div>
            </a>`).join('')}
          </div>`;
        }
      }

      resultsContainer.innerHTML = html;
    },

    // Desktop Search
    initDesktopSearch() {
      const input = document.getElementById('desktop-search-input');
      const dropdown = document.getElementById('search-dropdown');
      if (!input || !dropdown) return;

      let debounceTimer;
      input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          this._renderDesktopSearchResults(input.value, dropdown);
        }, 250);
      });

      input.addEventListener('focus', () => {
        this._renderDesktopSearchResults(input.value, dropdown);
        dropdown.classList.remove('hidden');
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', (e) => {
        if (!input.closest('.search-wrapper')?.contains(e.target)) {
          dropdown.classList.add('hidden');
        }
      });

      // Form submit
      const form = input.closest('form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const term = input.value.trim();
          if (term.length >= 2) {
            search.addToHistory(term);
            window.location.href = `search-results.html?q=${encodeURIComponent(term)}`;
          }
        });
      }
    },

    _renderDesktopSearchResults(term, dropdown) {
      if (!dropdown) return;

      if (!term || term.trim().length < 2) {
        const history = search.getHistory();
        let html = '';
        if (history.length > 0) {
          html += `<div class="p-3">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-xs font-semibold text-slate-500 uppercase">Recent</h3>
              <button onclick="MobiKart.search.clearHistory(); document.getElementById('search-dropdown').classList.add('hidden');" class="text-xs text-blue-600 hover:text-blue-700">Clear</button>
            </div>
            ${history.map((t) => `<a href="search-results.html?q=${encodeURIComponent(t)}" class="flex items-center gap-2 py-1.5 text-sm text-slate-600 hover:text-blue-600"><i class="fa-solid fa-clock-rotate-left text-slate-400 text-xs"></i>${t}</a>`).join('')}
          </div>`;
        }
        html += `<div class="p-3 border-t border-slate-100">
          <h3 class="text-xs font-semibold text-slate-500 uppercase mb-2">Trending</h3>
          <div class="flex flex-wrap gap-1.5">
            ${trendingSearches.slice(0, 8).map((t) => `<a href="search-results.html?q=${encodeURIComponent(t)}" class="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 rounded-full px-2.5 py-1 transition-colors">${t}</a>`).join('')}
          </div>
        </div>`;
        dropdown.innerHTML = html;
        dropdown.classList.remove('hidden');
        return;
      }

      const results = search.query(term);
      if (results.products.length === 0 && results.brands.length === 0 && results.categories.length === 0) {
        dropdown.innerHTML = `<div class="p-6 text-center">
          <p class="text-sm text-slate-500">No results for "${term}"</p>
        </div>`;
        dropdown.classList.remove('hidden');
        return;
      }

      let html = '';
      if (results.categories.length > 0 || results.brands.length > 0) {
        html += `<div class="p-3 flex flex-wrap gap-1.5">
          ${results.categories.map((c) => `<a href="products.html?category=${c.slug}" class="text-xs bg-blue-50 text-blue-600 rounded-full px-2.5 py-1 hover:bg-blue-100 transition-colors">${c.name}</a>`).join('')}
          ${results.brands.map((b) => `<a href="products.html?brand=${b.slug}" class="text-xs bg-slate-100 text-slate-600 rounded-full px-2.5 py-1 hover:bg-slate-200 transition-colors">${b.name}</a>`).join('')}
        </div>`;
      }
      if (results.products.length > 0) {
        html += `<div class="border-t border-slate-100">
          ${results.products.map((p) => `<a href="product-details.html?id=${p.id}" class="flex items-center gap-3 px-3 py-2 hover:bg-slate-50 transition-colors">
            <div class="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0"><i class="fa-solid fa-mobile-screen text-slate-400"></i></div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-slate-700 truncate">${p.name}</p>
              <div class="flex items-center gap-2">
                <span class="text-sm font-semibold text-blue-600">${formatPrice(p.price)}</span>
                ${p.discount > 0 ? `<span class="text-xs text-green-600 font-medium">${p.discount}% off</span>` : ''}
              </div>
            </div>
          </a>`).join('')}
        </div>`;
      }
      dropdown.innerHTML = html;
      dropdown.classList.remove('hidden');
    },

    // Announcement Bar
    initAnnouncementBar() {
      const bar = document.getElementById('announcement-bar');
      const textEl = document.getElementById('announcement-text');
      const closeBtn = document.getElementById('announcement-close');
      if (!bar || !textEl) return;

      let currentIndex = 0;
      let interval;

      const showNext = () => {
        currentIndex = (currentIndex + 1) % announcements.length;
        textEl.classList.remove('announcement-slide');
        // Force reflow
        void textEl.offsetWidth;
        textEl.innerHTML = `${announcements[currentIndex].icon} ${announcements[currentIndex].text}`;
        textEl.classList.add('announcement-slide');
      };

      // Initial display
      textEl.innerHTML = `${announcements[0].icon} ${announcements[0].text}`;

      // Auto rotate
      const startRotation = () => {
        interval = setInterval(showNext, 4000);
      };
      startRotation();

      // Pause on hover
      bar.addEventListener('mouseenter', () => clearInterval(interval));
      bar.addEventListener('mouseleave', startRotation);

      // Close button
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          bar.style.maxHeight = bar.scrollHeight + 'px';
          requestAnimationFrame(() => {
            bar.style.maxHeight = '0';
            bar.style.overflow = 'hidden';
            bar.style.transition = 'max-height 0.3s ease';
          });
          clearInterval(interval);
          setTimeout(() => bar.remove(), 300);
        });
      }
    },

    // Back to Top Button
    initBackToTop() {
      const btn = document.getElementById('back-to-top');
      if (!btn) return;

      const toggleVisibility = () => {
        if (window.scrollY > 400) {
          btn.classList.add('back-to-top-visible');
        } else {
          btn.classList.remove('back-to-top-visible');
        }
      };

      window.addEventListener('scroll', toggleVisibility, { passive: true });
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    },

    // Sticky Header Shadow
    initStickyHeader() {
      const header = document.querySelector('[data-main-header]');
      if (!header) return;

      const updateHeader = () => {
        const isScrolled = window.scrollY > 20;
        header.classList.toggle('header-scrolled', isScrolled);
        header.classList.toggle('shadow-md', isScrolled);
        header.classList.toggle('bg-white/95', isScrolled);
        header.classList.toggle('backdrop-blur-md', isScrolled);
      };

      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
    },

    // Footer Accordion (mobile)
    initFooterAccordion() {
      const toggles = document.querySelectorAll('[data-footer-toggle]');
      toggles.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.footerToggle);
          if (!target) return;

          const isOpen = !target.classList.contains('hidden');
          // On mobile, close others
          if (window.innerWidth < 768) {
            document.querySelectorAll('[data-footer-content]').forEach((c) => c.classList.add('hidden'));
            document.querySelectorAll('[data-footer-toggle]').forEach((b) => {
              b.querySelector('.accordion-arrow')?.classList.remove('accordion-open');
              b.setAttribute('aria-expanded', 'false');
            });
          }
          if (!isOpen) {
            target.classList.remove('hidden');
            btn.querySelector('.accordion-arrow')?.classList.add('accordion-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    },

    // Newsletter form (demo)
    initNewsletter() {
      const form = document.getElementById('newsletter-form');
      if (!form) return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          ui.toast('Thank you for subscribing! (Demo)', 'success');
          input.value = '';
        }
      });
    },
  };

  // ---- Product Card HTML Generator ----
  function renderProductCard(product, options = {}) {
    const inWishlist = wishlist.hasItem(product.id);
    const inCompare = compare.hasItem(product.id);
    const stockLabel =
      product.stock === 0
        ? '<span class="text-red-600 text-xs font-medium">Out of Stock</span>'
        : product.stock <= 5
        ? `<span class="text-amber-600 text-xs font-medium">Only ${product.stock} left</span>`
        : '<span class="text-green-600 text-xs font-medium">In Stock</span>';

    return `
    <div class="product-card bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden group relative" data-product-id="${product.id}">
      ${product.badge ? `<span class="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">${product.badge}</span>` : ''}
      
      <button onclick="MobiKart.wishlist.toggle(${product.id}); this.querySelector('i').className = MobiKart.wishlist.hasItem(${product.id}) ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart text-slate-400';"
        class="absolute top-2 right-2 z-10 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:shadow-md transition-shadow"
        aria-label="${inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
        <i class="${inWishlist ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart text-slate-400'}"></i>
      </button>

      <a href="product-details.html?id=${product.id}" class="block">
        <div class="aspect-square bg-slate-50 flex items-center justify-center p-4 overflow-hidden">
          <div class="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
            <i class="fa-solid fa-mobile-screen text-slate-300 text-4xl group-hover:scale-110 transition-transform duration-300"></i>
          </div>
        </div>
      </a>

      <div class="p-3">
        <p class="text-[11px] text-blue-600 font-medium uppercase tracking-wide mb-0.5">${product.brand}</p>
        <a href="product-details.html?id=${product.id}" class="block">
          <h3 class="text-sm font-medium text-slate-800 line-clamp-2 leading-tight mb-1.5 hover:text-blue-600 transition-colors">${product.name}</h3>
        </a>
        
        <div class="flex items-center gap-1.5 mb-1.5">
          <div class="flex items-center gap-0.5">${getStarRatingHTML(product.rating)}</div>
          <span class="text-[11px] text-slate-500">(${product.reviewCount.toLocaleString('en-IN')})</span>
        </div>

        <div class="flex items-baseline gap-2 mb-1">
          <span class="text-base font-bold text-slate-900">${formatPrice(product.price)}</span>
          ${product.discount > 0 ? `<span class="text-xs price-original">${formatPrice(product.originalPrice)}</span><span class="text-xs font-semibold text-green-600">${product.discount}% off</span>` : ''}
        </div>

        ${product.freeDelivery ? '<p class="text-[11px] text-slate-500 mb-1.5">🚚 Free Delivery</p>' : `<p class="text-[11px] text-slate-500 mb-1.5">📦 Delivery in ${product.deliveryDays} days</p>`}
        
        <div class="mb-2">${stockLabel}</div>

        <button onclick="event.preventDefault(); MobiKart.cart.addItem(${product.id})"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          ${product.stock === 0 ? 'disabled' : ''}>
          ${product.stock === 0 ? 'Out of Stock' : '<i class="fa-solid fa-cart-plus mr-1"></i> Add to Cart'}
        </button>
      </div>
    </div>`;
  }

  // ---- Initialize Everything ----
  function init() {
    ui.updateHeaderCounters();
    ui.initMobileNav();
    ui.initMobileSearch();
    ui.initDesktopSearch();
    ui.initAnnouncementBar();
    ui.initBackToTop();
    ui.initStickyHeader();
    ui.initFooterAccordion();
    ui.initNewsletter();
  }

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ---- Public API ----
  return {
    cart,
    wishlist,
    compare,
    recentlyViewed,
    search,
    ui,
    formatPrice,
    getProductById,
    getStarRatingHTML,
    renderProductCard,
    storage,
    KEYS,
    init,
  };
})();

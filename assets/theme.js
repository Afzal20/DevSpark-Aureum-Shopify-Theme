/**
 * DevsparkShop Theme — Core eCommerce modules
 *
 * Modules:
 *  1. CartAPI       — Shopify Cart AJAX wrapper
 *  2. CartDrawer    — Slide-out cart drawer controller
 *  3. QuickAdd      — Add-to-cart from product cards
 *  4. Wishlist      — localStorage-based wishlist
 *  5. CollectionFilters — Tag-based filtering & sorting
 *
 * Usage: loaded as a <script> in theme.liquid
 */

(function () {
  'use strict';

  var themeStrings = window.themeStrings || {};

  function i18n(key, replacements) {
    var value = themeStrings[key] || '';
    if (!value) return '';

    if (replacements) {
      Object.keys(replacements).forEach(function (token) {
        var pattern = new RegExp('\\{\\{\\s*' + token + '\\s*\\}\\}', 'g');
        value = value.replace(pattern, replacements[token]);
      });
    }

    return value;
  }

  /* =====================================================================
   * 1. CartAPI — Shopify AJAX Cart wrapper
   * ===================================================================== */
  var CartAPI = {
    /**
     * GET current cart state
     */
    get: function () {
      return fetch('/cart.js', { credentials: 'same-origin' })
        .then(function (r) { return r.json(); });
    },

    /**
     * Add item(s) to cart
     * @param {number} variantId
     * @param {number} quantity
     * @returns {Promise}
     */
    add: function (variantId, quantity) {
      return fetch('/cart/add.js', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: variantId, quantity: quantity || 1 })
      }).then(function (r) {
        if (!r.ok) return r.json().then(function (d) { throw d; });
        return r.json();
      });
    },

    /**
     * Update item quantity by line-item key
     * @param {string} key
     * @param {number} quantity
     */
    update: function (key, quantity) {
      return fetch('/cart/change.js', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: key, quantity: quantity })
      }).then(function (r) { return r.json(); });
    },

    /**
     * Remove item from cart
     * @param {string} key
     */
    remove: function (key) {
      return this.update(key, 0);
    }
  };

  /* Expose globally */
  window.CartAPI = CartAPI;


  /* =====================================================================
   * 2. CartDrawer — Slide-out drawer controller
   * ===================================================================== */
  var CartDrawer = {
    _el: null,
    _overlay: null,
    _panel: null,
    _body: null,
    _footer: null,
    _count: null,
    _subtotal: null,
    _headerCount: null,
    _liveRegion: null,
    _lastFocusedElement: null,

    init: function () {
      this._el       = document.getElementById('cart-drawer');
      this._overlay  = document.getElementById('cart-drawer-overlay');
      this._panel    = document.getElementById('cart-drawer-panel');
      this._body     = document.getElementById('cart-drawer-body');
      this._footer   = document.getElementById('cart-drawer-footer');
      this._count    = document.getElementById('cart-drawer-count');
      this._subtotal = document.getElementById('cart-drawer-subtotal');
      this._headerCount = document.querySelector('.header__cart-count');
      this._liveRegion = document.getElementById('cart-drawer-live-region');

      if (!this._el) return;

      var self = this;

      /* Close button */
      var closeBtn = document.getElementById('cart-drawer-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { self.close(); });

      /* Overlay click */
      if (this._overlay) this._overlay.addEventListener('click', function () { self.close(); });

      /* Escape key */
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && self.isOpen()) self.close();
      });

      /* A11Y: focus trap for drawer while open */
      this._el.addEventListener('keydown', function (e) {
        if (!self.isOpen() || e.key !== 'Tab') return;
        self._trapFocus(e);
      });

      /* Delegate body events (qty + remove) */
      if (this._body) {
        this._body.addEventListener('click', function (e) {
          var removeBtn = e.target.closest('[data-remove-item]');
          if (removeBtn) {
            e.preventDefault();
            self._handleRemove(removeBtn.dataset.key);
            return;
          }

          var qtyBtn = e.target.closest('.qty-control__btn');
          if (qtyBtn) {
            e.preventDefault();
            self._handleQtyBtn(qtyBtn);
          }
        });

        /* Qty input direct change */
        this._body.addEventListener('change', function (e) {
          if (e.target.matches('[data-qty-input]')) {
            var key = e.target.dataset.key;
            var qty = parseInt(e.target.value, 10);
            if (isNaN(qty) || qty < 0) qty = 0;
            self._updateItem(key, qty);
          }
        });
      }

      /* Intercept cart icon click to open drawer instead */
      var cartLink = document.getElementById('header-cart-btn');
      if (cartLink) {
        cartLink.addEventListener('click', function (e) {
          e.preventDefault();
          self.open();
        });
      }
    },

    isOpen: function () {
      return this._el && this._el.getAttribute('aria-hidden') === 'false';
    },

    open: function () {
      if (!this._el) return;
      this._lastFocusedElement = document.activeElement;
      this._el.setAttribute('aria-hidden', 'false');
      this._el.setAttribute('open', '');
      document.body.style.overflow = 'hidden';

      var appRoot = document.getElementById('main-content');
      if (appRoot && 'inert' in appRoot) appRoot.inert = true;

      /* Refresh drawer content */
      this.refresh();

      var firstFocusable = this._firstFocusable();
      if (firstFocusable) firstFocusable.focus();
      this._announce(i18n('cartOpened'));
    },

    close: function () {
      if (!this._el) return;
      this._el.setAttribute('aria-hidden', 'true');
      this._el.removeAttribute('open');
      document.body.style.overflow = '';

      var appRoot = document.getElementById('main-content');
      if (appRoot && 'inert' in appRoot) appRoot.inert = false;

      if (this._lastFocusedElement && typeof this._lastFocusedElement.focus === 'function') {
        this._lastFocusedElement.focus();
      }
      this._announce(i18n('cartClosed'));
    },

    /**
     * Refresh the drawer from /cart.js and re-render the section
     */
    refresh: function () {
      var self = this;
      if (this._body) this._body.setAttribute('aria-busy', 'true');

      /* Use section rendering API for fresh HTML */
      fetch('/?sections=cart-drawer', { credentials: 'same-origin' })
        .then(function (r) { return r.json(); })
        .then(function (sections) {
          var html = sections['cart-drawer'];
          if (!html) return;
          var doc = new DOMParser().parseFromString(html, 'text/html');

          /* Update body */
          var newBody = doc.getElementById('cart-drawer-body');
          if (newBody && self._body) self._body.innerHTML = newBody.innerHTML;

          /* Update count */
          var newCount = doc.getElementById('cart-drawer-count');
          if (newCount && self._count) self._count.textContent = newCount.textContent;

          /* Update subtotal */
          var newSubtotal = doc.getElementById('cart-drawer-subtotal');
          if (newSubtotal && self._subtotal) self._subtotal.textContent = newSubtotal.textContent;

          /* Update footer visibility */
          var newFooter = doc.getElementById('cart-drawer-footer');
          if (newFooter && self._footer) self._footer.hidden = newFooter.hidden;

          if (self._body) self._body.setAttribute('aria-busy', 'false');
        })
        .catch(function () {
          if (self._body) self._body.setAttribute('aria-busy', 'false');
          self._announce(i18n('cartUpdateFailed'));
        });

      /* Update header badge */
      CartAPI.get().then(function (cart) {
        self._updateHeaderBadge(cart.item_count);
        self._announce(i18n('cartUpdated', { count: cart.item_count }));
      });
    },

    _getFocusableElements: function () {
      if (!this._el) return [];
      return Array.prototype.slice.call(
        this._el.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return el.offsetParent !== null || el === document.activeElement;
      });
    },

    _firstFocusable: function () {
      var focusables = this._getFocusableElements();
      return focusables.length ? focusables[0] : null;
    },

    _trapFocus: function (e) {
      var focusables = this._getFocusableElements();
      if (!focusables.length) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },

    _announce: function (message) {
      if (!this._liveRegion) return;
      this._liveRegion.textContent = '';
      window.setTimeout(function () {
        var region = document.getElementById('cart-drawer-live-region');
        if (region) region.textContent = message;
      }, 10);
    },

    _updateHeaderBadge: function (count) {
      var badge = document.querySelector('.header__cart-count');
      var cartBtn = document.getElementById('header-cart-btn');

      if (count > 0) {
        if (badge) {
          badge.textContent = count;
        } else if (cartBtn) {
          var span = document.createElement('span');
          span.className = 'header__cart-count';
          span.setAttribute('aria-live', 'polite');
          span.textContent = count;
          cartBtn.appendChild(span);
        }
      } else if (badge) {
        badge.remove();
      }

      /* Update aria label */
      if (cartBtn) {
        var labelTemplate = i18n('cartItemsCount', { count: count });
        if (labelTemplate) {
          cartBtn.setAttribute('aria-label', labelTemplate);
        }
      }

      /* Update mobile cart link */
      var mobileCart = document.querySelector('.header__nav-mobile-footer .btn--primary');
      if (mobileCart) {
        var mobileLabel = i18n('cartItemsCount', { count: count });
        if (mobileLabel) mobileCart.textContent = mobileLabel;
      }
    },

    _handleRemove: function (key) {
      var item = this._body.querySelector('[data-key="' + key + '"]');
      if (item) item.classList.add('drawer-item--loading');

      var self = this;
      CartAPI.remove(key).then(function () { self.refresh(); });
    },

    _handleQtyBtn: function (btn) {
      var key = btn.dataset.key;
      var action = btn.dataset.action;
      var container = btn.closest('[data-qty-control]');
      var input = container ? container.querySelector('[data-qty-input]') : null;

      if (!input) return;

      var current = parseInt(input.value, 10) || 0;
      var next = action === 'plus' ? current + 1 : Math.max(0, current - 1);
      input.value = next;
      this._updateItem(key, next);
    },

    _updateItem: function (key, qty) {
      var item = this._body.querySelector('[data-key="' + key + '"]');
      if (item) item.classList.add('drawer-item--loading');

      var self = this;
      CartAPI.update(key, qty).then(function () { self.refresh(); });
    }
  };

  window.CartDrawer = CartDrawer;


  /* =====================================================================
   * 3. QuickAdd — Add-to-cart from product grid
   * ===================================================================== */
  var QuickAdd = {
    init: function () {
      if (!document.querySelector('[data-quick-add]')) return;

      document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-quick-add]');
        if (!btn) return;

        e.preventDefault();
        e.stopPropagation();

        var variantId = btn.dataset.variantId;
        if (!variantId) return;

        /* Set loading state */
        btn.classList.add('quick-add--loading');
        btn.disabled = true;
        var originalText = btn.textContent;
        btn.innerHTML = '<span class="quick-add__spinner"></span>';

        CartAPI.add(parseInt(variantId, 10), 1)
          .then(function () {
            /* Success state */
            btn.classList.remove('quick-add--loading');
            btn.classList.add('quick-add--success');
            btn.innerHTML = i18n('quickAddAdded') || '✓';

            /* Open cart drawer */
            if (CartDrawer._el) CartDrawer.open();

            /* Reset after delay */
            setTimeout(function () {
              btn.classList.remove('quick-add--success');
              btn.innerHTML = originalText;
              btn.disabled = false;
            }, 2000);
          })
          .catch(function (err) {
            btn.classList.remove('quick-add--loading');
            btn.classList.add('quick-add--error');
            btn.innerHTML = err.description || i18n('quickAddError') || 'Error';
            btn.disabled = false;

            setTimeout(function () {
              btn.classList.remove('quick-add--error');
              btn.innerHTML = originalText;
            }, 2500);
          });
      });
    }
  };


  /* =====================================================================
   * 4. Wishlist — localStorage-based
   * ===================================================================== */
  var Wishlist = {
    STORAGE_KEY: 'devspark_wishlist',

    init: function () {
      var hasWishlistUi = document.querySelector('[data-wishlist-toggle], [data-wishlist-count]');
      if (!hasWishlistUi) return;

      var self = this;

      /* Set initial states */
      this._syncAll();

      /* Handle toggle clicks */
      document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-wishlist-toggle]');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();

        var productId = btn.dataset.productId;
        if (!productId) return;

        if (self.has(productId)) {
          self.remove(productId);
          btn.classList.remove('wishlist-btn--active');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          self.add(productId, {
            id: productId,
            title: btn.dataset.productTitle || '',
            url: btn.dataset.productUrl || '',
            price: btn.dataset.productPrice || '',
            image: btn.dataset.productImage || ''
          });
          btn.classList.add('wishlist-btn--active');
          btn.setAttribute('aria-pressed', 'true');

          /* Micro-animation */
          btn.classList.add('wishlist-btn--pop');
          setTimeout(function () { btn.classList.remove('wishlist-btn--pop'); }, 400);
        }

        /* Update wishlist counter */
        self._updateCounter();
      });
    },

    getAll: function () {
      try {
        return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
      } catch (e) { return []; }
    },

    has: function (id) {
      return this.getAll().some(function (p) { return String(p.id) === String(id); });
    },

    add: function (id, data) {
      var items = this.getAll();
      if (!this.has(id)) {
        items.push(data);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
      }
    },

    remove: function (id) {
      var items = this.getAll().filter(function (p) { return String(p.id) !== String(id); });
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    },

    _syncAll: function () {
      var self = this;
      document.querySelectorAll('[data-wishlist-toggle]').forEach(function (btn) {
        var pid = btn.dataset.productId;
        if (self.has(pid)) {
          btn.classList.add('wishlist-btn--active');
          btn.setAttribute('aria-pressed', 'true');
        }
      });
      this._updateCounter();
    },

    _updateCounter: function () {
      var count = this.getAll().length;
      var counters = document.querySelectorAll('[data-wishlist-count]');
      counters.forEach(function (el) { el.textContent = count; });
    }
  };

  window.Wishlist = Wishlist;


  /* =====================================================================
   * 5. CollectionFilters — Tag-based filtering
   * ===================================================================== */
  var CollectionFilters = {
    init: function () {
      if (!document.querySelector('[data-filter-tag], #collection-filter-form')) return;

      /* Filter buttons */
      document.addEventListener('click', function (e) {
        var filterBtn = e.target.closest('[data-filter-tag]');
        if (!filterBtn) return;
        e.preventDefault();

        var tag = filterBtn.dataset.filterTag;
        var url = filterBtn.dataset.filterUrl;

        if (url) {
          window.location.href = url;
        }
      });

      /* Storefront filter form */
      var filterForm = document.getElementById('collection-filter-form');
      if (filterForm) {
        filterForm.addEventListener('change', function () {
          filterForm.submit();
        });
      }
    }
  };


  /* =====================================================================
   * Boot all modules
   * ===================================================================== */
  function boot() {
    /* Cart interactions are user-critical and initialized immediately. */
    CartDrawer.init();

    /* Defer non-critical modules to idle time for better TBT/INP. */
    var initDeferredModules = function () {
      QuickAdd.init();
      Wishlist.init();
      CollectionFilters.init();
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(initDeferredModules, { timeout: 1200 });
    } else {
      setTimeout(initDeferredModules, 1);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();

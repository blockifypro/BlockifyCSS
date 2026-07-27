/**
 * BFY Framework - Core JS (Production Version with Instant Theme Caching)
 * Features: Instant Theme Caching, Scroll Animations, Responsive JIT Engine, BFYTheme API
 */

// Execute immediately to set data-theme before body render to eliminate white flash
(function () {
  try {
    const saved = localStorage.getItem('bfy-theme');
    if (saved && saved !== 'auto') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) { }
})();

/* ==========================================================================
   BFYTheme - Global Theme Manager API
   ========================================================================== */
window.BFYTheme = {
  getTheme() {
    try {
      return localStorage.getItem('bfy-theme') || 'auto';
    } catch (e) {
      return 'auto';
    }
  },

  setTheme(theme) {
    try {
      if (theme === 'auto') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('bfy-theme', 'auto');
      } else {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('bfy-theme', theme);
      }
    } catch (e) { }
    this.updateToggleElements();
    this.syncSelectElements(theme);
  },

  toggleTheme() {
    const active = this.getCurrentEffectiveTheme();
    const next = active === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    return next;
  },

  getCurrentEffectiveTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },

  updateToggleElements() {
    const active = this.getCurrentEffectiveTheme();
    const toggles = document.querySelectorAll('[data-bfy-theme-toggle]');
    toggles.forEach(el => {
      el.setAttribute('data-bfy-current-theme', active);
      if (el.tagName === 'BUTTON' || el.classList.contains('bfy-theme-toggle-btn')) {
        el.innerText = active === 'dark' ? '☀️' : '🌙';
      }
    });
  },

  syncSelectElements(theme) {
    // Sync any <select data-bfy-theme-select> elements
    document.querySelectorAll('[data-bfy-theme-select]').forEach(sel => {
      sel.value = theme === 'auto' ? 'light' : theme;
    });
    // Also sync legacy onchange selects that use common theme option values
    document.querySelectorAll('select').forEach(sel => {
      const opts = Array.from(sel.options).map(o => o.value);
      const themeOpts = ['light', 'dark', 'cyberpunk', 'emerald', 'sunset', 'auto'];
      const isThemeSelect = opts.some(v => themeOpts.includes(v)) && opts.length <= 8;
      if (isThemeSelect) {
        const effectiveTheme = theme === 'auto' ? 'light' : theme;
        if (opts.includes(effectiveTheme)) {
          sel.value = effectiveTheme;
        }
      }
    });
  },

  init() {
    const saved = this.getTheme();
    this.setTheme(saved);

    // Listen for OS theme preference changes if theme is auto
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (this.getTheme() === 'auto') {
        this.updateToggleElements();
      }
    });

    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-bfy-theme-toggle]');
      if (toggle) {
        e.preventDefault();
        this.toggleTheme();
      }
    });

    // Listen for [data-bfy-theme-select] change events
    document.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-bfy-theme-select]');
      if (sel) {
        this.setTheme(sel.value);
      }
    });

    // On DOMContentLoaded, sync selects with current theme
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.syncSelectElements(this.getTheme()));
    } else {
      this.syncSelectElements(this.getTheme());
    }
  }
};

window.BFYTheme.init();

/* ==========================================================================
   BFYToast - Global Toast Notification API
   ========================================================================== */
window.BFYToast = {
  escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  show(options = {}) {
    const { title = '', message = '', type = 'info', duration = 4000, position = 'top-right' } = options;
    let posClass = '';
    if (position === 'bottom-right') posClass = 'bfy-toast-bottom-right';
    if (position === 'top-left') posClass = 'bfy-toast-top-left';

    let container = document.querySelector(`.bfy-toast-container${posClass ? '.' + posClass : ''}`);
    if (!container) {
      container = document.createElement('div');
      container.className = `bfy-toast-container ${posClass}`;
      document.body.appendChild(container);
    }

    const icons = {
      success: '✅',
      danger: '🚨',
      warning: '⚠️',
      info: 'ℹ️'
    };

    const safeTitle = this.escapeHTML(title);
    const safeMessage = this.escapeHTML(message);

    const toast = document.createElement('div');
    toast.className = `bfy-toast bfy-toast-${type}`;
    toast.innerHTML = `
      <div class="bfy-toast-icon">${icons[type] || 'ℹ️'}</div>
      <div class="bfy-toast-content">
        ${safeTitle ? `<div class="bfy-toast-title">${safeTitle}</div>` : ''}
        ${safeMessage ? `<div class="bfy-toast-message">${safeMessage}</div>` : ''}
      </div>
      <button type="button" class="bfy-toast-close">&times;</button>
    `;

    const closeBtn = toast.querySelector('.bfy-toast-close');
    const removeToast = () => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 200);
    };

    closeBtn.addEventListener('click', removeToast);
    container.appendChild(toast);

    if (duration > 0) {
      setTimeout(removeToast, duration);
    }
  }
};

/* ==========================================================================
   BFYUI - Auto Component Handlers (Modals, Alerts, Dropdowns, Navbar, Tabs, Accordion)
   ========================================================================== */
window.BFYUI = {
  init() {
    document.addEventListener('click', (e) => {
      // 1. Alert Dismiss
      const alertClose = e.target.closest('[data-bfy-dismiss="alert"]');
      if (alertClose) {
        e.preventDefault();
        const alertEl = alertClose.closest('.bfy-alert');
        if (alertEl) {
          alertEl.style.opacity = '0';
          alertEl.style.transform = 'scale(0.95)';
          setTimeout(() => alertEl.remove(), 200);
        }
      }

      // 2. Accordion Toggle
      const accordionBtn = e.target.closest('.bfy-accordion-button');
      if (accordionBtn) {
        e.preventDefault();
        const item = accordionBtn.closest('.bfy-accordion-item');
        const accordion = accordionBtn.closest('.bfy-accordion');
        if (item && accordion) {
          const collapse = item.querySelector('.bfy-accordion-collapse');
          const isCollapsed = accordionBtn.classList.contains('collapsed');

          // Close siblings in same accordion
          accordion.querySelectorAll('.bfy-accordion-button').forEach(btn => btn.classList.add('collapsed'));
          accordion.querySelectorAll('.bfy-accordion-collapse').forEach(c => c.classList.remove('show'));

          if (isCollapsed) {
            accordionBtn.classList.remove('collapsed');
            if (collapse) collapse.classList.add('show');
          }
        }
      }

      // 3. Tab Navigation Toggle
      const tabLink = e.target.closest('[data-bfy-tab-target]');
      if (tabLink) {
        e.preventDefault();
        const targetId = tabLink.getAttribute('data-bfy-tab-target');
        const nav = tabLink.closest('.bfy-nav-tabs, .bfy-nav-pills');
        const targetPane = document.querySelector(targetId);
        if (nav && targetPane) {
          const container = targetPane.parentElement;
          nav.querySelectorAll('.bfy-nav-link').forEach(l => l.classList.remove('active'));
          container.querySelectorAll('.bfy-tab-pane').forEach(p => p.classList.remove('show', 'active'));

          tabLink.classList.add('active');
          targetPane.classList.add('show', 'active');
        }
      }

      // 4. Dropdown Toggle
      const dropdownToggle = e.target.closest('[data-bfy-dropdown-toggle]');
      if (dropdownToggle) {
        e.preventDefault();
        const dropdownParent = dropdownToggle.closest('.bfy-dropdown');
        if (dropdownParent) {
          const menu = dropdownParent.querySelector('.bfy-dropdown-menu');
          if (menu) {
            const isShown = menu.classList.contains('show');
            document.querySelectorAll('.bfy-dropdown-menu.show').forEach(m => m.classList.remove('show'));
            if (!isShown) menu.classList.add('show');
          }
        }
      } else if (!e.target.closest('.bfy-dropdown')) {
        document.querySelectorAll('.bfy-dropdown-menu.show').forEach(m => m.classList.remove('show'));
      }

      // 5. Navbar Mobile Toggle
      const navToggle = e.target.closest('[data-bfy-navbar-toggle]');
      if (navToggle) {
        e.preventDefault();
        const targetSelector = navToggle.getAttribute('data-bfy-navbar-toggle');
        const target = targetSelector ? document.querySelector(targetSelector) : navToggle.nextElementSibling;
        if (target) {
          target.classList.toggle('show');
        }
      }

      // 6. Modal Open
      const modalOpen = e.target.closest('[data-bfy-modal-target]');
      if (modalOpen) {
        e.preventDefault();
        const targetId = modalOpen.getAttribute('data-bfy-modal-target');
        const modal = document.querySelector(targetId);
        if (modal) {
          this.openModal(modal);
        }
      }

      // 7. Modal Close
      const modalClose = e.target.closest('[data-bfy-modal-close]');
      if (modalClose) {
        e.preventDefault();
        const modal = modalClose.closest('.bfy-modal');
        if (modal) {
          this.closeModal(modal);
        }
      }

      // Modal Backdrop Click
      if (e.target.classList.contains('bfy-modal-backdrop') || e.target.classList.contains('bfy-modal')) {
        const openModal = document.querySelector('.bfy-modal.show');
        if (openModal) this.closeModal(openModal);
      }
    });

    // Close Modal on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModal = document.querySelector('.bfy-modal.show');
        if (openModal) this.closeModal(openModal);
      }
    });

    // Auto Tooltip Handler
    document.addEventListener('mouseover', (e) => {
      const tooltipTarget = e.target.closest('[data-bfy-tooltip]');
      if (tooltipTarget && !tooltipTarget._bfyTooltipEl) {
        const text = tooltipTarget.getAttribute('data-bfy-tooltip');
        if (!text) return;

        const tooltipEl = document.createElement('div');
        tooltipEl.className = 'bfy-tooltip';
        const innerEl = document.createElement('div');
        innerEl.className = 'bfy-tooltip-inner';
        innerEl.textContent = text;
        tooltipEl.appendChild(innerEl);
        document.body.appendChild(tooltipEl);
        tooltipTarget._bfyTooltipEl = tooltipEl;

        const rect = tooltipTarget.getBoundingClientRect();
        const tooltipRect = tooltipEl.getBoundingClientRect();

        const top = rect.top + window.scrollY - tooltipRect.height - 8;
        const left = rect.left + window.scrollX + (rect.width / 2) - (tooltipRect.width / 2);

        tooltipEl.style.top = `${Math.max(10, top)}px`;
        tooltipEl.style.left = `${Math.max(10, left)}px`;
        tooltipEl.classList.add('show');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const tooltipTarget = e.target.closest('[data-bfy-tooltip]');
      if (tooltipTarget && tooltipTarget._bfyTooltipEl) {
        tooltipTarget._bfyTooltipEl.remove();
        delete tooltipTarget._bfyTooltipEl;
      }
    });
  },

  openModal(modal) {
    let backdrop = document.querySelector('.bfy-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'bfy-modal-backdrop';
      document.body.appendChild(backdrop);
    }
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    // Blur the page content behind the modal
    document.querySelectorAll('body > *:not(.bfy-modal):not(.bfy-modal-backdrop)').forEach(el => {
      el.classList.add('bfy-modal-blur-target');
    });
  },

  closeModal(modal) {
    modal.classList.remove('show');
    const backdrop = document.querySelector('.bfy-modal-backdrop');
    if (backdrop) backdrop.remove();
    document.body.style.overflow = '';
    // Remove blur from page content
    document.querySelectorAll('.bfy-modal-blur-target').forEach(el => {
      el.classList.remove('bfy-modal-blur-target');
    });
  }
};

window.BFYUI.init();

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     1. Scroll Animations (Intersection Observer)
     ========================================================================== */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('bfy-is-visible');
        entry.target.classList.remove('bfy-animate-reset');

        const bar = entry.target.querySelector('.bfy-progress-bar');
        const val = entry.target.getAttribute('data-bfy-progress-val');
        if (bar && val) {
          bar.style.width = val.endsWith('%') ? val : val + '%';
        }

        if (!entry.target.classList.contains('bfy-animate-repeat')) {
          observer.unobserve(entry.target);
        }
      } else {
        if (entry.target.classList.contains('bfy-animate-repeat')) {
          entry.target.classList.remove('bfy-is-visible');
          entry.target.classList.add('bfy-animate-reset');
        }
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.bfy-animate-on-scroll, .bfy-progress-fill-on-scroll');
  animatedElements.forEach(el => observer.observe(el));

  /* ==========================================================================
     2. Advanced Responsive Client-Side JIT Parser
     ========================================================================== */
  /* ==========================================================================
     2. Advanced Responsive Client-Side JIT Parser
     ========================================================================== */
  const isBreakpointActive = (bpPrefix) => {
    const width = window.innerWidth;
    if (!bpPrefix) return true;
    if (bpPrefix === 'mob') return width <= 767.98;
    if (bpPrefix === 'tab') return width >= 768;
    if (bpPrefix === 'desk-xl' || bpPrefix === 'xl') return width >= 1440;
    if (bpPrefix === 'desk') return width >= 1024;
    return true;
  };

  const propertyMap = {
    'bg': 'background-color',
    'text': 'color',
    'border': 'border-color',
    'w': 'width',
    'h': 'height',
    'max-w': 'max-width',
    'max-h': 'max-height',
    'min-w': 'min-width',
    'min-h': 'min-height',
    'p': 'padding',
    'pt': 'padding-top',
    'pr': 'padding-right',
    'pb': 'padding-bottom',
    'pl': 'padding-left',
    'm': 'margin',
    'mt': 'margin-top',
    'mr': 'margin-right',
    'mb': 'margin-bottom',
    'ml': 'margin-left',
    'gap': 'gap',
    'fs': 'font-size',
    'rounded': 'border-radius',
    'z': 'z-index',
    'opacity': 'opacity',
    'top': 'top',
    'right': 'right',
    'bottom': 'bottom',
    'left': 'left',
    'shadow': 'box-shadow',
    'glass-blur': 'backdrop-filter',
    'backdrop-blur': 'backdrop-filter'
  };

  const applyArbitraryStyles = (elements) => {
    const targets = elements || document.querySelectorAll('[class*="bfy-"]');

    targets.forEach(el => {
      if (!el.classList || el.classList.length === 0) return;

      Array.from(el.classList).forEach(className => {
        const match = className.match(/^(?:(mob|tab|desk|desk-xl|xl):)?(hover:)?bfy-(bg|text|border|w|h|max-w|max-h|min-w|min-h|p|pt|pr|pb|pl|m|mt|mr|mb|ml|gap|fs|rounded|z|opacity|top|right|bottom|left|shadow|glass-blur|backdrop-blur)-\[([^\]]+)\]$/);

        if (match) {
          const bpPrefix = match[1];
          const isHover = match[2];
          const propKey = match[3];
          let rawValue = match[4];
          const cssProperty = propertyMap[propKey];

          if (cssProperty) {
            if (isBreakpointActive(bpPrefix)) {
              if ((propKey === 'glass-blur' || propKey === 'backdrop-blur') && !rawValue.includes('blur(')) {
                rawValue = `blur(${rawValue})`;
              }

              if (isHover) {
                if (!el.style.transition) {
                  el.style.transition = 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease';
                }
                if (!el._bfyHoverBound) {
                  el._bfyHoverBound = true;
                  let origVal = '';
                  el.addEventListener('mouseenter', () => {
                    if (isBreakpointActive(bpPrefix)) {
                      origVal = el.style.getPropertyValue(cssProperty);
                      el.style.setProperty(cssProperty, rawValue, 'important');
                    }
                  });
                  el.addEventListener('mouseleave', () => {
                    if (origVal) {
                      el.style.setProperty(cssProperty, origVal);
                    } else {
                      el.style.removeProperty(cssProperty);
                    }
                  });
                }
              } else {
                el.style.setProperty(cssProperty, rawValue, 'important');
                if (propKey === 'glass-blur' || propKey === 'backdrop-blur') {
                  el.style.setProperty('-webkit-backdrop-filter', rawValue, 'important');
                }
              }
            } else {
              if (!isHover) {
                el.style.removeProperty(cssProperty);
                if (propKey === 'glass-blur' || propKey === 'backdrop-blur') {
                  el.style.removeProperty('-webkit-backdrop-filter');
                }
              }
            }
          }
        }
      });
    });
  };

  applyArbitraryStyles();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => applyArbitraryStyles(), 50);
  });

  const mutationObserver = new MutationObserver((mutations) => {
    const affectedElements = new Set();
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.target.nodeType === 1) {
        affectedElements.add(mutation.target);
      } else if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) {
            affectedElements.add(node);
            if (node.querySelectorAll) {
              node.querySelectorAll('[class*="bfy-"]').forEach(el => affectedElements.add(el));
            }
          }
        });
      }
    }
    if (affectedElements.size > 0) {
      applyArbitraryStyles(Array.from(affectedElements));
    }
  });

  mutationObserver.observe(document.body, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ['class']
  });

  window.BFYTheme.updateToggleElements();

  /* ==========================================================================
     3. Auto Full-Page Preloader Dismissal Engine with Custom Delay
     ========================================================================== */
  const hidePreloader = () => {
    const preloaders = document.querySelectorAll('.bfy-preloader, [data-bfy-preloader]');
    preloaders.forEach(preloader => {
      if (preloader._bfyHiding) return;
      preloader._bfyHiding = true;

      const attrDelay = preloader.getAttribute('data-bfy-preloader-delay') || preloader.getAttribute('data-bfy-delay');
      const delay = attrDelay ? parseInt(attrDelay, 10) : 0;

      setTimeout(() => {
        preloader.classList.add('bfy-preloader-loaded', 'loaded');
        setTimeout(() => {
          try { preloader.remove(); } catch (e) { }
        }, 500);
      }, delay);
    });
  };

  window.BFYPreloader = {
    hide(delay = 0) {
      setTimeout(hidePreloader, delay);
    }
  };

  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener('load', hidePreloader);
    // Fallback: hide preloader after 5 seconds max to prevent infinite block
    setTimeout(hidePreloader, 5000);
  }
});

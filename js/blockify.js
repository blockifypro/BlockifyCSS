/**
 * BFY Framework - Core JS (Production Version with Instant Theme Caching)
 * Features: Instant Theme Caching, Scroll Animations, Responsive JIT Engine, BFYTheme API
 */

// Execute immediately to set data-theme before body render to eliminate white flash
(function() {
  try {
    const saved = localStorage.getItem('bfy-theme');
    if (saved && saved !== 'auto') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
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
    } catch (e) {}
    this.updateToggleElements();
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
        el.innerText = active === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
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

    // Auto bind click events for any element with data-bfy-theme-toggle
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-bfy-theme-toggle]');
      if (toggle) {
        e.preventDefault();
        this.toggleTheme();
      }
    });
  }
};

// Initialize Theme Manager
window.BFYTheme.init();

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

  const animatedElements = document.querySelectorAll('.bfy-animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));

  /* ==========================================================================
     2. Advanced Responsive Client-Side JIT Parser
     ========================================================================== */
  const isBreakpointActive = (bpPrefix) => {
    const width = window.innerWidth;
    if (!bpPrefix) return true;
    if (bpPrefix === 'mob') return width <= 767;
    if (bpPrefix === 'tab') return width > 767 && width <= 1024;
    if (bpPrefix === 'desk') return width > 1024;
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
    'opacity': 'opacity'
  };

  const applyArbitraryStyles = () => {
    const allElements = document.querySelectorAll('*');
    
    allElements.forEach(el => {
      if (!el.classList || el.classList.length === 0) return;
      
      Array.from(el.classList).forEach(className => {
        const match = className.match(/^(?:(mob|tab|desk):)?bfy-(bg|text|border|w|h|max-w|max-h|min-w|min-h|p|pt|pr|pb|pl|m|mt|mr|mb|ml|gap|fs|rounded|z|opacity)-\[([^\]]+)\]$/);
        
        if (match) {
          const bpPrefix = match[1];
          const propKey = match[2];
          const rawValue = match[3];
          const cssProperty = propertyMap[propKey];

          if (cssProperty) {
            if (isBreakpointActive(bpPrefix)) {
              el.style.setProperty(cssProperty, rawValue, 'important');
            } else {
              el.style.removeProperty(cssProperty);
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
    resizeTimer = setTimeout(applyArbitraryStyles, 50);
  });

  const mutationObserver = new MutationObserver((mutations) => {
    let shouldReapply = false;
    for (const mutation of mutations) {
      if (mutation.type === 'childList' || mutation.type === 'attributes') {
        shouldReapply = true;
        break;
      }
    }
    if (shouldReapply) {
      applyArbitraryStyles();
    }
  });

  mutationObserver.observe(document.body, { 
    attributes: true, 
    childList: true, 
    subtree: true,
    attributeFilter: ['class']
  });

  window.BFYTheme.updateToggleElements();
});

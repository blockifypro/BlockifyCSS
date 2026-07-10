/**
 * BFY Framework - Core JS
 */

document.addEventListener("DOMContentLoaded", () => {
  // Setup Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Element becomes visible when 10% is in viewport
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add class to trigger animation
        entry.target.classList.add('bfy-is-visible');
        entry.target.classList.remove('bfy-animate-reset');
        
        // If it doesn't have the repeat class, stop observing
        if (!entry.target.classList.contains('bfy-animate-repeat')) {
          observer.unobserve(entry.target);
        }
      } else {
        // When it goes out of view and has the repeat class, reset it
        if (entry.target.classList.contains('bfy-animate-repeat')) {
          entry.target.classList.remove('bfy-is-visible');
          entry.target.classList.add('bfy-animate-reset');
        }
      }
    });
  }, observerOptions);

  // Find all elements with bfy-animate-on-scroll class and observe them
  const animatedElements = document.querySelectorAll('.bfy-animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));

  /* ==========================================================================
     Dynamic Arbitrary Values (Client-Side JIT)
     e.g., bfy-bg-[#253685], bfy-text-[rgba(0,0,0,0.5)]
     ========================================================================== */
  const applyArbitraryColors = () => {
    const allElements = document.querySelectorAll('*');
    
    allElements.forEach(el => {
      if (!el.classList) return;
      
      // Look through every class on the element
      Array.from(el.classList).forEach(className => {
        const match = className.match(/^bfy-(bg|text|border)-\[([^\]]+)\]$/);
        if (match) {
          const type = match[1]; // 'bg', 'text', or 'border'
          const colorValue = match[2]; // e.g., '#253685'
          
          if (type === 'bg') {
            el.style.setProperty('background-color', colorValue, 'important');
          } else if (type === 'text') {
            el.style.setProperty('color', colorValue, 'important');
          } else if (type === 'border') {
            el.style.setProperty('border-color', colorValue, 'important');
          }
        }
      });
    });
  };

  // Run the arbitrary color parser on initial load
  applyArbitraryColors();

  // Setup a MutationObserver to watch for any DOM changes or dynamically added classes
  // This ensures the JIT parser works perfectly even with JavaScript frameworks or AJAX
  const mutationObserver = new MutationObserver((mutations) => {
    let shouldReapply = false;
    for (const mutation of mutations) {
      if (mutation.type === 'childList' || mutation.type === 'attributes') {
        shouldReapply = true;
        break;
      }
    }
    if (shouldReapply) {
      applyArbitraryColors();
    }
  });

  mutationObserver.observe(document.body, { 
    attributes: true, 
    childList: true, 
    subtree: true,
    attributeFilter: ['class'] // Only re-run if classes change
  });
});

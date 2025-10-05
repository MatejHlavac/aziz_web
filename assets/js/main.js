document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const siteHeader = document.getElementById('site-header');

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
      }
    });
    // Close mobile menu on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Header visibility and shadow on scroll
  let headerShown = false;
  const applyHeaderVisibility = () => {
    if (!siteHeader) return;
    if (window.scrollY > 30) {
      siteHeader.classList.remove('-translate-y-full');
      siteHeader.classList.add('shadow-lg');
      headerShown = true;
    } else if (headerShown) {
      // Keep header visible once it has been shown, even when scrolling back to top
      siteHeader.classList.remove('-translate-y-full');
      siteHeader.classList.add('shadow-lg');
    }
  };
  applyHeaderVisibility();
  window.addEventListener('scroll', applyHeaderVisibility, { passive: true });

  // Active nav link
  // Determine active link by filename to work with file:// and subpaths
  const currentFile = (() => {
    const path = window.location.pathname;
    const name = path.split('/').pop();
    return name && name.length ? name : 'index.html';
  })();
  document.querySelectorAll('a.nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    let file = href.split('/').pop();
    if (!file || file === '.' || file === '') file = 'index.html';
    if (file === currentFile) link.classList.add('active');
  });

  // Simple lightbox for galleries
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.className = 'fixed inset-0 bg-black/90 flex items-center justify-center z-50 hidden';
  lightbox.innerHTML = `
    <button id="lightbox-close" class="absolute top-4 right-4 text-white text-2xl" aria-label="Zavrieť">✕</button>
    <img id="lightbox-image" src="" alt="Galéria" class="max-h-[90vh] max-w-[90vw] object-contain" />
  `;
  document.body.appendChild(lightbox);

  const closeLightbox = () => {
    lightbox.classList.add('hidden');
    const img = document.getElementById('lightbox-image');
    if (img) img.setAttribute('src', '');
  };

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Open when clicking elements with data-lightbox-src or images inside anchors with data-lightbox
    const trigger = target.closest('[data-lightbox-src], [data-lightbox]');
    if (trigger) {
      e.preventDefault();
      const src = trigger.getAttribute('data-lightbox-src') || trigger.getAttribute('href') || '';
      const img = document.getElementById('lightbox-image');
      if (src && img) {
        img.setAttribute('src', src);
        lightbox.classList.remove('hidden');
      }
      return;
    }

    // Close when clicking outside the image
    if (target.id === 'lightbox') {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
});

// Copy text function
function copyText(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const text = element.textContent.trim();
  
  // Create a temporary textarea to copy text
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  
  // Show flying "Copied" feedback
  showFlyingFeedback();
}

// Show flying "Copied" feedback
function showFlyingFeedback() {
  // Create the feedback element
  const feedback = document.createElement('div');
  feedback.textContent = 'Copied';
  feedback.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    color: white;
    font-weight: 600;
    font-size: 12px;
    background: #E5383B;
    border-radius: 12px;
    padding: 4px 8px;
    transition: opacity 1.2s ease-out;
  `;
  
  // Position 3px away from mouse cursor
  const mouseX = event.clientX + 3;
  const mouseY = event.clientY + 3;
  feedback.style.left = mouseX + 'px';
  feedback.style.top = mouseY + 'px';
  
  document.body.appendChild(feedback);
  
  // Animate fade away
  setTimeout(() => {
    feedback.style.opacity = '0';
  }, 50);
  
  // Remove element after animation
  setTimeout(() => {
    if (feedback.parentNode) {
      feedback.parentNode.removeChild(feedback);
    }
  }, 1250);
}



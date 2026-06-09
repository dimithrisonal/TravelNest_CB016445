const STORAGE_KEYS = {
  newsletterEmail: 'travelnestNewsletterEmail',
  savedTrips: 'travelnestSavedTrips',
  wishlist: 'travelnestWishlist',
  visitedPlaces: 'travelnestVisitedPlaces',
  feedback: 'travelnestFeedback'
};

function saveToStorage(key, value) {
  const existing = getFromStorage(key, []);
  existing.push(value);
  localStorage.setItem(key, JSON.stringify(existing));
}

function getFromStorage(key, defaultValue = []) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
}

function showToast(message) {
  if (window.Toast) {
    new Toast(message);
  } else {
    alert(message);
  }
}

function setupHamburger() {
  const hamburgerBtn = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }
}

function setupNewsletterForm() {
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');

  if (newsletterForm && newsletterEmail) {
    const existingEmail = localStorage.getItem(STORAGE_KEYS.newsletterEmail);
    if (existingEmail) {
      newsletterEmail.value = existingEmail;
    }

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      if (email) {
        localStorage.setItem(STORAGE_KEYS.newsletterEmail, email);
        showToast('Subscribed successfully!');
        newsletterEmail.value = '';
      }
    });
  }
}

function animateValue(element, start, end, duration = 800, prefix = '$') {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    element.textContent = `${prefix}${current}`;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function setupRevealObserver() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reveals.length === 0) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(el => observer.observe(el));
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
      console.warn('Service worker registration failed.');
    });
  }
}

function setupModalClose() {
  const modal = document.getElementById('modal');
  if (!modal) return;
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('show');
    }
  });
}

window.saveToStorage = saveToStorage;
window.getFromStorage = getFromStorage;
window.animateValue = animateValue;
window.STORAGE_KEYS = STORAGE_KEYS;

document.addEventListener('DOMContentLoaded', () => {
  setupHamburger();
  setupNewsletterForm();
  setupRevealObserver();
  setupModalClose();
  registerServiceWorker();
});

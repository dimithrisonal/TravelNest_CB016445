const heroQuotes = [
  'Collect memories instead of things and let each trip inspire a new story.',
  'Travel farther, discover more, and plan with confidence every step of the way.',
  'From city escapes to quiet getaways, TravelNest keeps your next adventure within reach.'
];

const featuredDestinations = [
  { name: 'Bali, Indonesia', desc: 'Paradise beaches, volcanic temples, and warm island culture.', img: 'https://picsum.photos/id/1015/800/500' },
  { name: 'Paris, France', desc: 'Art-filled streets, world-class museums, and unforgettable food.', img: 'https://picsum.photos/id/870/800/500' },
  { name: 'Marrakech, Morocco', desc: 'Vibrant souks, palace gardens, and desert gateway adventures.', img: 'https://picsum.photos/id/1016/800/500' }
];

let quoteIndex = 0;

function showHeroQuote() {
  const quoteEl = document.getElementById('hero-quote');
  if (!quoteEl) return;
  quoteEl.textContent = heroQuotes[quoteIndex];
  quoteIndex = (quoteIndex + 1) % heroQuotes.length;
}

function showDailyDestination() {
  const day = new Date().getDay();
  const dest = featuredDestinations[day % featuredDestinations.length];
  const container = document.getElementById('daily-destination');
  if (!container) return;
  container.innerHTML = `
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem; overflow:hidden; border-radius:20px;">
      <img src="${dest.img}" alt="${dest.name}" style="width:100%; height:100%; object-fit:cover;">
      <div style="padding:1.5rem; display:flex; flex-direction:column; justify-content:center;">
        <h3>${dest.name}</h3>
        <p>${dest.desc}</p>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  showHeroQuote();
  setInterval(showHeroQuote, 6000);
  showDailyDestination();
});

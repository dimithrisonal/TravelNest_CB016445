const tripOptions = [
  { name: 'Bali Adventure', type: 'Adventure', budget: 'Medium', desc: 'Beaches, surf, and jungle temples.' },
  { name: 'Paris Cultural', type: 'Cultural', budget: 'High', desc: 'Museums, bistros, and architecture.' },
  { name: 'Marrakech Escape', type: 'Relaxation', budget: 'Low', desc: 'Riads, souks, and desert vibes.' },
  { name: 'Swiss Nature', type: 'Adventure', budget: 'High', desc: 'Alps, lakes, and scenic trails.' },
  { name: 'Lisbon Weekend', type: 'Cultural', budget: 'Medium', desc: 'Coastal streets, tiles, and pastries.' }
];

let activeSuggestion = null;

function generateTrip() {
  const type = document.getElementById('travel-type').value;
  const budget = document.getElementById('budget-range').value;
  let filteredTrips = tripOptions;

  if (type) filteredTrips = filteredTrips.filter(item => item.type === type);
  if (budget) filteredTrips = filteredTrips.filter(item => item.budget === budget);

  if (filteredTrips.length === 0) {
    alert('No trips match your selections. Try a different combination.');
    return;
  }

  activeSuggestion = filteredTrips[Math.floor(Math.random() * filteredTrips.length)];
  const result = document.getElementById('trip-result');
  result.innerHTML = `
    <h3>${activeSuggestion.name}</h3>
    <p>${activeSuggestion.desc}</p>
    <p><strong>Type:</strong> ${activeSuggestion.type} • <strong>Budget:</strong> ${activeSuggestion.budget}</p>
  `;
  result.style.display = 'block';
  document.getElementById('save-btn').style.display = 'inline-block';
  document.getElementById('surprise-btn').classList.add('pulse');
}

window.saveTrip = function() {
  if (!activeSuggestion) {
    alert('Please generate a destination before saving.');
    return;
  }
  saveToStorage(STORAGE_KEYS.wishlist, activeSuggestion);
  alert('Trip added to your personal wishlist!');
};

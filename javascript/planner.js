let latestTrip = null;

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('budget-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const destination = document.getElementById('destination').value.trim();
    const days = Number(document.getElementById('days').value);
    const dailyBudget = Number(document.getElementById('daily-budget').value);

    if (!destination || !days || !dailyBudget) {
      alert('Please complete all fields before calculating.');
      return;
    }

    const totalCost = days * dailyBudget;
    latestTrip = { destination, days, dailyBudget, totalCost, savedAt: new Date().toISOString() };

    const level = totalCost < 1500 ? 'Budget Friendly 🌟' : totalCost < 4000 ? 'Moderate Trip ✈️' : 'Luxury Escape 🌴';
    const resultSection = document.getElementById('results');
    const totalCostEl = document.getElementById('total-cost');
    const budgetLevel = document.getElementById('budget-level');
    const progressBar = document.querySelector('.progress-bar');

    totalCostEl.textContent = '';
    budgetLevel.textContent = level;
    resultSection.style.display = 'block';
    progressBar.style.width = Math.min(100, (totalCost / 5000) * 100) + '%';
    animateValue(totalCostEl, 0, totalCost, 900, '$');
  });
});

window.saveTrip = function() {
  if (!latestTrip) {
    alert('Calculate your trip before saving.');
    return;
  }
  saveToStorage(STORAGE_KEYS.savedTrips, latestTrip);
  alert('Your trip budget has been saved to local storage.');
};

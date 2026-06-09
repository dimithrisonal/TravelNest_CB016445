let currentAudio = null;
const ambientTracks = {
  beach: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  forest: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  city: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
};

function playSound(type) {
  stopSound();
  currentAudio = document.getElementById('ambient-audio');
  currentAudio.src = ambientTracks[type] || '';
  currentAudio.play();
}

function stopSound() {
  const audio = document.getElementById('ambient-audio');
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

function renderMoodList() {
  const saved = getFromStorage('travelnestVisitedPlaces', []);
  const list = document.getElementById('mood-list');
  if (!list) return;
  list.innerHTML = saved.map(item => `
    <li>
      <strong>${item.place}</strong> — ${item.status}
      <span class="muted">(${new Date(item.date).toLocaleDateString()})</span>
    </li>
  `).join('');
}

function addPlace(status) {
  const input = document.getElementById('mood-input');
  const place = input.value.trim();
  if (!place) {
    alert('Enter a destination name first.');
    return;
  }
  saveToStorage('travelnestVisitedPlaces', { place, status, date: new Date().toISOString() });
  input.value = '';
  renderMoodList();
}

window.playSound = playSound;
window.stopSound = stopSound;
window.addPlace = addPlace;

document.addEventListener('DOMContentLoaded', renderMoodList);

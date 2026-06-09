const destinations = [
  {
    id: 1,
    name: 'Bali',
    country: 'Indonesia',
    continent: 'Asia',
    img: 'images/bali.webp',
    desc: 'A perfect blend of beach escapes, rice terraces, and temple culture.',
    attractions: ['Uluwatu Temple', 'Tegallalang Rice Terraces', 'Seminyak Beach'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$45', medium: '$90', high: '$180' },
      { item: 'Meal', low: '$7', medium: '$18', high: '$42' },
      { item: 'Transport', low: '$6', medium: '$18', high: '$35' }
    ]
  },
  {
    id: 2,
    name: 'Paris',
    country: 'France',
    continent: 'Europe',
    img: 'images/paris.webp',
    desc: 'Iconic museums, charming cafés, and historic boulevards await.',
    attractions: ['Eiffel Tower', 'Louvre Museum', 'Montmartre'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$120', medium: '$220', high: '$420' },
      { item: 'Meal', low: '$20', medium: '$45', high: '$95' },
      { item: 'Transport', low: '$15', medium: '$30', high: '$60' }
    ]
  },
  {
    id: 3,
    name: 'Marrakech',
    country: 'Morocco',
    continent: 'Africa',
    img: 'images/marrakech.webp',
    desc: 'Lose yourself in vibrant souks, riads, and desert-adjacent charm.',
    attractions: ['Jemaa el-Fnaa', 'Bahia Palace', 'Atlas Mountains'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$35', medium: '$75', high: '$160' },
      { item: 'Meal', low: '$8', medium: '$20', high: '$45' },
      { item: 'Transport', low: '$5', medium: '$15', high: '$30' }
    ]
  },
  {
    id: 4,
    name: 'Kyoto',
    country: 'Japan',
    continent: 'Asia',
    img: 'images/kyoto.webp',
    desc: 'Peaceful temples, seasonal gardens, and traditional tea houses.',
    attractions: ['Fushimi Inari', 'Kinkaku-ji', 'Gion District'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$90', medium: '$170', high: '$320' },
      { item: 'Meal', low: '$12', medium: '$28', high: '$65' },
      { item: 'Transport', low: '$10', medium: '$25', high: '$55' }
    ]
  },
  {
    id: 5,
    name: 'New York',
    country: 'USA',
    continent: 'North America',
    img: 'images/newyork.webp',
    desc: 'A city of bright lights, rooftop views, and endless streets to explore.',
    attractions: ['Central Park', 'Times Square', 'Brooklyn Bridge'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$130', medium: '$260', high: '$520' },
      { item: 'Meal', low: '$18', medium: '$40', high: '$90' },
      { item: 'Transport', low: '$14', medium: '$30', high: '$60' }
    ]
  },
  {
    id: 6,
    name: 'Cape Town',
    country: 'South Africa',
    continent: 'Africa',
    img: 'images/capetown.webp',
    desc: 'Coastal cliffs, vineyards, and vibrant markets beneath Table Mountain.',
    attractions: ['Table Mountain', 'Cape Point', 'Kirstenbosch Gardens'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$50', medium: '$110', high: '$230' },
      { item: 'Meal', low: '$10', medium: '$26', high: '$56' },
      { item: 'Transport', low: '$7', medium: '$20', high: '$42' }
    ]
  },
  {
    id: 7,
    name: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    img: 'images/sydney.webp',
    desc: 'A sparkling harbor city with beaches, bridges, and vibrant neighborhoods.',
    attractions: ['Sydney Opera House', 'Bondi Beach', 'Harbour Bridge'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$110', medium: '$210', high: '$390' },
      { item: 'Meal', low: '$15', medium: '$35', high: '$75' },
      { item: 'Transport', low: '$12', medium: '$25', high: '$50' }
    ]
  },
  {
    id: 8,
    name: 'Rio de Janeiro',
    country: 'Brazil',
    continent: 'South America',
    img: 'images/riodejaneiro.webp',
    desc: 'Lively beaches, carnival energy, and lush mountains overlooking the city.',
    attractions: ['Copacabana', 'Christ the Redeemer', 'Sugarloaf Mountain'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$60', medium: '$130', high: '$260' },
      { item: 'Meal', low: '$10', medium: '$25', high: '$55' },
      { item: 'Transport', low: '$8', medium: '$18', high: '$35' }
    ]
  },
  {
    id: 9,
    name: 'Vancouver',
    country: 'Canada',
    continent: 'North America',
    img: 'images/vancouver.webp',
    desc: 'Harbor views, mountain access, and vibrant city life in British Columbia.',
    attractions: ['Stanley Park', 'Granville Island', 'Capilano Suspension Bridge'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$90', medium: '$180', high: '$360' },
      { item: 'Meal', low: '$14', medium: '$32', high: '$70' },
      { item: 'Transport', low: '$10', medium: '$22', high: '$45' }
    ]
  },
  {
    id: 10,
    name: 'Buenos Aires',
    country: 'Argentina',
    continent: 'South America',
    img: 'images/buenosaires.webp',
    desc: 'Colorful neighborhoods, tango culture, and lively streets in Argentina.',
    attractions: ['La Boca', 'Recoleta', 'Plaza de Mayo'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$40', medium: '$85', high: '$170' },
      { item: 'Meal', low: '$8', medium: '$20', high: '$45' },
      { item: 'Transport', low: '$5', medium: '$12', high: '$28' }
    ]
  },
  {
    id: 11,
    name: 'Cancún',
    country: 'Mexico',
    continent: 'North America',
    img: 'images/cancún.webp',
    desc: 'Turquoise waters, island adventures, and beach resorts on the Caribbean coast.',
    attractions: ['Isla Mujeres', 'Chichen Itza', 'Playa Delfines'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$75', medium: '$160', high: '$320' },
      { item: 'Meal', low: '$12', medium: '$28', high: '$60' },
      { item: 'Transport', low: '$8', medium: '$18', high: '$38' }
    ]
  },
  {
    id: 12,
    name: 'Reykjavik',
    country: 'Iceland',
    continent: 'Europe',
    img: 'images/reykjavik.webp',
    desc: 'Northern lights, geothermal pools, and dramatic landscapes in every direction.',
    attractions: ['Blue Lagoon', 'Hallgrimskirkja', 'Golden Circle'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$140', medium: '$260', high: '$520' },
      { item: 'Meal', low: '$25', medium: '$50', high: '$100' },
      { item: 'Transport', low: '$18', medium: '$35', high: '$65' }
    ]
  },
  {
    id: 13,
    name: 'Queenstown',
    country: 'New Zealand',
    continent: 'Oceania',
    img: 'images/queenstown.webp',
    desc: 'Adventure capital with mountain lakes, hiking trails, and adrenaline sports.',
    attractions: ['Lake Wakatipu', 'Skyline Gondola', 'Milford Sound'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$95', medium: '$190', high: '$380' },
      { item: 'Meal', low: '$14', medium: '$32', high: '$70' },
      { item: 'Transport', low: '$10', medium: '$22', high: '$45' }
    ]
  },
  {
    id: 14,
    name: 'Cairo',
    country: 'Egypt',
    continent: 'Africa',
    img: 'images/cairo.webp',
    desc: 'Ancient monuments, vibrant markets, and riverfront charm on the Nile.',
    attractions: ['Pyramids of Giza', 'Egyptian Museum', 'Khan el-Khalili'],
    costComparison: [
      { item: 'Hotel (per night)', low: '$40', medium: '$85', high: '$190' },
      { item: 'Meal', low: '$6', medium: '$18', high: '$45' },
      { item: 'Transport', low: '$4', medium: '$12', high: '$28' }
    ]
  },
  {
    id: 15,
    name: 'Antarctica Expedition',
    country: 'Antarctica',
    continent: 'Antarctica',
    img: 'images/antarctic.webp',
    desc: 'Explore icebergs, wildlife, and remote polar landscapes on an unforgettable cruise.',
    attractions: ['Penguin Colonies', 'Iceberg Views', 'Polar Zodiac Tours'],
    costComparison: [
      { item: 'Cruise Cabin', low: '$4000', medium: '$7000', high: '$12000' },
      { item: 'Meals', low: '$80', medium: '$150', high: '$300' },
      { item: 'Excursions', low: '$150', medium: '$280', high: '$520' }
    ]
  }
];

function renderDestinations(list) {
  const grid = document.getElementById('dest-grid');
  if (!grid) return;
  const html = list.map(dest => `
    <div class="card" onclick="showModal(${dest.id})" style="cursor:pointer;">
      <img src="${dest.img || `https://picsum.photos/id/${dest.id + 100}/300/200`}" alt="${dest.name}">
      <div style="padding: 1rem;">
        <h3>${dest.name}, ${dest.country}</h3>
        <p>${dest.continent}</p>
      </div>
    </div>
  `).join('');
  grid.innerHTML = html || '<p>No destinations found.</p>';
}

function showModal(id) {
  const dest = destinations.find(item => item.id === id);
  if (!dest) return;
  const rows = dest.costComparison.map(row => `
    <tr>
      <td>${row.item}</td>
      <td>${row.low}</td>
      <td>${row.medium}</td>
      <td>${row.high}</td>
    </tr>
  `).join('');

  document.getElementById('modal-content').innerHTML = `
    <h2>${dest.name}, ${dest.country}</h2>
    <p>${dest.desc}</p>
    <h3>Popular Attractions</h3>
    <ul>${dest.attractions.map(item => `<li>${item}</li>`).join('')}</ul>
    <h3>Travel Cost Comparison</h3>
    <table>
      <thead>
        <tr><th>Item</th><th>Low</th><th>Medium</th><th>High</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  document.getElementById('modal').classList.add('show');
}

window.closeModal = function() {
  document.getElementById('modal').classList.remove('show');
};

function filterDestinations() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const continent = document.getElementById('continent-filter').value;
  const result = destinations.filter(dest => {
    const nameMatch = dest.name.toLowerCase().includes(query) || dest.country.toLowerCase().includes(query);
    const continentMatch = !continent || dest.continent === continent;
    return nameMatch && continentMatch;
  });
  renderDestinations(result);
}

document.addEventListener('DOMContentLoaded', () => {
  renderDestinations(destinations);
  document.getElementById('search-input').addEventListener('input', filterDestinations);
  document.getElementById('continent-filter').addEventListener('change', filterDestinations);
});

import { places } from "./places.js";
const foodPrices = {11: [1, 38], 12: [3.49, 24.99], 14: [3.5, 45], 16: [19.99, 44.99], 17: [1.95, 90], 18: [2.99, 24.99], 19: [0.27, 7.61], 20: [0.24, 17.99], 31: [3.75, 9.5]};
const foodPriceNotes = {
11: "Square pickup: glazed ring $1 (sale) to 13 cinnamon rolls $38.",
12: "Cash App menu: fried pickles or green beans $3.49 to ribs rack $24.99+.",
14: "Uber Eats delivery: cookie $3.50 to box of 12 $45.",
16: "DoorDash delivery packages only: 2 cones $19.99 to Experience Box $44.99.",
17: "Official menu examples: naan $1.95 to catering $90.",
18: "Pickup and all-day menu examples: soda $2.99 to steak $24.99.",
19: "DoorDash examples: water cup $0.27 to espresso beans $7.61.",
20: "Online menu examples: extra sauce $0.24 to Wipe Out $17.99+.",
31: "Official menu: junior Italian ice $3.75 to large custard $9.50."
};
places.forEach((place) => {
  if (place.category === "food") {
    const prices = foodPrices[place.id];
    place.level = prices ? `$${prices[0].toFixed(2)}–$${prices[1].toFixed(2)}` : "check menu";
    if (prices) place.description += " Price examples (Dec 2026): " + foodPriceNotes[place.id];
    }
    });
  // main.js
// One script for every page. Each part checks if its elements exist first.

// ---------- Footer year (every page) ----------
const yearSpan = document.querySelector("#year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- Hamburger menu (every page) ----------
const menuButton = document.querySelector("#menu");
const nav = document.querySelector("#mainNav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    const isOpen = nav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

let favorites = places.filter((place) => localStorage.getItem("rexburg-favorite-" + place.id) === "yes").map((place) => place.id);
// ---------- Card template ----------
function cardTemplate(place) {
  return `
    <article class="card">
      <img src="${place.image}" alt="${place.alt}" width="400" height="250" loading="lazy">
      ${place.description.toLowerCase().includes("illustrative") ? '<p class="photo-note">Illustrative photo</p>' : place.description.includes("not the park") ? '<p class="photo-note">Teton River in Driggs</p>'  : place.description.includes("dam failure in 1976") ? '<p class="photo-note">Teton Dam failure, 1976</p>' : ""}
      <div class="card-body">
        <h2>${place.name}</h2>
        <p class="tags">${place.type}${place.category === "food" ? "<br>" : " · "}${place.level}</p>
        <div class="card-actions">
          <button class="details-btn" data-id="${place.id}">View details</button>
          <button type="button" class="favorite-btn" data-id="${place.id}" aria-label="Favorite ${place.name}" aria-pressed="${favorites.includes(place.id)}">${favorites.includes(place.id) ? "♥ Favorited" : "♡ Favorite"}</button>
        </div>
      </div>
    </article>`;
}

// ---------- Category pages (food, outdoors, activities) ----------
const cardContainer = document.querySelector("#cards");
const typeSelect = document.querySelector("#typeFilter");
const sortSelect = document.querySelector("#sortBy");
const searchInput = document.querySelector("#search");
const resultCount = document.querySelector("#resultCount");

// The page tells us its category with <body data-category="...">
const pageCategory = document.body.dataset.category;
const categoryPlaces = places.filter((place) => place.category === pageCategory);

function renderCards(list) {
  if (list.length === 0) {
    cardContainer.innerHTML = "<p>No places match your filters.</p>";
  } else {
    cardContainer.innerHTML = list.map(cardTemplate).join("");
  }
  const word = list.length === 1 ? "place" : "places";
  resultCount.textContent = `${list.length} ${word} shown`;
}
function matchesSeason(place, season) {
    const seasonNames = ["spring", "summer", "fall", "winter"];
    return place.season.includes(season) || (place.season === "all year" && seasonNames.includes(season));
}

function fillTypeOptions() {
  // Build the "Type" dropdown from the types on this page
  const types = [];
  categoryPlaces.forEach((place) => {
    if (!types.includes(place.type)) {
      types.push(place.type);
    }
  });
  types.forEach((type) => {
    typeSelect.innerHTML += `<option value="${type}">${type.charAt(0).toUpperCase() + type.slice(1)}</option>`;
  });
  const levels = pageCategory === "food" ? ["under $5", "$5–$10", "$10–$15", "$15 and above"] : [];
  const seasons = ["spring", "summer", "fall", "winter", "all year", "seasonal", "check hours", "check conditions"];
  categoryPlaces.forEach((place) => {
    if (pageCategory !== "food" && !levels.includes(place.level)) levels.push(place.level);
  });
  levels.forEach((level) => {
    document.querySelector("#levelFilter").innerHTML += `<option value="${level}">${level.charAt(0).toUpperCase() + level.slice(1)}</option>`;
  });
  seasons.forEach((season) => {
    if (categoryPlaces.filter((place) => matchesSeason(place, season)).length > 0) document.querySelector("#seasonFilter").innerHTML += `<option value="${season}">${pageCategory === "food" && season === "check hours" ? "Non-seasonal" : season.charAt(0).toUpperCase() + season.slice(1)}</option>`;
  });
}
function matchesPrice(place, level) {
  const prices = foodPrices[place.id];
  if (level === "check menu") return !prices;
  if (!prices) return false;
  if (level === "under $5") return prices[0] < 5;
  if (level === "$5–$10") return prices[0] < 10 && prices[1] >= 5;
  if (level === "$10–$15") return prices[0] < 15 && prices[1] >= 10;
  return prices[1] >= 15;
}

function updateList() {
  let list = categoryPlaces;

  // 1. Filter by type
  const chosenType = typeSelect.value;
  if (chosenType !== "all") {
    list = list.filter((place) => place.type === chosenType);
  }
  const level = document.querySelector("#levelFilter").value;
  if (level !== "all") list = list.filter((place) => pageCategory === "food" ? matchesPrice(place, level) : place.level === level);
  const season = document.querySelector("#seasonFilter").value;
  if (season !== "all") list = list.filter((place) => matchesSeason(place, season));

  // 2. Search by name, type, level, season, or description
  const searchText = searchInput.value.toLowerCase().trim();
  if (searchText !== "") {
    list = list.filter((place) =>
      place.name.toLowerCase().includes(searchText) ||
      place.type.toLowerCase().includes(searchText) ||
      place.level.toLowerCase().includes(searchText) ||
      place.season.toLowerCase().includes(searchText) ||
      place.description.toLowerCase().includes(searchText)
    );
  }

  // 3. Sort (copy the list first so the original order stays the same)
  list = list.map((place) => place);
  if (sortSelect.value === "az") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortSelect.value === "za") {
    list.sort((a, b) => b.name.localeCompare(a.name));
  }
  if (sortSelect.value === "closest") list.sort((a, b) => a.miles - b.miles);
  const distance = document.querySelector("#distance");
  document.querySelector("#distanceValue").textContent = distance.value;
  distance.style.setProperty("--range-progress", `${((distance.value - distance.min) / (distance.max - distance.min)) * 100}%`);
  list = list.filter((place) => place.miles <= Number(distance.value));
  if (document.querySelector("#favoritesOnly").checked) list = list.filter((place) => favorites.includes(place.id));

  renderCards(list);
}

if (cardContainer) {
  fillTypeOptions();
  updateList();
  cardContainer.addEventListener("click", (event) => {
    if (!event.target.classList.contains("favorite-btn")) return;
    const id = Number(event.target.dataset.id);
    if (favorites.includes(id)) {
      favorites = favorites.filter((item) => item !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("rexburg-favorite-" + id, favorites.includes(id) ? "yes" : "no");
    updateList();
    const button = cardContainer.querySelector(`.favorite-btn[data-id="${id}"]`);
    if (button) button.focus();
  });

  typeSelect.addEventListener("change", updateList);
  document.querySelector("#levelFilter").addEventListener("change", updateList);
  document.querySelector("#seasonFilter").addEventListener("change", updateList);
  sortSelect.addEventListener("change", updateList);
  searchInput.addEventListener("input", updateList);
  sortSelect.innerHTML += '<option value="closest">Closest</option>';
  document.querySelector("#distance").addEventListener("input", updateList);
  document.querySelector("#favoritesOnly").addEventListener("change", updateList);
}

// ---------- Detail modal (category pages) ----------
const modal = document.querySelector("#placeModal");
let lastButton = null;
const foodMenuLinks = {
  11: "https://bakersdozenif.square.site/?location=LB3PSDCP21D4B",
  12: "https://blistersbbq.com/menu",
  13: "https://www.byui.edu/food-services/food-venues",
  14: "https://www.doordash.com/store/the-cookie-cottage-rexburg-38047815/",
  15: "https://creamydaze.com/menu-creamy-daze",
  16: "https://crispycones.com/menu",
  17: "https://www.currypizzaonline.com/menus/rexburg-main",
  18: "https://order.chownow.com/order/29836/locations/44133",
  19: "https://www.doordash.com/store/junes-place-rexburg-31171264/",
  20: "https://www.kainoasrexburg.com/order",

};
// Hours checked Dec 2026: Google Maps, except Crossroads (BYU-Idaho Food Services).
const foodHours = {
  11: "Tue 7 a.m.-noon; Wed 7 a.m.-8 p.m.; Thu-Sat 7 a.m.-3 p.m.; Sun-Mon closed.",
  12: "Mon-Thu 11 a.m.-8 p.m.; Fri-Sat 11 a.m.-9 p.m.; Sun closed.",
  13: "Mon-Fri 8:30 a.m.-6 p.m.; closed Tue 11 a.m.-noon for devotional.",
  14: "Mon-Fri 10 a.m.-7 p.m.; Sat 10 a.m.-4 p.m.; Sun closed.",
  15: "Mon-Sat noon-11 p.m.; Sun closed.",
  16: "Mon-Thu noon-10 p.m.; Fri-Sat noon-midnight; Sun closed.",
  17: "Mon-Sat 10:45 a.m.-10 p.m.; Sun closed.",
  18: "Mon-Thu 11 a.m.-9 p.m.; Fri 11 a.m.-10 p.m.; Sat 8 a.m.-10 p.m.; Sun 8 a.m.-9 p.m.",
  19: "Mon-Fri 6:30 a.m.-5 p.m.; Sat 7 a.m.-5 p.m.; Sun 8 a.m.-4 p.m.",
  20: "Mon-Sat 10:30 a.m.-9 p.m.; Sun closed.",
  31: "Seasonal; listed temporarily closed.",
};
if (modal) {
  document.addEventListener("click", (event) => {
    if (!event.target.classList.contains("details-btn")) {
      return;
    }
    lastButton = event.target;
    const id = Number(event.target.dataset.id);
    const place = places.find((item) => item.id === id);
    const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place.id === 2 ? "Webster Dam, Madison County, ID" : place.id === 6 ? "Teton Flood Museum, Rexburg, ID" : place.name + (place.miles <= 10 ? ", Rexburg, ID" : place.id === 5 ? "" : ", Idaho"));
    const menuUrl = foodMenuLinks[place.id];
    const levelDetail = place.access ? place.access : place.priceDetail ? place.priceDetail : [[15]].includes(place.id) ? "See menu in store" : menuUrl ? '<a href="' + menuUrl + '" target="_blank" rel="noopener noreferrer">Check menu' + ([14, 19].includes(place.id) ? ' (DoorDash)' : '') + '</a>' : place.level.charAt(0).toUpperCase() + place.level.slice(1);
    const hoursUrl = place.id === 13 ? "https://www.byui.edu/food-services" : place.id === 14 ? "https://www.google.com/maps/search/?api=1&query=The+Cookie+Cottage+1130+University+Blvd+Rexburg+ID" : mapUrl;
    const seasonDetail = place.seasonDetail ? place.seasonDetail : foodHours[place.id] ? '<br>' + foodHours[place.id].split('; ').join('<br>') + '<br><a href="' + hoursUrl + '" target="_blank" rel="noopener noreferrer">Current hours</a>' : menuUrl ? '<a href="' + hoursUrl + '" target="_blank" rel="noopener noreferrer">Check hours</a>' : place.season.charAt(0).toUpperCase() + place.season.slice(1);

    modal.innerHTML = `
      <button class="close-btn" aria-label="Close details">✕</button>
      <img src="${place.image}" alt="${place.alt}" width="400" height="250">
      <h2>${place.name}</h2>
      <p><strong>Type:</strong> ${place.type.charAt(0).toUpperCase() + place.type.slice(1)}</p>
      <p><strong>${place.category === "outdoors" ? (place.type === "hike" ? "Difficulty" : "Access") : place.priceDetail ? "Price" : menuUrl ? "Menu" : "Level / price"}:</strong> ${levelDetail}</p>
      ${place.dayUseFee ? '<p><strong>' + (place.feeLabel || 'Day-use fee') + ':</strong> ' + (place.feeUrl ? '<a href="' + place.feeUrl + '" target="_blank" rel="noopener noreferrer">' + place.dayUseFee + '</a>' : place.dayUseFee) + '</p>' : ''}
      ${place.otherAccessUrl ? '<p><strong>Other access:</strong> <a href="' + place.otherAccessUrl + '" target="_blank" rel="noopener noreferrer">Check BLM</a></p>' : ''}
      <p><strong>${place.seasonDetail ? "Season" : foodHours[place.id] ? "Hours" : menuUrl ? "Hours" : "Best season"}:</strong> ${seasonDetail}</p>
      ${pageCategory === "food" ? "" : "<p>" + place.description + "</p>"}${place.officialUrl ? '<p><a href="' + place.officialUrl + '" target="_blank" rel="noopener noreferrer">Official prices and hours</a></p>' : ''}${place.seasonUrl ? '<p><a href="' + place.seasonUrl + '" target="_blank" rel="noopener noreferrer">Official season dates</a></p>' : ''}<p><strong>Location:</strong> <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">Google Maps</a></p>`;
    modal.showModal();

    modal.querySelector(".close-btn").addEventListener("click", () => {
      modal.close();
    });
  });
  // Keep keyboard focus inside the open dialog.
  modal.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = modal.querySelectorAll('button:not([disabled]), a[href]');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  modal.addEventListener("click", (event) => { if (event.target !== modal) return; const rect = modal.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close(); });

  // Put focus back on the button that opened the modal (Esc also closes it)
  modal.addEventListener("close", () => {
    if (lastButton) {
      lastButton.focus();
    }
  });
}

// ---------- "Surprise me!" (home page) ----------
const surpriseButton = document.querySelector("#surprise");
const randomPick = document.querySelector("#randomPick");

if (surpriseButton && randomPick) {
  surpriseButton.addEventListener("click", () => {
    const index = Math.floor(Math.random() * places.length);
    const place = places[index];
    randomPick.innerHTML = `
      <h3>Try this: ${place.name}</h3>
      <p>${place.description}</p><button class="details-btn" data-id="${place.id}">View details</button>`;
  });
}

// ---------- Suggestion form (about page) ----------
const form = document.querySelector("#suggestForm");
const formMessage = document.querySelector("#formMessage");
const communityPicks = document.querySelector("#communityPicks");
function showSuggestions() {
  communityPicks.innerHTML = "";
  const count = Number(localStorage.getItem("rexburg-suggestion-count"));
  for (let i = 1; i <= count; i++) {
    const item = document.createElement("li");
    item.textContent = localStorage.getItem("rexburg-suggestion-" + i);
    communityPicks.appendChild(item);
  }
}
if (form) {
  showSuggestions();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const placeName = document.querySelector("#placeName").value;
    const category = document.querySelector("#placeCategory").value;
    const why = document.querySelector("#why").value;
    const count = Number(localStorage.getItem("rexburg-suggestion-count")) + 1;
    localStorage.setItem("rexburg-suggestion-" + count, placeName + " (" + category + "): " + why);
    localStorage.setItem("rexburg-suggestion-count", count);
    formMessage.textContent = "✓ Thanks! " + placeName + " was saved in this browser.";
    form.reset();
    showSuggestions();
  });
}
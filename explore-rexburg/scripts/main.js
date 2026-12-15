import { places } from "./places.js";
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
      ${place.description.toLowerCase().includes("illustrative") ? '<p class="photo-note">Illustrative photo</p>' : place.description.includes("not the park") ? '<p class="photo-note">Teton River in Driggs</p>' : place.description.includes("its namesake") ? '<p class="photo-note">Portrait of namesake</p>' : place.description.includes("dam failure in 1976") ? '<p class="photo-note">Teton Dam failure, 1976</p>' : ""}
      <div class="card-body">
        <h2>${place.name}</h2>
        <p class="tags">${place.type} · ${place.level}</p>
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
    typeSelect.innerHTML += `<option value="${type}">${type}</option>`;
  });
  const levels = [];
  const seasons = ["spring", "summer", "fall", "winter", "all year", "check hours", "check conditions"];
  categoryPlaces.forEach((place) => {
    if (!levels.includes(place.level)) levels.push(place.level);
  });
  levels.forEach((level) => {
    document.querySelector("#levelFilter").innerHTML += `<option value="${level}">${level}</option>`;
  });
  seasons.forEach((season) => {
    if (categoryPlaces.filter((place) => matchesSeason(place, season)).length > 0) document.querySelector("#seasonFilter").innerHTML += `<option value="${season}">${season}</option>`;
  });
}

function updateList() {
  let list = categoryPlaces;

  // 1. Filter by type
  const chosenType = typeSelect.value;
  if (chosenType !== "all") {
    list = list.filter((place) => place.type === chosenType);
  }
  const level = document.querySelector("#levelFilter").value;
  if (level !== "all") list = list.filter((place) => place.level === level);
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

if (modal && cardContainer) {
  cardContainer.addEventListener("click", (event) => {
    if (!event.target.classList.contains("details-btn")) {
      return;
    }
    lastButton = event.target;
    const id = Number(event.target.dataset.id);
    const place = places.find((item) => item.id === id);

    modal.innerHTML = `
      <button class="close-btn" aria-label="Close details">✕</button>
      <img src="${place.image}" alt="${place.alt}" width="400" height="250">
      <h2>${place.name}</h2>
      <p><strong>Type:</strong> ${place.type}</p>
      <p><strong>Level / price:</strong> ${place.level}</p>
      <p><strong>Best season:</strong> ${place.season}</p>
      <p>${place.description}</p>`;
    modal.showModal();

    modal.querySelector(".close-btn").addEventListener("click", () => {
      modal.close();
    });
  });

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
      <p>${place.description}</p>`;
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
    formMessage.textContent = "Thanks! " + placeName + " was saved in this browser.";
    form.reset();
    showSuggestions();
  });
}
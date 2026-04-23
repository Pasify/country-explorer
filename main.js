"use strict";

let displayCount = 12;
let allCountries = []; // full dataset from API
let currentFiltered = []; // current filtered view

// ── Helpers ──────────────────────────────────────────────────────────────────

async function fetchData() {
  try {
    const response = await fetch("http://localhost:3000/countries");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    allCountries = data;
    currentFiltered = [...data];
    populateCountryCards(currentFiltered);
  } catch (error) {
    console.error("Error fetching countries data:", error);
    displayMessage("Failed to load countries. Please try again.");
  }
}

function displayMessage(message) {
  document.getElementById("country-cards-container").innerHTML =
    `<p id="error-message">${message}</p>`;
  document.getElementById("show-more-btn").style.display = "none";
}

function getFormattedCurrencies(currencies) {
  if (!currencies) return "N/A";
  const codes = Object.keys(currencies);
  if (codes.length === 0) return "N/A";
  return codes.map((code) => currencies[code].name || "N/A").join(", ");
}

function getFormattedLanguage(languages) {
  if (!languages) return "N/A";
  const codes = Object.keys(languages);
  if (codes.length === 0) return "N/A";
  return codes
    .map((code) => {
      const lang = languages[code];
      // some countries return language as object, others as string
      return typeof lang === "string" ? lang : lang.name || "N/A";
    })
    .join(", ");
}

// ── Filtering ─────────────────────────────────────────────────────────────────

function filterData() {
  const nameInput = document.getElementById("search-input").value.trim();
  const regionFilter = document.getElementById("region-select").value;
  const populationInput = document
    .getElementById("population-input")
    .value.trim();

  // Validation
  const nameRegex = /^[a-zA-Z ,\-]*$/;
  if (!nameRegex.test(nameInput)) {
    displayMessage("Enter valid Country Name.");
    return;
  }
  if (populationInput !== "" && Number(populationInput) > 1_500_000_000) {
    displayMessage("Country's population cannot be greater than 1.5 billion.");
    return;
  }

  // Filter from full API dataset — not local data.js
  currentFiltered = allCountries.filter((country) => {
    const matchesName =
      nameInput === "" ||
      country.name.official.toLowerCase().includes(nameInput.toLowerCase()) ||
      country.name.common.toLowerCase().includes(nameInput.toLowerCase());

    const matchesRegion =
      regionFilter === "" ||
      regionFilter === "All Regions" ||
      country.region === regionFilter;

    const matchesPopulation =
      populationInput === "" || country.population >= Number(populationInput);

    return matchesName && matchesRegion && matchesPopulation;
  });

  displayCount = 12; // reset on every new filter

  if (currentFiltered.length === 0) {
    displayMessage("No country found matching the search criteria.");
  } else {
    populateCountryCards(currentFiltered);
  }
}

// ── Show More ─────────────────────────────────────────────────────────────────

function showMoreHandler() {
  displayCount += 10;
  populateCountryCards(currentFiltered);
}

// ── Card Navigation ───────────────────────────────────────────────────────────

function countryCardHandler(country) {
  const queryString =
    "?name=" +
    encodeURIComponent(country.name.official) +
    "&flag=" +
    encodeURIComponent(country.flags.svg) +
    "&population=" +
    country.population +
    "&region=" +
    country.region +
    "&subRegion=" +
    encodeURIComponent(country.subregion || "N/A") +
    "&capital=" +
    encodeURIComponent(country.capital ? country.capital.join(", ") : "N/A") +
    "&currencies=" +
    encodeURIComponent(getFormattedCurrencies(country.currencies)) +
    "&languages=" +
    encodeURIComponent(getFormattedLanguage(country.languages));

  window.location.href = "details.html" + queryString;
}

// ── Render Cards ──────────────────────────────────────────────────────────────

function populateCountryCards(countries) {
  const container = document.getElementById("country-cards-container");
  const showMoreBtn = document.getElementById("show-more-btn");
  container.innerHTML = "";

  countries.slice(0, displayCount).forEach((country) => {
    const template = `
      <div class="country-card" style="cursor:pointer;">
        <div class="country-flag-container">
          <img src="${country.flags.png}" alt="Flag of ${country.name.official}" class="country-flag">
        </div>
        <h2>${country.name.official}</h2>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", template);
    container.lastElementChild.addEventListener("click", () =>
      countryCardHandler(country),
    );
  });

  showMoreBtn.style.display =
    displayCount >= countries.length ? "none" : "block";
}

// ── Event Listeners ───────────────────────────────────────────────────────────

document.getElementById("search-input").addEventListener("input", filterData);
document.getElementById("region-select").addEventListener("change", filterData);
document
  .getElementById("population-input")
  .addEventListener("input", filterData);
document
  .getElementById("show-more-btn")
  .addEventListener("click", showMoreHandler);

// ── Initial Load ──────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", fetchData);

"use strict";

// Extract and decode all values from the query string
const params = new URLSearchParams(window.location.search);

function getParam(key) {
  const raw = params.get(key);
  return raw ? decodeURIComponent(raw) : "N/A";
}

const countryName = getParam("name");
const flag = getParam("flag");
const population = getParam("population");
const region = getParam("region");
const subRegion = getParam("subRegion");
const capital = getParam("capital");
const currencies = getParam("currencies");
const languages = getParam("languages");

// Populate the page
document.getElementById("country-name").textContent = countryName;

const flagImg = document.getElementById("country-flag");
flagImg.src = flag;
flagImg.alt = `Flag of ${countryName}`;

document.getElementById("population").textContent =
  population !== "N/A" ? Number(population).toLocaleString() : "N/A";

document.getElementById("region").textContent = region;
document.getElementById("sub-region").textContent = subRegion;
document.getElementById("capital").textContent = capital;
document.getElementById("currencies").textContent = currencies;
document.getElementById("languages").textContent = languages;

// Back button navigates to the previous page
document.getElementById("back-btn").addEventListener("click", () => {
  window.location.href = "index.html";
});

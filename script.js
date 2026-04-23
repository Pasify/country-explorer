"use strict";
// import { data as countryData } from "./data.js";

async function fetchData() {
  try {
    const response = await fetch("http://localhost:3000/countries");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(`fetched data is: ${data}`);
    populateCountryCards(data);
  } catch (error) {
    console.error("Error fetching countries data:", error);
    throw error;
  }
}
await fetchData();
function filterData() {
  const searchInput = document.getElementById("search-input").value.trim();
  const regionFilter = document.getElementById("region-select").value;
  const populationInput = document
    .getElementById("population-input")
    .value.trim();
  let countryCardsContainer = document.getElementById(
    "country-cards-container",
  );

  function validateInputs(nameInput, populationInput) {
    const regex = new RegExp(/^[a-zA-Z -]*$/);
    if (!regex.test(nameInput)) {
      return `enter a valid country name`;
    }
    if (populationInput !== "" && Number(populationInput) > 1500_000_000) {
      return `Country Population cannot be greater than 1.5 billion`;
    }
    return null;
  }

  function displayMessage(message) {
    countryCardsContainer.innerHTML = `<p id='error-message'>${message} </p>`;
  }

  const validationError = validateInputs(searchInput, populationInput);

  if (validationError) {
    displayMessage(validationError);
    return;
  }

  const filtered = countryData.filter((country) => {
    const matchesName =
      searchInput === "" ||
      country.name.official.toLowerCase().includes(searchInput.toLowerCase());
    const matchesRegion =
      regionFilter === "All Region" || country.region === regionFilter;
    const matchesPopulation =
      populationInput === "" || country.population <= Number(populationInput);
    return matchesName && matchesRegion && matchesPopulation;
  });

  if (filtered.length === 0) {
    displayMessage(
      "No countries found matching the search criteria. Please adjust your filters and try again.",
    );
  } else {
    populateCountryCards(filtered);
  }
}
function populateCountryCards(countries = [...countryData]) {
  let countryCardsContainer = document.getElementById(
    "country-cards-container",
  );
  let loopCounter = 0;
  countryCardsContainer.innerHTML = "";

  if (countries.length === 0) {
    countryCardsContainer.innerHTML =
      "<p id='error-message'>No countries found matching the search criteria. </p>";
    return;
  } else {
    countries.forEach((country) => {
      if (loopCounter >= 12) return;
      loopCounter++;
      let template = `
      <div class="country-card">
            <div class="country-flag-container" >
                <img src="${country.flags.png}" alt="Flag of ${
                  country.name.official
                }" class="country-flag">
            </div>
            
            <h2>${country.name.official}</h2>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <p><strong>Capital:</strong> ${
              country.capital ? country.capital : "N/A"
            }</p>
        </div>
        `;
      countryCardsContainer.insertAdjacentHTML("beforeend", template);
    });
  }
}
document.getElementById("search-input").addEventListener("input", filterData);
document.getElementById("region-select").addEventListener("change", filterData);
document
  .getElementById("population-input")
  .addEventListener("input", filterData);

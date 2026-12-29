
const searchInput = document.getElementById("searchInput");
const continentFilter = document.getElementById("continentFilter");
const countryContainer = document.getElementById("countryContainer");
const statusText = document.getElementById("status");
const detailsSection = document.getElementById("detailsSection");
const resetBtn = document.getElementById("resetBtn");

let countries = [];

async function loadCountries() {
    try {
        const response = await fetch("./countries.json");

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        countries = await response.json();

        statusText.textContent = "Enter a country name to search.";
    } catch (error) {
        statusText.textContent = "Unable to load country data.";
        console.error(error);
    }
}

function searchCountry() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedContinent = continentFilter.value;

    countryContainer.innerHTML = "";
    detailsSection.style.display = "none";

    if (searchValue === "") {
        statusText.textContent = "Please enter a country name.";
        return;
    }

    const results = countries.filter(country => {
        const matchesName =
            country.name.toLowerCase().includes(searchValue) ||
            country.capital.toLowerCase().includes(searchValue);

        const matchesContinent =
            selectedContinent === "All" ||
            country.continent === selectedContinent;

        return matchesName && matchesContinent;
    });

    if (results.length === 0) {
        statusText.textContent = "No countries found.";
        return;
    }

    statusText.textContent = `${results.length} result(s) found.`;

    results.forEach(country => {
        const card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = `
            <div class="flag">${country.flag}</div>
            <h2>${country.name}</h2>
            <p>Capital: ${country.capital}</p>
            <p>Continent: ${country.continent}</p>
            <button class="view-btn">View Details</button>
        `;

       card.querySelector("button").addEventListener("click", () => {
    window.open(
        "https://github.com/sgjenileya-cloud/World-country-finder",
        "_blank"
    );
});

        countryContainer.appendChild(card);
    });
}

function showDetails(country) {
    detailsSection.innerHTML = `
        <div class="details-flag">${country.flag}</div>
        <h2>${country.name}</h2>
        <p><b>Capital:</b> ${country.capital}</p>
        <p><b>Continent:</b> ${country.continent}</p>
        <p><b>Population:</b> ${country.population}</p>
        <p><b>Area:</b> ${country.area}</p>
        <p><b>Currency:</b> ${country.currency}</p>
        <p><b>Language:</b> ${country.language}</p>
        <p><b>Description:</b> ${country.description}</p>
    `;

    detailsSection.style.display = "block";
}

searchInput.addEventListener("input", searchCountry);
continentFilter.addEventListener("change", searchCountry);

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    continentFilter.value = "All";
    countryContainer.innerHTML = "";
    detailsSection.style.display = "none";
    statusText.textContent = "Enter a country name to search.";
});

loadCountries();

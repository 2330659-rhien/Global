
// =====================================
// GLOBEVIEW - COUNTRY EXPLORER
// REST COUNTRIES API V5
// =====================================


// API CONFIGURATION

var API_KEY = "rc_live_23799e2075b04cda8a11704621c39fec";

var countryAPI = "https://api.restcountries.com/countries/v5";


// HTML ELEMENTS

var searchForm = document.getElementById("searchForm");
var searchInput = document.getElementById("searchInput");
var searchButton = document.getElementById("searchButton");

var countryContainer = document.getElementById("countryContainer");
var message = document.getElementById("message");
var resultCount = document.getElementById("resultCount");


// =====================================
// SEARCH FORM
// =====================================

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var countryName = searchInput.value.trim();

    if (countryName === "") {

        showMessage("Please enter a country name!", true);
        return;

    }

    searchCountry(countryName);

});


// QUICK SEARCH

var quickButtons = document.querySelectorAll(".quick-search");

quickButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var countryName = button.getAttribute("data-country");

        searchInput.value = countryName;

        searchCountry(countryName);

    });

});


// =====================================
// FETCH COUNTRY DATA
// =====================================

async function searchCountry(countryName) {

    countryContainer.innerHTML = "";

    showMessage("Loading country information...");

    resultCount.textContent = "Searching...";

    searchButton.disabled = true;

    try {

        var url = countryAPI +
            "/name?q=" +
            encodeURIComponent(countryName) +
            "&limit=25";

        var response = await fetch(url, {

            method: "GET",

            headers: {
                "Authorization": "Bearer " + API_KEY,
                "Accept": "application/json"
            }

        });


        var result = await response.json();


        // CHECK API ERROR

        if (!response.ok) {

            var errorText = result.errors &&
                result.errors.length > 0
                ? result.errors[0].message
                : "API request failed.";

            throw new Error(
                "HTTP " + response.status + ": " + errorText
            );

        }


        // GET COUNTRY ARRAY

        var countries = result.data.objects;


        // EXACT NAME MATCH FIRST

        var exactMatches = countries.filter(function(country) {

            return country.names.common.toLowerCase() ===
                countryName.toLowerCase();

        });


        if (exactMatches.length > 0) {

            countries = exactMatches;

        }


        if (!countries || countries.length === 0) {

            throw new Error("Country not found!");

        }


        // DISPLAY RESULTS

        resultCount.textContent =
            countries.length + " country result(s) found";

        showMessage("Country information loaded successfully!");

        countries.forEach(function(country) {

            createCountryCard(country);

        });

    }

    catch(error) {

        console.error("API ERROR:", error);

        showMessage(error.message, true);

        resultCount.textContent = "No results";

    }

    finally {

        searchButton.disabled = false;

    }

}


// =====================================
// CREATE COUNTRY CARD
// =====================================

function createCountryCard(country) {


    // COUNTRY INFORMATION

    var name = country.names &&
        country.names.common
        ? country.names.common
        : "Not Available";


    var officialName = country.names &&
        country.names.official
        ? country.names.official
        : "Not Available";


    var capital = country.capitals &&
        country.capitals.length > 0
        ? country.capitals.map(function(item) {
            return item.name;
        }).join(", ")
        : "Not Available";


    var population = country.population
        ? country.population.toLocaleString()
        : "Not Available";


    var region = country.region || "Not Available";

    var subregion = country.subregion || "Not Available";


    var area = country.area &&
        country.area.kilometers
        ? country.area.kilometers.toLocaleString() + " km²"
        : "Not Available";


    var flag = country.flag &&
        country.flag.url_png
        ? country.flag.url_png
        : "";


    var flagEmoji = country.flag &&
        country.flag.emoji
        ? country.flag.emoji
        : "🌍";


    var currency = getCurrency(country.currencies);

    var languages = getLanguages(country.languages);


    // CREATE COUNTRY CARD

    var card = document.createElement("div");

    card.className = "country-card";


    // CARD HEADER

    var head = document.createElement("div");

    head.className = "card-head";


    var flagImage = document.createElement("div");

    if (flag) {

        var image = document.createElement("img");

        image.className = "flag";

        image.src = flag;

        image.alt = name + " Flag";

        image.loading = "lazy";

        flagImage.appendChild(image);

    } else {

        flagImage.textContent = flagEmoji;

        flagImage.style.fontSize = "45px";

    }


    var titleArea = document.createElement("div");


    var title = document.createElement("h3");

    title.className = "country-name";

    title.textContent = name;


    var nativeName = document.createElement("p");

    nativeName.className = "native-name";

    nativeName.textContent = officialName;


    titleArea.appendChild(title);

    titleArea.appendChild(nativeName);


    head.appendChild(flagImage);

    head.appendChild(titleArea);


    // COUNTRY DETAILS

    var details = document.createElement("div");

    details.className = "details";


    addDetail(details, "CAPITAL", capital);

    addDetail(details, "POPULATION", population);

    addDetail(details, "REGION", region);

    addDetail(details, "SUBREGION", subregion);

    addDetail(details, "AREA", area);

    addDetail(details, "CURRENCY", currency);

    addDetail(details, "LANGUAGES", languages);


    // MORE DETAILS BUTTON

    var moreArea = document.createElement("div");

    moreArea.className = "more-area";


    var moreButton = document.createElement("button");

    moreButton.className = "more-button";

    moreButton.textContent = "More Details +";


    // EXTRA INFORMATION

    var extraDetails = document.createElement("div");

    extraDetails.className = "extra-details";

    extraDetails.hidden = true;


    // EXTRA COUNTRY INFORMATION

    var continents = country.continents
        ? country.continents.join(", ")
        : "Not Available";


    var timezones = country.timezones
        ? country.timezones.join(", ")
        : "Not Available";


    var callingCodes = country.calling_codes
        ? country.calling_codes.join(", ")
        : "Not Available";


    var borders = country.borders &&
        country.borders.length > 0
        ? country.borders.join(", ")
        : "No land borders";


    var drivingSide = country.cars &&
        country.cars.driving_side
        ? country.cars.driving_side
        : "Not Available";


    var startWeek = country.date &&
        country.date.start_of_week
        ? country.date.start_of_week
        : "Not Available";


    var landlocked = country.landlocked === true
        ? "Yes"
        : country.landlocked === false
        ? "No"
        : "Not Available";


    // ADD EXTRA DETAILS SAFELY

    addDetail(extraDetails, "CONTINENT", continents);

    addDetail(extraDetails, "TIME ZONES", timezones);

    addDetail(extraDetails, "CALLING CODE", callingCodes);

    addDetail(extraDetails, "BORDER COUNTRIES", borders);

    addDetail(extraDetails, "DRIVING SIDE", drivingSide);

    addDetail(extraDetails, "START OF WEEK", startWeek);

    addDetail(extraDetails, "LANDLOCKED", landlocked);


    // TOGGLE MORE DETAILS

    moreButton.addEventListener("click", function() {

        if (extraDetails.hidden) {

            extraDetails.hidden = false;

            moreButton.textContent = "Hide Details −";

        }

        else {

            extraDetails.hidden = true;

            moreButton.textContent = "More Details +";

        }

    });


    moreArea.appendChild(moreButton);

    moreArea.appendChild(extraDetails);


    // ADD EVERYTHING TO CARD

    card.appendChild(head);

    card.appendChild(details);

    card.appendChild(moreArea);


    // SHOW CARD

    countryContainer.appendChild(card);

}


// =====================================
// ADD DETAIL FUNCTION
// =====================================

function addDetail(parent, label, value) {

    var detail = document.createElement("div");

    detail.className = "detail";


    var small = document.createElement("small");

    small.textContent = label;


    var strong = document.createElement("strong");

    strong.textContent = value || "Not Available";


    detail.appendChild(small);

    detail.appendChild(strong);


    parent.appendChild(detail);

}


// =====================================
// GET CURRENCY
// =====================================

function getCurrency(currencies) {

    if (!currencies) {

        return "Not Available";

    }

    var currencyList = Object.values(currencies);

    var result = currencyList.map(function(item) {

        var currencyName = item.name || "Unknown";

        var currencySymbol = item.symbol || "";

        return currencyName + " " + currencySymbol;

    });

    return result.join(", ");

}


// =====================================
// GET LANGUAGES
// =====================================

function getLanguages(languages) {

    if (!languages || languages.length === 0) {

        return "Not Available";

    }

    var result = languages.map(function(item) {

        return item.english_name || item.native_name || "Unknown";

    });

    return result.join(", ");

}


// =====================================
// SHOW MESSAGE
// =====================================

function showMessage(text, isError) {

    message.textContent = text;

    message.className = isError
        ? "message error"
        : "message";

}

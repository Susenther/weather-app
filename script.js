const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const recentSearches = document.getElementById('recentSearches');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const windSpeed = document.getElementById('windSpeed');
const weather = document.getElementById('weather');
const forecast = document.getElementById('forecast');

searchButton.addEventListener("click" , function() {
    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "please enter a city name";
        return;
    }
    error.textContent = "";
    console.log(city);
});

async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    const response = await fetch(url);
    if(!response.ok){
        throw new Error('failed to fetch coordinates');
    }
    const data = await response.json();
    if(!data.results || data.results.length == 0){
        throw new Error("city not found");
    }
    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;
    return { latitude, longitude };
}
getCoordinates("Madurai").then((coordinates) => {
    console.log(coordinates);
});



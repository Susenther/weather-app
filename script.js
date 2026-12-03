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

searchButton.addEventListener("click" , async function() {
    const city = cityInput.value.trim();

    if (city === "") {
        error.textContent = "please enter a city name";
        return;
    }
    error.textContent = "";
    loading.textContent = "Loading..";
    try {
        const coordinates = await getCoordinates(city);
        const data = await getWeather(coordinates.latitude, coordinates.longitude);
        cityName.textContent = city;
        temperature.textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m}`;
        windSpeed.textContent = `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`;
        weather.textContent = getWeatherDescription(data.current.weather_code);
        console.log(data);
    } catch (err) {
        error.textContent = "an error occured";
        console.error(err);
    }finally{
        loading.textContent = "";
    }
   
});

function getWeatherDescription(code){
    const descriptions = {
	"0": "Clear sky",
	"1": "Mainly clear",
	"2": "Partly cloudy",
	"3": "Overcast",
	"45": "Fog",
	"48": "Depositing rime fog",
	"51": "Light drizzle",
	"53": "Moderate drizzle",
	"55": "Dense drizzle",
	"56": "Light freezing drizzle",
	"57": "Dense freezing drizzle",
	"61": "Slight rain",
	"63": "Moderate rain",
	"65": "Heavy rain",
	"66": "Light freezing rain",
	"67": "Heavy freezing rain",
	"71": "Slight snowfall",
	"73": "Moderate snowfall",
	"75": "Heavy snowfall",
	"77": "Snow grains",
	"80": "Slight rain showers",
	"81": "Moderate rain showers",
	"82": "Violent rain showers",
	"85": "Slight snow showers",
	"86": "Heavy snow showers",
	"95": "Thunderstorm",
	"96": "Thunderstorm with slight hail",
	"97": "Heavy thunderstorm",
	"99": "Thunderstorm with heavy hail"
}
    return descriptions[code] || "unknown weather code";
}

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

async function getWeather(latitude, longitude){
     const url =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`;
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("Failed to fetch the data");
        }
        const data = await response.json();
        return data;
}



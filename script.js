const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherResult");
const cityNameText = document.getElementById("cityName");
const temperatureText = document.getElementById("temperature");
const conditionText = document.getElementById("condition");

// Get city -> Convert to coordinates -> Get weather
async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  // 1. Convert city to latitude/longitude using Open-Meteo geocoding
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
  const geoRes = await fetch(geoURL);
  const geoData = await geoRes.json();

  if (!geoData.results) {
    cityNameText.textContent = "City not found";
    weatherCard.classList.remove("hidden");
    return;
  }

  const { latitude, longitude, name } = geoData.results[0];

  // 2. Get weather data
  const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const weatherRes = await fetch(weatherURL);
  const weatherData = await weatherRes.json();

  const temp = weatherData.current_weather.temperature;
  const wind = weatherData.current_weather.windspeed;

  // Display
  cityNameText.textContent = name;
  temperatureText.textContent = `${temp}°C`;
  conditionText.textContent = `Wind: ${wind} km/h`;

  weatherCard.classList.remove("hidden");
}

searchBtn.addEventListener("click", getWeather);

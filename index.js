const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const weatherMain = document.getElementById("weatherMain");
const tempEl = document.getElementById("temp");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");
const minTempEl = document.getElementById("minTemp");
const maxTempEl = document.getElementById("maxTemp");

const API_KEY = '8d3d061ac0a70a3c7169c5cd33ce6c23';

const toCelsius = (k) => Math.round(k - 273.15);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
  )
    .then((res) => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then((data) => {
      cityName.textContent = data.name;
      weatherMain.textContent =
        `${data.weather[0].main} - ${data.weather[0].description}`;

      tempEl.textContent = `${toCelsius(data.main.temp)} °C`;
      windEl.textContent = data.wind.speed;
      humidityEl.textContent = data.main.humidity;
      minTempEl.textContent = toCelsius(data.main.temp_min);
      maxTempEl.textContent = toCelsius(data.main.temp_max);
    })
    .catch(() => {
      alert("City not found");
    });
});

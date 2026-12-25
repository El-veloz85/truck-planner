const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const button = document.getElementById("forecast-btn");

async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
  console.log(url);

  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  const forecastList = document.getElementById("results");
  forecastList.textContent = "";

  for (let i = 0; i < data.daily.time.length; i++) {
    const row = document.createElement("li");
    row.textContent = `${data.daily.time[i]}: high ${data.daily.temperature_2m_max[i]}°F, ${data.daily.precipitation_probability_max[i]}% chance of rain`;
    forecastList.appendChild(row);
  }
}

button.addEventListener("click", getForecast);

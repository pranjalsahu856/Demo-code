const weatherApi = {
  key: "8156d8145ac7014d30034ab73407dc06",
  baseUrl: "https://api.openweathermap.org/data/2.5/weather",
};
const txtInput = document.getElementById("input-box");
const btnWeather = document.getElementById("button");

const hTemp = document.getElementById("temp");
const hCity = document.getElementById("city");

const divWeatherBody = document.getElementById("weather-body");
const divErrorMessage = document.getElementById("error-message");

const pDate = document.getElementById("date");
const pMinMax = document.getElementById("min-max");
const pWeather = document.getElementById("weather");
const pHumidity = document.getElementById("humidity");
const pWind = document.getElementById("wind");
const pPressure = document.getElementById("pressure");

txtInput.addEventListener("keypress", async (event) => {
  if (event.key === "Enter") {
    await getWeatherReport(event.target.value);
  }
});
btnWeather.addEventListener("click", async () => {
  await getWeatherReport(txtInput.value);
});
let lat,lon;
navigator.geolocation.getCurrentPosition(
  (position) => {
    lat = position.coords.latitude;
    lon = position.coords.longitude;
    getCurrentLocationWeather();
  },
  (error) => {
    divErrorMessage.classList.remove("d-none");
    divWeatherBody.classList.add("d-none");
    clearWeatherDisplay();
    
  }
);
async function getCurrentLocationWeather() {
  try {
    const response = await fetch(
      `${weatherApi.baseUrl}?lat=${lat}&lon=${lon}&appid=${weatherApi.key}&units=metric`
    );
    if(!response.ok){
      throw new Error("City not Found");
    }
    const data = await response.json();
    showWeatherReport(data);
    divErrorMessage.classList.add("d-none");
    divWeatherBody.classList.remove("d-none");
  } catch (error) {
    divErrorMessage.classList.remove("d-none");
    divWeatherBody.classList.add("d-none");
    clearWeatherDisplay();
  }
}
async function getWeatherReport(city) {
  try {
    const response = await fetch(
      `${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric`
    );
    if (!response.ok) {
      throw new Error("City not Found");
    }
    const data = await response.json();
    showWeatherReport(data);
    divErrorMessage.classList.add("d-none");
    divWeatherBody.classList.remove("d-none");
  } catch (error) {
    divErrorMessage.classList.remove("d-none");
    divWeatherBody.classList.add("d-none");
    clearWeatherDisplay();
  }
}
function showWeatherReport(weather) {
  hCity.innerText = `${weather.name}, ${weather.sys.country}`;
  pDate.innerText = formateDate(new Date());
  hTemp.innerHTML = `${Math.round(weather.main.temp)} &deg;C`;
  pMinMax.innerHTML = `${Math.floor(
    weather.main.temp_min
  )} &deg;C(min)/${Math.ceil(weather.main.temp_max)} &deg;C(max)`;
  pWeather.innerText = `${weather.weather[0].main}`;
  pHumidity.innerText = `${weather.main.humidity}`;
  pWind.innerText = `${weather.wind.speed} Kmph`;
  pPressure.innerText = `${weather.main.pressure} hPa`;
  updateBackground(weather.weather[0].main);
}
function formateDate(date) {
  const obj = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  return date.toLocaleDateString(undefined, obj);
}
function updateBackground(weatherType) {
  const background = {
    Clear: "Images/clear.jpeg",
    Clouds: "Images/clouds.jpeg",
    Rain: "Images/rain.jpeg",
    Haze: "Images/clouds.jpeg",
    Thunderstorm: "Images/thunder.jpeg",
    Sunny: "Images/sunny.jpeg",
    Snow: "Images/snow.jpeg",
  };
  document.body.style.backgroundImage = `url(${
    background[weatherType] || "Images/clear.jpeg"
  })`;
}
function clearWeatherDisplay() {
  hCity.innerText = "";
  pDate.innerText = "";
  hTemp.innerText = "";
  pMinMax.innerText = "";
  pWeather.innerText = "";
  pHumidity.innerText = "";
  pWind.innerText = "";
  pPressure.innerText = "";
}


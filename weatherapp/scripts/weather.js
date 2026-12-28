const API_KEY = "54d1cdf168c5d7566ce06b5b3f9aa7fa";

const iconElement = document.querySelector(".weather-icon img");
const locationIcon = document.querySelector(".location-icon");
const tempElement = document.querySelector(".temperature-value p");
const descElement = document.querySelector(".temperature-description p");
const locationElement = document.querySelector(".location p");
const notificationElement = document.querySelector(".notification");
const input = document.getElementById("search");

function showNotification(message) {
    notificationElement.innerHTML = `<p>${message}</p>`;
    notificationElement.style.display = "block";
}

function clearNotification() {
    notificationElement.innerHTML = "";
    notificationElement.style.display = "none";
}

function renderWeather(data) {
    clearNotification();
    const temp = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const cityName = `${data.name}, ${data.sys.country}`;

    tempElement.innerHTML = `${temp}<span>°C</span>`;
    descElement.textContent = description;
    locationElement.textContent = cityName;
    iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

async function fetchWeatherByCoords(lat, lon) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Unable to fetch weather");
        renderWeather(data);
    } catch (err) {
        showNotification(err.message);
    }
}

async function fetchWeatherByCity(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "City not found");
        renderWeather(data);
    } catch (err) {
        showNotification(err.message);
    }
}

function requestCurrentLocation() {
    if (!navigator.geolocation) {
        showNotification("Geolocation is not supported. Enter a city name above.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherByCoords(latitude, longitude);
        },
        () => {
            showNotification("Location access denied. Enter a city name and press Enter.");
            input.focus();
        }
    );
}

window.addEventListener("load", () => {
    const shareLocation = confirm("Would you like to share location?");
    if (shareLocation) {
        requestCurrentLocation();
    } else {
        showNotification("Enter a city and press Enter.");
        input.focus();
    }
});

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        const city = input.value.trim();
        if (city) {
            fetchWeatherByCity(city);
        }
    }
});

locationIcon.addEventListener("click", requestCurrentLocation);
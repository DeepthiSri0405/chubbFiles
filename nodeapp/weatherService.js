export async function getWeather(location, apiKey) {
  const URL =
    typeof location === "string"
      ? `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`
      : `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${apiKey}&units=metric`;

  const response = await fetch(URL);
  if (!response.ok) {
    throw new Error(`unable to fetch weather (${response.status})`);
  }
  return await response.json();
}
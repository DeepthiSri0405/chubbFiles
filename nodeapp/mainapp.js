import { getWeather } from './weatherService.js';

const TOKEN = 'a1e3e4a72d995c';
const weatherToken = 'b3aaa0b3323c0baab93aff38f75b44cb';

async function detectLocation() {
  try {
    const response = await fetch(`https://ipinfo.io/json?token=${TOKEN}`);
    if (!response.ok) {
      throw new Error(`unable to fetch location (${response.status})`);
    }
    const data = await response.json();
    console.log('\n User Location Details');
    console.log('City : ', data.city);
    return { city: data.city, loc: data.loc, region: data.region };
  } catch (error) {
    console.log('Error ', error.message);
    return null;
  }
}

async function main() {
  const location = await detectLocation();
  if (!location) return;

  try {
    let weather;
    if (location.loc) {
      const [lat, lon] = location.loc.split(',');
      weather = await getWeather({ lat, lon }, weatherToken);
    } else {
      const cleanCity = (location.city || location.region || 'Hyderabad')
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '');
      weather = await getWeather(cleanCity, weatherToken);
    }

    console.log('\n Weather Report');
    console.log('City : ', weather.name);
    console.log('Temp : ', weather.main.temp, '.C');
    console.log('Humidity : ', weather.main.humidity, '%');
    console.log('Weather : ', weather.weather[0].description);
  } catch (error) {
    console.log('Weather Error:', error.message);
  }
}

main();
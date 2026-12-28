import readline from "node:readline";
import { getWeather } from "./weatherService.js";
import dotenv from 'dotenv'
dotenv.config()
const TOKEN=process.env.IPINFO_TOKEN
// const TOKEN = "212c3ddf7ae2bc";//importing using dotenv
const weatherToken = "b3aaa0b3323c0baab93aff38f75b44cb";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function getLocation() {
  const response = await fetch(`https://ipinfo.io/json?token=${TOKEN}`);
  if (!response.ok) {
    throw new Error(`unable to fetch location (${response.status})`);
  }
  return await response.json();
}

function printWeather(weather) {
  console.log("\n Weather Report");
  console.log("City : ", weather.name);
  console.log("Temp : ", weather.main.temp, "°C");
  console.log("Humidity : ", weather.main.humidity, "%");
  console.log("Weather : ", weather.weather[0].description);
}

async function main() {
  rl.question("Enter city name (or type auto): ", async (input) => {
    try {
      const userCity = input.trim();
      let weather;

      if (userCity.toLowerCase() === "auto") {
        const data = await getLocation();
        console.log("\n User Location Details");
        console.log("IP Address : ", data.ip);
        console.log("City : ", data.city);
        console.log("Country : ", data.country);

        if (data.loc) {
          const [lat, lon] = data.loc.split(",");
          weather = await getWeather({ lat, lon }, weatherToken);
        } else {
          const cleanCity = (data.city || data.region || "Hyderabad")
            .normalize("NFD")
            .replace(/\p{Diacritic}/gu, "");
          weather = await getWeather(cleanCity, weatherToken);
        }
      } else {
        if (!userCity) {
          console.log("Please enter a valid city name.");
          return;
        }
        weather = await getWeather(userCity, weatherToken);
      }

      printWeather(weather);
    } catch (error) {
      console.log("Error :", error.message);
    } finally {
      rl.close();
    }
  });
}

main();
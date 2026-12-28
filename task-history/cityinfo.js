
import dotenv from 'dotenv';
dotenv.config();

const TOKEN = process.env.IPINFO_TOKEN;

// AUTOMATIC LOCATION DETECTION
export async function getLocation() {

    const response = await fetch(
        `https://ipinfo.io/json?token=${TOKEN}`
    );

    if (!response.ok) {
        throw new Error("Unable to fetch current location");
    }

    const data = await response.json();

    return {
        ip: data.ip,
        city: data.city,
        region: data.region,
        country: data.country,
        postal: data.postal,
        coordinates: data.loc,
        timezone: data.timezone
    };
}


// MANUAL CITY SEARCH
export async function getCityInfo(city) {

    const url = "https://nominatim.openstreetmap.org/search?" +
        new URLSearchParams({
            q: city,
            format: "jsonv2",
            addressdetails: "1",
            limit: "1"
        });

    const response = await fetch(url, {
        headers: {
            "User-Agent": "SmartLocationFinder/1.0"
        }
    });

    if (!response.ok) {
        throw new Error("Unable to search city");
    }

    const data = await response.json();

    if (data.length === 0) {
        throw new Error("City not found");
    }

    const place = data[0];
    const address = place.address;

    // Get timezone using coordinates
    let timezone = "Not available";

    try {
        const timeResponse = await fetch(
            `https://www.timeapi.io/api/Time/current/coordinate?latitude=${place.lat}&longitude=${place.lon}`
        );

        if (timeResponse.ok) {
            const timeData = await timeResponse.json();
            timezone = timeData.timeZone || "Not available";
        }
    }
    catch (error) {
        console.log("Could not retrieve timezone");
    }

    return {
        city: address.city || address.town ||
              address.village || address.municipality || city,

        region: address.state || "Not available",

        country: address.country || "Not available",

        postal: address.postcode || "Not available",

        coordinates: `${place.lat}, ${place.lon}`,

        timezone: timezone
    };
}


// DISPLAY LOCATION DETAILS
export function displayLocation(data) {

    console.log("\n========== LOCATION DETAILS ==========");

    if (data.ip) {
        console.log("IP Address  :", data.ip);
    }

    console.log("City        :", data.city || "Not available");
    console.log("Region      :", data.region || "Not available");
    console.log("Country     :", data.country || "Not available");
    console.log("Postal Code :", data.postal || "Not available");
    console.log("Coordinates :", data.coordinates || "Not available");
    console.log("Timezone    :", data.timezone || "Not available");

    console.log("======================================\n");
}


import fs from 'node:fs/promises';

const FILE = './history.json';


// READ HISTORY FILE
async function readData() {

    try {
        const content = await fs.readFile(FILE, 'utf-8');
        return JSON.parse(content);
    }
    catch (error) {

        if (error.code === 'ENOENT') {
            return {
                searches: [],
                favourites: []
            };
        }

        throw error;
    }
}


// SAVE DATA
async function saveData(data) {

    await fs.writeFile(
        FILE,
        JSON.stringify(data, null, 4)
    );
}


// ADD SEARCH HISTORY
export async function addHistory(city) {

    const data = await readData();

    data.searches.push(city);

    await saveData(data);
}


// DISPLAY SEARCH HISTORY
export async function showHistory() {
    const data = await readData();

    console.log("\n========== SEARCH HISTORY ==========");

    if (data.searches.length === 0) {
        console.log("No search history available");
    }

    data.searches.forEach((city, index) => {
        console.log(`${index + 1}. ${city}`);
    });

    console.log("Total Searches:", data.searches.length);

    const uniqueCities = new Set(
        data.searches.map(city => city.toLowerCase())
    );

    console.log("Unique Cities:", uniqueCities.size);

    console.log("====================================\n");
}


// ADD FAVOURITE
export async function addFavourite(city) {

    const data = await readData();

    const exists = data.favourites.some(
        item => item.toLowerCase() === city.toLowerCase()
    );

    if (!exists) {
        data.favourites.push(city);
        await saveData(data);

        console.log(`${city} added to favourites`);
    }
    else {
        console.log(`${city} already in favourites`);
    }
}


// DISPLAY FAVOURITES
export async function showFavourite() {

    const data = await readData();

    console.log("\n========== FAVOURITE CITIES ==========");

    if (data.favourites.length === 0) {
        console.log("No favourite city found");
    }

    data.favourites.forEach((city, index) => {
        console.log(`${index + 1}. ${city}`);
    });

    console.log("======================================\n");
}

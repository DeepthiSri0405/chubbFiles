
import {
    getLocation,
    getCityInfo,
    displayLocation
} from './cityinfo.js';

import {
    addHistory,
    showHistory
} from './history.js';

import {
    showMenu,
    getInput,
    closeMenu
} from './menu.js';


async function startApp() {

    let running = true;

    try {

        while (running) {

            const choice = await showMenu();
            console.log("Your entered choice is:", choice);

            try {

                switch (choice) {

                    case '1': {

                        console.log("\nDetecting your location...");

                        const data = await getLocation();

                        displayLocation(data);

                        if (data.city) {
                            await addHistory(data.city);
                        }

                        break;
                    }


                    case '2': {

                        const city = (await getInput(
                            "Enter city name: "
                        )).trim();

                        if (city === "") {
                            console.log("City name cannot be empty");
                            break;
                        }

                        console.log("\nSearching location...");

                        const data = await getCityInfo(city);

                        displayLocation(data);

                        await addHistory(data.city);

                        break;
                    }


                    case '3': {

                      
    

    await showHistory();


    break;
                    }


                    case '4': {

                        console.log("\nThank you for using Smart Location Finder!");

                        running = false;

                        break;
                    }


                    default: {

                        console.log("Invalid choice. Please try again.");

                    }

                }

            }
            catch (error) {

                console.log("Error:", error.message);

            }

        }

    }
    finally {

        closeMenu();

    }
}

startApp();

"use strict";
// let flightNumber:string="AI202"
// let avialableSeats:number=45
// let isAvailable:boolean=true
Object.defineProperty(exports, "__esModule", { value: true });
const flightAPI_1 = require("./api/flightAPI");
// let airline="Air India"
// let ticketPrice=5500
// let destinations:string[]=[
//     "Pune","Mumbai","Delhi","Bangalore"
// ]
// let flightPrices:Array<number>=[4500,5500,6500]
// let flightRoutes:[string,string]=["pune","Delhi"]
// console.log(flightNumber);
// console.log(airline);
// console.log(destinations);
// console.log(flightRoutes);
async function startAirlineApp() {
    console.log("======star airline system=====\n");
    const response = await (0, flightAPI_1.getFlights)();
    if (!response.success) {
        console.log("unable to load flights");
        return;
    }
    const flights = response.data;
    console.log("available flights:\n");
    flights.forEach((flight) => {
        console.log(`${flight.flightNumber}| ${flight.airline} `);
    });
}
startAirlineApp();

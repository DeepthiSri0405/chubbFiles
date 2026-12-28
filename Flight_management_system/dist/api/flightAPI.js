"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchFlights = searchFlights;
exports.getFlights = getFlights;
const flights = [
    {
        flightNumber: "AI102",
        airline: "Air India",
        source: "Pune",
        destination: "Delhi",
        price: 5500,
        seats: 44,
    },
    {
        flightNumber: "6E202",
        airline: "Indigo",
        source: "Mumbai",
        destination: "Chennai",
        price: 4500,
        seats: 45,
    },
    {
        flightNumber: "UK303",
        airline: "Vistara",
        source: "Delhi",
        destination: "Bangalore",
        price: 6500,
        seats: 50,
    },
];
async function searchFlights(source, destination) {
    const response = await getFlights();
    const result = response.data.filter((flight) => flight.source.toLowerCase() === source.toLowerCase() && flight.destination.toLowerCase() === destination.toLowerCase());
    return {
        success: true,
        message: result.length > 0 ? "Flight found succesfully" : "No flights found",
        data: result,
    };
}
async function getFlights() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                message: "Flight loaded Sucessfully",
                data: flights,
            });
        }, 1000);
    });
}

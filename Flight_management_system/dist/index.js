"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const flightAPI_1 = require("./api/flightAPI");
const bookings_1 = require("./bookings");
const flightStatus_1 = require("./models/flightStatus");
const readline = __importStar(require("node:readline"));
async function startAirlineApp() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    console.log("====Searching Flight======");
    const source = await new Promise((resolve) => {
        rl.question("Enter source city: ", resolve);
    });
    const destination = await new Promise((resolve) => {
        rl.question("enter destination city: ", resolve);
    });
    rl.close();
    const response1 = await (0, flightAPI_1.searchFlights)(source.trim(), destination.trim());
    if (response1.data.length === 0) {
        console.log("no flights found");
        return;
    }
    response1.data.forEach((flight) => {
        console.log("Flight Number :", flight.flightNumber);
        console.log("Airline         :", flight.airline);
        console.log("Source          :", flight.source);
        console.log("Destination     :", flight.destination);
        console.log("Ticket Price    : ₹", flight.price);
        console.log("Available Seats :", flight.seats);
        console.log("--------------------------------");
    });
    console.log("\n===== Star  Airline SYSTEM =====\n");
    const response = await (0, flightAPI_1.getFlights)();
    if (!response.success) {
        console.log("Unable to load flights");
        return;
    }
    const flights = response.data;
    console.log("Available Flights:\n");
    flights.forEach((flight) => {
        console.log(`${flight.flightNumber} | ${flight.airline} | ` +
            `${flight.source} -> ${flight.destination} | ` +
            `₹${flight.price}`);
    });
    const selectedFlight = flights.find(flight => flight.source === "Pune" &&
        flight.destination === "Delhi");
    if (!selectedFlight) {
        console.log("Flight not found");
        return;
    }
    console.log("\nSelected Flight:", selectedFlight.flightNumber);
    const passenger = {
        passengerId: 101,
        name: "Rahul Sharma",
        age: 30,
        email: "rahul@gmail.com",
        passengerType: "Adults",
        passportNumber: "P123456"
    };
    const booking = new bookings_1.Booking("BK1001", passenger, selectedFlight.price);
    const finalFare = booking.calculateFare("Business");
    console.log("\nBooking Details:");
    booking.getBookingDetails();
    console.log("Selected Class: Business");
    console.log("Final Fare: ₹", finalFare);
    const status = flightStatus_1.FlightStatus.Scheduled;
    console.log("Flight Status:", status);
    console.log("\n===== BOOKING COMPLETED =====");
}
startAirlineApp();

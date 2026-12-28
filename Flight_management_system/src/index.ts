import { getFlights, searchFlights } from "./api/flightAPI";
import { Booking } from "./bookings";
import { FlightStatus } from "./models/flightStatus";
import * as readline from "node:readline";
import { Passenger, PassengerType } from "./models/passenger";
 
 async function startAirlineApp(): Promise<void> {

    const rl=readline.createInterface({
        input:process.stdin,
        output:process.stdout,

    });
    console.log("====1.Searching Flight======")
    const source=await new Promise<string>((resolve)=>{
        rl.question("Enter source city: ",resolve)
    });
    const destination=await new Promise<string>((resolve)=>{
        rl.question("enter destination city: ",resolve);
    });
    // rl.close();
    const response1=await searchFlights(source.trim(),destination.trim());
    if(response1.data.length===0){
        console.log("no flights found");
        return;
    }
    response1.data.forEach((flight)=>{
    console.log("Flight Number :",flight.flightNumber);
    console.log("Airline         :", flight.airline);
    console.log("Source          :", flight.source);
    console.log("Destination     :", flight.destination);
    console.log("Ticket Price    : ₹", flight.price);
    console.log("Available Seats :", flight.seats);
    console.log("--------------------------------")


    })

        console.log("====2.Passenger Registration======")

        const passengers:Passenger[]=[];
        function ask(question:string):Promise<string>{
            return new Promise((resolve)=>{
                rl.question(question,resolve);
            });
        }
      async function registerPassenger():Promise<void>{
        let age:number;
        while(true){
        age=Number(await ask("Enter passenger age:"));
        if(Number.isInteger(age)&& age>0 && age<=120){
            break;
        }
        console.log("invalid age! enter an age between 1 and 120")
        }
        const email=await ask("enter email:");
        let type:PassengerType;
        while(true){
            const input=await ask("enter passenger type(Adults/Child/Senior):")
            if(["Adults","Child","Senior"]).includes(input)){
                type=input as PassengerType;
                break;
            }
        }
      }

    console.log("\n===== Star  Airline SYSTEM =====\n");

 
    const response = await getFlights();

    if (!response.success) {

        console.log("Unable to load flights");

        return;
    }

    const flights = response.data;

 
    console.log("Available Flights:\n");

    flights.forEach((flight) => {

        console.log(
            `${flight.flightNumber} | ${flight.airline} | ` +
            `${flight.source} -> ${flight.destination} | ` +
            `₹${flight.price}`
        );

    });

 
    const selectedFlight = flights.find(
        flight =>
            flight.source === "Pune" &&
            flight.destination === "Delhi"
    );

    if (!selectedFlight) {

        console.log("Flight not found");

        return;
    }

    console.log("\nSelected Flight:", selectedFlight.flightNumber);

 
    const passenger: Passenger = {

        passengerId: 101,

        name: "Rahul Sharma",

        age: 30,

        email: "rahul@gmail.com",

        passengerType: "Adults",

        passportNumber: "P123456"
    };

 
    const booking = new Booking(
        "BK1001",
        passenger,
        selectedFlight.price
    );

 
    const finalFare = booking.calculateFare("Business");

    console.log("\nBooking Details:");

    booking.getBookingDetails();

    console.log("Selected Class: Business");

    console.log("Final Fare: ₹", finalFare);

 
    const status: FlightStatus = FlightStatus.Scheduled;

    console.log("Flight Status:", status);

    console.log("\n===== BOOKING COMPLETED =====");

}

startAirlineApp();
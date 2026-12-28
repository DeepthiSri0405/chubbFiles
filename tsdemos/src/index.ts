// let flightNumber:string="AI202"
// let avialableSeats:number=45
// let isAvailable:boolean=true

import { getFlights } from "./api/flightAPI";
import { PassengerBooking } from "./models/bookingTypes";
import { calculateFare, createBooking, getPassengerSummary, searchFlights } from "./services/flightService";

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


async function startAirlineApp():Promise<void>{
    console.log("======star airline system=====\n");
    const response=await getFlights()
    if(!response.success){
        console.log("unable to load flights");
        return;
    }
    const flights=response.data
    console.log("available flights:\n")
    flights.forEach((flight)=>{
        console.log(`${flight.flightNumber}| ${flight.airline} `)
    })


//1.search flight
console.log("----search flight by src->Dest----")
const matches=searchFlights(flights,{
    source:"Delhi",
    destination:"Bangalore"
})
console.log(matches)
const selectedFlight=matches[0]??response.data[0]
//creating confirmed booking seat
const confirmedBooking: PassengerBooking = {
    passengerId: 101,
    name: "Deepthi",
    age: 30,
    email: "deepthi@gmail.com",
    passengerType: "Adults",
    passportNumber: "PASS23PMN2209",
    bookingId: "BK3290",
    seatNumber: "1A",
    seatClass: "First",
  };
  //printing pass info
  console.log("\n ----passenger info----")
console.log(getPassengerSummary(confirmedBooking))

    //3.get booking details
    console.log("\n--- Booking Details ---");
    const booking = createBooking(confirmedBooking.bookingId, confirmedBooking,selectedFlight.price);
    booking.getBookingDetails();

    //4.calculate fares
    console.log("\n----calculate fares----")
    const finalFare=calculateFare(booking,confirmedBooking.seatClass)
    console.log(`${selectedFlight.flightNumber} | Seat ${confirmedBooking.seatNumber} (${confirmedBooking.seatClass}): ₹${finalFare}`)
}


startAirlineApp()
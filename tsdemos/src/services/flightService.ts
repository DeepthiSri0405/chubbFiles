import { Flight } from "../api/flightAPI";
import { SeatClass } from "../models/bookingTypes";
import { Passenger } from "../models/passenger";
import { Booking } from "../utils/booking";

export function getData<T>(data:T):T{
    return data
}
export interface ApiResponse<T>{
    success:boolean
    message:string
    data:T
}
// interface Flight{
//     flightNumber:string
//     source:string
//     destination:string
//     price:number
// }

export function searchFlights(
    flights:Flight[],
    criteria:{source?:string;destination?:string;flightNumber?:string}):Flight[]{
        return flights.filter((flight)=>{
        const matchNumber=criteria.flightNumber?flight.flightNumber.toLowerCase()===criteria.flightNumber.toLocaleLowerCase():true;
        const matchsource=criteria.source?flight.source.toLowerCase() === criteria.source.toLowerCase()
      : true;
      const matchDest = criteria.destination
      ? flight.destination.toLowerCase() === criteria.destination.toLowerCase()
      : true;
      return matchNumber&&matchsource&&matchDest;
        });
    }
    export function getPassengerSummary(passenger:Passenger):string{
        const passport=passenger.passportNumber??"Not provided";
        return `${passenger.name} (${passenger.passengerType}, Age: ${passenger.age}) | ${passenger.email} | Passport: ${passport}`
    }

export function createBooking(bookingId:string,passenger:Passenger,baseFare:number):Booking{
    return new Booking(bookingId,passenger,baseFare)
}

export function calculateFare(
    booking:Booking,
    seatClass:SeatClass
):number{
    return booking.calculateFare(seatClass);
}
type NewPassenger=Omit<Passenger,"passengerId"> //expect passenger id keep all properties..omit means that
type PassengerSummary=Pick<Passenger,"name"|"email">//pick both which u neeeeeeeeeeed
type PassengerUpdate=Partial<Passenger>//pick wt u need

const passenger:NewPassenger={
    name:"Amit",age:34,email:"amit@mail.com",passengerType:"Adults"
}

const summary:PassengerSummary={
    name:passenger.name,email:passenger.email
}
const passengerUpdate:PassengerUpdate={
    age:35
}

console.log(getData<NewPassenger>(passenger));
console.log(summary)
import { Passenger } from "./passenger"

export type SeatClass = "Economy" | "Business" | "First"

export type PaymentMethod= "UPI" | "CreditCard" | "DebitCard"

export type PassengerBooking =Passenger & {
    bookingId: string
    seatNumber: string
    seatClass: SeatClass
}

const booking: PassengerBooking={
    passengerId:101,
    name: "Sumit mehta",
    age:30,
    bookingId: "BK3290",
    email: "sumit@mail.com",
    passengerType:"Adults",
    seatClass:"First",
    seatNumber: "1A",
    passportNumber: "PASS23PMN2209"
}
console.log(booking);

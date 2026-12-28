"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
class Booking {
    bookingId;
    passenger;
    fare;
    constructor(bookingId, passenger, fare) {
        ((this.bookingId = bookingId),
            (this.passenger = passenger),
            (this.fare = fare));
    }
    getBookingDetails() {
        console.log("Booking ID : ", this.bookingId);
        console.log("Passenger : ", this.passenger.name);
        console.log("Fare : ", this.fare);
    }
    calculateFare(seatClass) {
        switch (seatClass) {
            case "Business":
                return this.fare * 2;
            case "First":
                return this.fare * 3;
            default:
                return this.fare;
        }
    }
}
exports.Booking = Booking;

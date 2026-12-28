export type PassengerType = "Adults" | "Child" | "Senior";

export interface Passenger {
  passengerId: number;
  name: string;
  age: number;
  email: string;
  passengerType: PassengerType;
  passportNumber?: string;
}
export interface ContactDetails {
  phone: string;
  email: string;
}

export interface RegisteredPassenger extends Passenger {
  frequestFlyerNumber?: string;
}

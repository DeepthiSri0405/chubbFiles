import { Passenger } from "../models/passenger";

export function getData<T>(data: T): T {
  return data;
}
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
interface Flight {
  flightNumber: string;
  source: string;
  destination: string;
  price: number;
}



type NewPassenger = Omit<Passenger, "passengerId">;

type PassengerSummary = Pick<Passenger, "name" | "email">;

type PassengerUpdate = Partial<Passenger>;

const passenger: NewPassenger = {
  name: "Amit",
  age: 34,
  email: "amit@mail.com",
  passengerType: "Adults",
};
const summary: PassengerSummary = {
  name: passenger.name,
  email: passenger.email,
};
const updatedPassenger: PassengerUpdate = {
  age: 35,
};


console.log(getData<NewPassenger>(passenger));
console.log(summary);
console.log(updatedPassenger);

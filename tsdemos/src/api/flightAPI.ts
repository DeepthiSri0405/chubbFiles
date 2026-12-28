import { ApiResponse } from "../services/flightService";

export interface Flight {
  flightNumber: string;
  airline: string;
  source: string;
  destination: string;
  price: number;
  seats: number;
}
const flights: Flight[] = [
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

export async function getFlights(): Promise<ApiResponse<Flight[]>> {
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

export type PassengerType="Adults"|"Child"|"Senior" //like record in java sttaic
export interface Passenger{ //in java we define to mention function names but here for teh properties
    passengerId:number
    name:string
    age:number
    email:string
    passengerType:PassengerType
    passportNumber?:string
}
export interface ContactDetails{
    phone:string
    email:string
}
export interface RegisteredPassenger extends Passenger{
    frequestFlyerNumber?:string
}
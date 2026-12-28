"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getData = getData;
function getData(data) {
    return data;
}
const passenger = {
    name: "Amit",
    age: 34,
    email: "amit@mail.com",
    passengerType: "Adults",
};
const summary = {
    name: passenger.name,
    email: passenger.email,
};
const updatedPassenger = {
    age: 35,
};
console.log(getData(passenger));
console.log(summary);
console.log(updatedPassenger);

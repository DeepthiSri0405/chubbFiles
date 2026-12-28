"use strict";
const passenger = {
    name: 'Amit',
    address: {
        city: 'Pune'
    }
};
console.log(passenger.address?.city);
console.log(passenger.address?.pincode);

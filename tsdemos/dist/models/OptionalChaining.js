"use strict";
const passenger = {
    name: 'Amit',
    address: {
        city: 'pune'
    }
};
console.log(passenger.address?.city);
console.log(passenger.address?.pincode);

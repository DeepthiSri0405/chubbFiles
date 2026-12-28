"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightStatus = void 0;
exports.displayFlightResults = displayFlightResults;
var FlightStatus;
(function (FlightStatus) {
    FlightStatus["Scheduled"] = "Scheduled";
    FlightStatus["Boarding"] = "Boarding";
    FlightStatus["Departed"] = "Departed";
    FlightStatus["Cancelled"] = "Cancelled";
})(FlightStatus || (exports.FlightStatus = FlightStatus = {}));
function displayFlightResults(result) {
    if (result.success) {
        console.log("Flight Found ", result.flightNumber);
    }
    else {
        console.log("Error ", result.message);
    }
}

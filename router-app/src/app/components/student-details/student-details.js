import { __decorate } from "tslib";
import { Component } from '@angular/core';
let StudentDetails = class StudentDetails {
    route;
    studentID;
    constructor(route) {
        this.route = route;
        this.studentID = this.route.snapshot.paramMap.get('id');
    }
};
StudentDetails = __decorate([
    Component({
        imports: [],
        selector: 'app-student-details',
        styleUrl: './student-details.css',
        templateUrl: './student-details.html',
    })
], StudentDetails);
export { StudentDetails };

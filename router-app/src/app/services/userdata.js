import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let Userdata = class Userdata {
    students = [
        { id: 1, name: 'Rahul', course: 'Angular', marks: 85, attendance: 90, active: true },
        { id: 2, name: 'Priya', course: 'java', marks: 35, attendance: 60, active: true },
        { id: 3, name: 'Amit', course: 'python', marks: 65, attendance: 75, active: false },
        { id: 4, name: 'Sneha', course: 'sap', marks: 90, attendance: 95, active: true },
        { id: 5, name: 'Karan', course: 'AI', marks: 95, attendance: 85, active: true }
    ];
    getStudents() {
        return this.students;
    }
};
Userdata = __decorate([
    Injectable({
        providedIn: 'root',
    })
], Userdata);
export { Userdata };

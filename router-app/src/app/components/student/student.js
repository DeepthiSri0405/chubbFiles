import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
let Student = class Student {
    route;
    studentData;
    students = [];
    selectedCourse = '';
    constructor(route, studentData) {
        this.route = route;
        this.studentData = studentData;
        const allStudents = this.studentData.getStudents();
        this.route.queryParamMap.subscribe((params) => {
            this.selectedCourse = params.get('course') ?? '';
            this.students = this.selectedCourse
                ? allStudents.filter((student) => student.course.toLowerCase() === this.selectedCourse.toLowerCase())
                : allStudents;
        });
    }
};
Student = __decorate([
    Component({
        imports: [RouterLink],
        selector: 'app-student',
        styleUrl: './student.css',
        templateUrl: './student.html',
    })
], Student);
export { Student };

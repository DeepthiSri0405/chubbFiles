import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Userdata {

//  students = [
//   { id: 1, name: 'Rahul', course:'Angular', marks: 85 },
//   { id: 2, name: 'Priya', course:'java', marks: 92 },
//   { id: 3, name: 'Amit', course:'python', marks: 35 },
//   { id: 4, name: 'Sneha', course:'sap', marks: 68 },
//   { id: 5, name: 'Karan', course:'AI', marks: 28 }
// ];



//array for doing binding tasks

students = [
{ id: 1, name: 'Rahul',  course:'Angular',marks: 85, attendance: 90, active:
true },
{ id: 2, name: 'Priya',course:'java', marks: 35, attendance: 60, active:
true },
{ id: 3, name: 'Amit',course:'python', marks: 65, attendance: 75, active:
false },
{ id: 4, name: 'Sneha', course:'sap',marks: 90, attendance: 95, active:
true },
{ id: 5, name: 'Karan', course:'AI',marks: 95, attendance: 85, active:
true }
];
// Exercise 1: Student Attendance Dashboard
// Objective: Practice property binding and style binding using student data from a
// service.
// Given data: Add an attendance property to the existing student array in
// student.service.ts.
// students = [
// { id: 1, name: 'Rahul', marks: 85, attendance: 90, active:
// true },
// { id: 2, name: 'Priya', marks: 35, attendance: 60, active:
// true },
// { id: 3, name: 'Amit', marks: 65, attendance: 75, active:
// false },
// { id: 4, name: 'Sneha', marks: 90, attendance: 95, active:
// true },
// { id: 5, name: 'Karan', marks: 95, attendance: 85, active:
// true }
// ];
// Requirements:
// 1. Retrieve student data using StudentService.
// 2. Display student details using @for.
// 3. Display attendance percentage.
// 4. Use style binding:
// ○ Attendance above 75% → Green.
// ○ Attendance between 60% and 75% → Orange.
// ○ Attendance below 60% → Red.
// 5. Add a button called Show/Hide Attendance.
// 6. Use property binding [hidden] to hide or show attendance.
// Expected output:
// Studen
// t
// Attendanc
// e
// Rahul 90%
// Priya 60%
// Amit 75%
// Sneha 95%
// Karan 85%
// Exercise 2: Student Result Management
// Objective: Combine Angular Service, Property Binding, Style Binding and Event
// Binding.
// Given data: Use the existing student array.
// Requirements:
// 1. Display all students in a table.
// 2. Add a Show Passed Students button.
// 3. Add a Show Failed Students button.
// 4. Add a Show All Students button.
// 5. Display PASS in green and FAIL in red using style binding.
// 6. Disable the View Details button for inactive students using property binding.
// 7. Display the total number of students currently visible.
// Expected behaviour:
// Student Result Dashboard
// Show Passed Students
// Show Failed Students
// Show All Students
// Studen
// t
// Marks
// Resul
// t
// Rahul 85 PASS
// Priya 35 FAIL
// Amit 65 PASS
// Sneha 90 PASS
// Karan 95 PASS


showMarks=true
getStudents(){
  return this.students
}
getCourses(){
  return [...new Set(this.students.map(s =>s.course))]
}
getStudentsByCourse(course:string){
  if(course === 'All'){
    return this.students
  }
  return this.students.filter(student => student.course === course)
}
 
}

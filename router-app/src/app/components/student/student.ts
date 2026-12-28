import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Userdata } from '../../services/userdata';

@Component({
  imports: [RouterLink],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  students: ReturnType<Userdata['getStudents']> = [];
  selectedCourse = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly studentData: Userdata,
  ) {
    const allStudents = this.studentData.getStudents();

    this.route.queryParamMap.subscribe((params) => {
      this.selectedCourse = params.get('course') ?? '';
      this.students = this.selectedCourse
        ? allStudents.filter(
            (student) =>
              student.course.toLowerCase() === this.selectedCourse.toLowerCase(),
          )
        : allStudents;
    });
  }
}

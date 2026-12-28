import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-student-details',
  styleUrl: './student-details.css',
  templateUrl: './student-details.html',
})
export class StudentDetails {
  studentID: string | null;

  constructor(private readonly route: ActivatedRoute) {
    this.studentID = this.route.snapshot.paramMap.get('id');
  }
}

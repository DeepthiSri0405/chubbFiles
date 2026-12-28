import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-course-dashboard',
  styleUrl: './course-dashboard.css',
  templateUrl: './course-dashboard.html',
})
export class CourseDashboard {
  courses = [
    {
      name: 'Full Stack Development',
      duration: '3 Months',
      topics: ['HTML', 'CSS', 'JavaScript', 'Angular'],
    },
    {
      name: 'Python Development',
      duration: '2 Months',
      topics: ['Python', 'Django', 'MySQL'],
    },
    {
      name: 'Cloud Computing',
      duration: '1 Month',
      topics: ['AWS', 'Docker', 'Kubernetes'],
    },
  ];
}

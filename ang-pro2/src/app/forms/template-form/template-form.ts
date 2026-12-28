import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Forms } from '../../services/forms';

@Component({
  imports: [FormsModule,MatCardModule,MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule
  ],
  selector: 'app-template-form',
  styleUrl: './template-form.css',
  templateUrl: './template-form.html',
})
export class TemplateForm {
  student={
    name:'',
    email:'',
    password:'',
    gender:'',
    course:'',
    agree:false
  }
  course=['Java','Python','AI','React']
  students:any[]=[]
  constructor(private fs:Forms){
    this.loadStudents()
  }
  saveStudents(){
    const stuData={
      name:this.student.name,
      email:this.student.email,
    password:this.student.password,
    gender:this.student.gender,
    course:this.student.course,
    };
    this.fs.addStudent(stuData)
    this.loadStudents();
    alert('Student resgistered')
  }
  loadStudents(){
    this.students=this.fs.getStudents()
  }
}

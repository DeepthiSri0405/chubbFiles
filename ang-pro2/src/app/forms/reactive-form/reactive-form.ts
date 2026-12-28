import { Component } from '@angular/core';
import { ReactiveFormsModule,FormBuilder, Validators, FormGroup, AbstractControl, FormsModule} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input'
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Forms } from '../../services/forms';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-reactive-form',
  imports: [MatCardModule,MatFormFieldModule,MatInputModule,FormsModule,MatButtonModule,RouterLink,MatCheckboxModule,MatRadioModule,MatSelectModule,MatTableModule,ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  studentForm: FormGroup;
  courses=['Java','Angular','AI','React']
  qualifications=['High School','Bachelor','Master','PhD']
  skillsList=['Java','Angular','React','Python','SQL','AWS']
  students:any[]=[];
  constructor(private fs:Forms,private fb:FormBuilder){
    this.studentForm = this.fb.group({
      name: ['',[Validators.required,Validators.pattern('^[a-zA-Z ]+$')]],
      email: ['',[Validators.required,Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['',[Validators.required,Validators.minLength(8)]],
      confirmPassword: ['',Validators.required],
      gender: ['',Validators.required],
      dob: ['',[Validators.required,this.validateDob]],
      address: ['',Validators.required],
      course: ['',Validators.required],
      qualification: ['',Validators.required],
      skills: this.fb.nonNullable.control<string[]>([], Validators.required),
      experience: ['',Validators.required],
      companyName: [''],
      yearsOfExperience: [''],
      agree: [false,Validators.requiredTrue]
    }, { validators: this.matchPasswords });
    this.loadStudents();
  }
  loadStudents(){
    this.students=this.fs.getStudents();
  }
  saveStudents(){
    if(this.studentForm.invalid){
      this.studentForm.markAllAsTouched();
      return;
    }
    const { agree, ...stuData } = this.studentForm.value;
    const added=this.fs.addStudent(stuData);
    this.loadStudents();
    if(added){
      alert("Student Registered");
    }
    this.studentForm.reset();
  }
  toggleSkill(skill: string, checked: boolean) {
    const skills:string[]=this.studentForm.value.skills;
    this.studentForm.get('skills')?.setValue(
        checked?[...skills,skill]:skills.filter(s=>s!==skill)
    );
  }
  validateDob(control: AbstractControl) {
    const dob=control.value;
    const today=new Date();
    if(dob && new Date(dob)>today) {
        return {futureDate:true};
    }
    return null;
  }
  matchPasswords(form: AbstractControl) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password===confirmPassword?null:{passwordMismatch:true};
  }
  updateExperience() {
    const company = this.studentForm.get('companyName');
    const years = this.studentForm.get('yearsOfExperience');
    if(this.studentForm.value.experience==="experienced") {
      company?.setValidators(Validators.required);
      years?.setValidators([
        Validators.required,
        Validators.pattern("^[0-9]+$"),
        Validators.min(1)
      ]);
    } 
    else {
      company?.clearValidators();
      years?.clearValidators();
      company?.reset();
      years?.reset();
    }
    company?.updateValueAndValidity();
    years?.updateValueAndValidity();
  }
  removeStudent(idx:number) {
    this.fs.deleteStudent(idx);
    this.loadStudents();
  }
  editingIndex:number=-1;
  editedStudent:any={};
  editStudent(student: any, index: number) {
      this.editingIndex = index;
      this.editedStudent = { ...student };
  }
  saveEdit(index:number) {
      this.fs.updateStudent(index, this.editedStudent);
      this.loadStudents();
      this.editingIndex = -1;
  }
  cancelEdit() {
      this.editingIndex = -1;
  }
}

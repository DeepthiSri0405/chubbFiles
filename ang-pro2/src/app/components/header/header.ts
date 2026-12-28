import { Component } from '@angular/core';
import { Userdata } from '../../services/userdata';
import { FormsModule } from '@angular/forms';
import { Productsdata } from '../../services/productsdata';

@Component({
  imports: [FormsModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  students:any[]=[]
  courses:string[]=[]
  selectedCourse='All'
  products:any[]=[]
  categories:string[]=[]
selectedCategory='All'
  constructor(private sc:Userdata,private ps:Productsdata){
    this.courses=this.sc.getCourses()
    this.students=this.sc.getStudents()

    this.categories=this.ps.getCategories();
    this.products=this.ps.getProducts();
  }
  FilterStudents(){
  this.students=this.sc.getStudentsByCourse(this.selectedCourse)
}

FilterProducts(){
  this.products=this.ps.getProductsByCategory(this.selectedCategory)
}
// getAllStudents(){
//   this.students=this.sc.getStudents()
// }







}



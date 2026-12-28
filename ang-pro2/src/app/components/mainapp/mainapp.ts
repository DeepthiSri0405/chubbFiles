import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { ProductList } from '../product-list/product-list';
import { EmployeeList } from '../employee-list/employee-list';
import { ShoppingCart } from '../shopping-cart/shopping-cart';
import { CourseDashboard } from '../course-dashboard/course-dashboard';

@Component({
  imports: [Footer, Header, ProductList, EmployeeList, ShoppingCart, CourseDashboard],
  selector: 'app-mainapp',
  styleUrl: './mainapp.css',
  templateUrl: './mainapp.html',
})
export class Mainapp {}

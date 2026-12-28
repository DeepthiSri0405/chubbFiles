import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products = [
  { id: 101, name: 'Laptop', price: 55000 },
  { id: 102, name: 'Mobile', price: 25000 },
  { id: 103, name: 'Keyboard', price: 1500 },
  { id: 104, name: 'Mouse', price: 800 },
  { id: 105, name: 'Monitor', price: 12000 },
];
}

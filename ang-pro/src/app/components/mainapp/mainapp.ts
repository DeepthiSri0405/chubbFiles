import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  imports: [Header, Footer],
  selector: 'app-mainapp',
  styleUrl: './mainapp.css',
  templateUrl: './mainapp.html',
})
export class Mainapp {}

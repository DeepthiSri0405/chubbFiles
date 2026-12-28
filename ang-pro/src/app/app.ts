import { Component, signal } from '@angular/core';
import { Mainapp } from './components/mainapp/mainapp';

@Component({
  imports: [Mainapp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('CHUBB FS');
   username="Deepthi"
}

import { Component, signal } from '@angular/core';
import { Mainapp } from './components/mainapp/mainapp';
import { TemplateForm } from './forms/template-form/template-form';

@Component({
  imports: [Mainapp, TemplateForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ang-pro2');
}

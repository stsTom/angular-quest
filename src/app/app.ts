import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Welcome to Angular Quest!</h1>
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-quest');
}

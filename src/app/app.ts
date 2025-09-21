import { Component, signal } from '@angular/core';
import { Home } from "./home/home";
import { Todo } from "./todo/todo";


@Component({
   selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Home, Todo]
})
export class App {
  protected readonly title = signal('first_app');
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NavigationBar} from './utils/navigation-bar/navigation-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigationBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('car-repair-shop-angular-full-stack');
}

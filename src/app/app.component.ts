import { Component } from '@angular/core';
import {CartComponent} from './pages/cart/cart.component';

@Component({
  selector: 'app-root',
  imports: [ CartComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'fetch-api';
}

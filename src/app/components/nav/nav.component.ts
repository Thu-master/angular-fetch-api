import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {Router} from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [
    MatToolbar,
    MatIconModule,
    MatIconButton,
  ],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
constructor(private router: Router,) {
}
navigateToCart(): void {
  this.router.navigate(['/cart']).then();
}
}

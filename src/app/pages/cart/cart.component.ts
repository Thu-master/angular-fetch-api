import { Component } from '@angular/core';
import {
  MatCard, MatCardActions, MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle,
  MatCardTitleGroup
} from '@angular/material/card';
import {ProductService} from '../../services/product/product.service';
import {Observable} from 'rxjs';
import {GokuService} from '../../services/goku/goku.service';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-cart',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatCardImage,
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  // constructor(public productService: ProductService) {
  // }

  myData$!: Observable<any>;
  myData: any=[];
constructor(private gokuService: GokuService) {
    this.myData$ = this.gokuService.getData();
    console.log(this.myData$);
    this.myData$.subscribe((data) => {
      this.myData = data.items;
    }
    )
}

  result: string = '';
  ngOnInit() {
  }
}

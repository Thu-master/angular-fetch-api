import { Component } from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {ProductModel} from '../../models/product.model';
import {Router} from '@angular/router';
import {ProductService} from '../../services/product/product.service';
import {CardComponent} from '../../components/card/card.component';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  productlist: ProductModel[] = []
  constructor(private router: Router,
              private productService: ProductService) {
console.log(this.productService.productsList);
this.productlist = this.productService.productsList;
  }


}

import {Component, Input} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle, MatCardTitle
} from "@angular/material/card";
import {ProductModel} from '../../models/product.model';
import {ProductService} from '../../services/product/product.service';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-card',
    imports: [
        MatButton,
        MatCard,
        MatCardActions,
        MatCardContent,
        MatCardHeader,
        MatCardImage,
        MatCardSubtitle,
        MatCardTitle
    ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  constructor(
    private router: Router,
    private productService: ProductService
  ) {
  }

  @Input() product!:ProductModel

  navigateToDetail(id : string){
    this.router.navigate(['/detail', id]).then()

  }


  addToCart(id: string){
    this.productService.addProductToCard(id);
  }


}

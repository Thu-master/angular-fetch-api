import { Injectable } from '@angular/core';
import {ProductModel} from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }
  cardList: ProductModel[] = [] ;
  productsList: ProductModel[] = [
    {
      id: "1",
      name: "Siêu tiết kiệm 1",
      price:50000,
      imageUrl:"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisaver_1-min.png",
      quantity: 0,
    },
    {
      id: "2",
      name: "Siêu tiết kiệm 2",
      price:50000,
      imageUrl:"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisavers_2-min.png",
      quantity: 0,
    },
    {
      id: "3",
      name: "Siêu tiết kiệm 3",
      price:50000,
      imageUrl:"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/j/o/jollisavers_3-min.png",
      quantity: 0,
    },
    {
      id: "4",
      name: "Siêu tiết kiệm 4",
      price:50000,
      imageUrl:"https://jollibee.com.vn/media/catalog/product/cache/9011257231b13517d19d9bae81fd87cc/c/o/combo_329k.jpg",
      quantity: 0,
    }
  ]
getDetailProduct(id: string): ProductModel{
    let product = this.productsList.find(item => item.id == id);
    if(product){
      return product;
    }else {
      return {} as ProductModel;
    }
}
addProductToCard(id: string): void {
  let product = this.productsList.find(item => item.id === id);
  if(product){
    let productInCart = this.cardList.find(itemCart => product.id === itemCart.id);
    if(productInCart){
      product.quantity++;
    }else {
      product.quantity += 1;
      this.cardList.push(product);
    }
  }
}
}

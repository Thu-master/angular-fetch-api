import { Component } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {ProductService} from '../../services/product/product.service';
import {ProductModel} from '../../models/product.model';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent {
  productDetail !: ProductModel
constructor(private activeRout: ActivatedRoute,
            private productService: ProductService,) {
  // Lay id tu url
  let {id} = this.activeRout.snapshot.params;
  console.log(id);
  // Thuc hien logic lay du lieu tu service
  this.productDetail = this.productService.getDetailProduct(id);
  console.log(this.productDetail);
  // Neu khong co service thi co the lay du lieu tu api
  // Hoac lay du lieu tu mot mang co san
  // this.productDetail = this.productList.find(item => item.id === id);
  // console.log(this.productDetail);
  // Neu khong co du lieu thi co the hien thi thong bao
  // this.productDetail = null;
  // console.log('Khong co san pham voi id:', id);
  // Neu co du lieu thi hien thi thong tin san pham
  // Neu khong co du lieu thi hien thi thong bao
}
}

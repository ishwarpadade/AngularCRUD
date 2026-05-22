import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products/products.service';
import { Observable } from 'rxjs';
import { Product } from '../../Models/Product';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent implements OnInit {

ProductList?: Observable<Product[]>;
title = 'Products';
pImage = 'https://mdbcdn.b-cdn.net/img/new/standard/nature/184.webp';

constructor(private productService: ProductsService) {}

ngOnInit() {
  this.getProductList();
}

getProductList() {
  this.ProductList = this.productService.getProductList();
}

}

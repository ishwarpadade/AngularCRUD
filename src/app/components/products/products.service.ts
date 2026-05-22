import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import configurl from '../../../assets/config/config.json';
import { Product } from '../../Models/Product';
import { Category } from '../../Models/Category';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  url = configurl.apiServer.url + '/product';
  urlCat = configurl.apiServer.url + '/category';
  constructor(private https:HttpClient) { }

  getProductList(): Observable<Product[]> {
    return this.https.get<Product[]>(this.url);
  }

  getCategoryList(): Observable<Category[]> {
    return this.https.get<Category[]>(this.urlCat);
  }


  postProductData(productData: Product): Observable<Product> {
    const httpHeaders = { headers:new HttpHeaders({'Content-Type': 'application/json'}) };
    return this.https.post<Product>(this.url, productData, httpHeaders);
  }
  deleteProductById(id: number): Observable<number> {
    return this.https.delete<number>(this.url + '/' + id);
  }
  getProductDetailsById(id: string): Observable<Product> {
    return this.https.get<Product>(this.url + '/' + id);
  }
}

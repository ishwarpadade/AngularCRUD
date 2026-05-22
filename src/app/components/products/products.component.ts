import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../Models/Product';
import { ProductsService } from './products.service';
import { FormBuilder, Validators } from '@angular/forms';
import { Category } from '../../Models/Category';
//import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{

//productObj:any;
ProductList?: Observable<Product[]>;
productForm: any;

CategoryList?: Observable<Category[]>;

constructor(private productService: ProductsService, private formBuilder: FormBuilder) {}

ngOnInit(): void {
  this.getProductList();
  this.getCategoryList();
  this.productForm = this.formBuilder.group({
    name: ['', [Validators.required]],
    price: ['', [Validators.required]],
    description: ['', [Validators.required]],
    stock: ['', [Validators.required]],
    categoryId: ['', [Validators.required]]
  });
}

getProductList() {
  this.ProductList = this.productService.getProductList();
}

getCategoryList() {
  this.CategoryList = this.productService.getCategoryList();
}

PostProduct() {
  const product_Master = this.productForm.value;
  this.productService.postProductData(product_Master).subscribe(() => {
    this.getProductList();
    this.productForm.reset();
  });
}

DeleteProduct(Id : number)
{
  if (confirm('Do you want to delete this product?')) {
  this.productService.deleteProductById(Id).subscribe(
    ()=>{
      //this.toastr.success('Data Deleted Successfully');
      this.getProductList();
    })
  }
}
ClearForm(){
  this.productForm.reset();
}
}

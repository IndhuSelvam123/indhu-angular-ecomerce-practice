import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../models/product';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  constructor(private route: ActivatedRoute,
    public productService: ProductService,
    public cartService: CartService
  ){}

  get product(): Product | undefined {
    //const id = Number(this.route.snapshot.paramMap.get('id'));
    //return this.productService.products.find((p: Product) => p.id === id);
    return this.route.snapshot.data['product'] as Product | undefined;
  }

  addToCart(){
    if(this.product){
      this.cartService.addToCart(this.product.name, this.product.price);
    }
  }
  
}

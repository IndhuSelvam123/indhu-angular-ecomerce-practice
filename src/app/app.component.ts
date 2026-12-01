import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import {FormsModule} from '@angular/forms';
import { ProductService } from './product.service';
import {CartService} from './cart.service';
import { Product } from './models/product';
import { AuthService } from './auth.service';
import { HttpClient } from '@angular/common/http';
import { response } from 'express';
import { JsonPipe } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, JsonPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MyFirstApp';

  apiResponse: any;
  constructor(
    public productService: ProductService, public router: Router, 
    public cartService: CartService, public authService: AuthService, 
    public http: HttpClient
  ){}

  testApi() {
    this.http.get('http://jsonplaceholder.typicode.com/posts/1').subscribe(response => {
      this.apiResponse = response;
      console.log('Response is: ', response);
    });
  }
  
  get products(){
    return this.productService.products;
  }

  
  selectedCategory = 'All';
  searchText = '';
  cartCount = 0;
  cartItems: {name: string; price:number; quantity: number}[] = [];

  filterProducts(category: string){
    this.selectedCategory = category;
  }

  get filteredProducts(): Product[]{
   /**  if(this.selectedCategory === 'All'){
      return this.products;
    }*/
    return this.products.filter(product => {
      const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(this.searchText.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  addToCart(productName: string, productPrice: number){
    this.cartService.addToCart(productName, productPrice);
  }

  get totalAmount():number {
    return this.cartService.totalAmount;
  }

  increaseQuantity(productName: string){
    this.cartService.increaseQuantity(productName);
  }

  decreaseQuantity(productName: string){
    this.cartService.decreaseQuantity(productName);
  }

  removeFromCart(productName: string){
    this.cartService.removeFromCart(productName);
  }

  scrollToProducts() {
    const shopcontent = document.querySelector('.shop-content');
    if(shopcontent){
      shopcontent.scrollTo({
        top: 0,
        behavior:'smooth'
      });
    }
  }

  checkout() {
    if(this.cartService.totalItems === 0) {
        alert('Your cart is empty!');
        return;
    } else {
        alert('Procedding to checkout');
    }
  }



}
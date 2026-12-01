import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CartItem } from './models/cart-item';
import { Order } from './models/order';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if(isPlatformBrowser(this.platformId)){
      const savedCraft = localStorage.getItem('cartItems');
      const savedORders = localStorage.getItem('orders');
      if(savedCraft){
        this.cartItems = JSON.parse(savedCraft);
      }
      if(savedORders){
        this.orders = JSON.parse(savedORders);
      }
    }
   
  }

   saveCart(): void {
    if(isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
    }  
   }

  cartItems: CartItem[] = [];
  orders: Order[] = [];

  get totalItems() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  addToCart(productName: string, productPrice: number){
    const existingItem = this.cartItems.find(
      item => item.name === productName && item.price === productPrice
    );
    if(existingItem){
      existingItem.quantity++;
    } else {
      this.cartItems.push({
        name: productName,
        price: productPrice,
        quantity: 1
    });
    }
    this.saveCart();
  }

  get totalAmount():number {
    return this.cartItems.reduce(
      (total, item) =>total + item.price * item.quantity, 0
    );
  }

  increaseQuantity(productName: string){
    const item = this.cartItems.find(item => item.name === productName);
    if(item){
      item.quantity++;
      this.saveCart();
    }
  }

  decreaseQuantity(productName: string){
    const item = this.cartItems.find(item => item.name === productName);
    if(item && item.quantity > 1){
      item.quantity--;
      this.saveCart();
    }
  }

  removeFromCart(productName: string){
    this.cartItems = this.cartItems.filter(item => item.name !== productName);
    this.saveCart();
  }

  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  saveOrder(): void {
    const order: Order = {
      items: this.cartItems.map(item => ({...item })),
      totalAmount: this.totalAmount,
      orderDate: new Date()
    };
    this.orders.push(order);
    if(isPlatformBrowser(this.platformId)) {
      localStorage.setItem('orders', JSON.stringify(this.orders));
    }
  }
}

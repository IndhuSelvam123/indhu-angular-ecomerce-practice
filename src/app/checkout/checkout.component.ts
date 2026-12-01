import { Component } from '@angular/core';
import { CartService } from '../cart.service';    
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  orderPlaced = false;
  hasUnsavedChanges: boolean = true;
  constructor(public cartService: CartService) {}

  placeOrder() {
    if(this.cartService.totalItems === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Your order has been placed successfully!');
    this.orderPlaced = true;
    this.cartService.saveOrder();
    this.cartService.clearCart();
    this.hasUnsavedChanges = false;

  }
}

import { Component } from '@angular/core';
import { CartService } from '../cart.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './order-history.component.html',
  styleUrl: './order-history.component.css'
})
export class OrderHistoryComponent {
  constructor(public cartService: CartService) {}

}

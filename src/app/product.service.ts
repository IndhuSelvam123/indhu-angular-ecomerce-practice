import { Injectable } from '@angular/core';
import { Product } from './models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  products: Product[] = [
    {
      id: 1,
      name: 'Sports shoes',
      price: 500,
      category: 'Footwear',
      description: 'Comfortable shoes for daily use',
      image: 'images/red_shoe.jpg'
    },
    {
      id: 2,
      name: 'Wrist watch',
      price: 1200,
      category: 'Accessories',
      description: 'Stylish watch for everyday wear',
      image: 'images/watch.jpg'
    },
    {
      id: 3,
      name: 'Headphone',
      price: 800,
      category: 'Electronics',
      description: 'High-quality headphones with clear sound',
      image: 'images/headphone.jpg'
    },
    {
      id: 4,
      name: 'Headphone',
      price: 900,
      category: 'Electronics',
      description: 'High-quality headphones with clear sound',
      image: 'images/headphone1.jpg'
    },
    {
      id: 5,
      name: 'Headphone',
      price: 600,
      category: 'Electronics',
      description: 'High-quality headphones with clear sound',
      image: 'images/headphone2.jpg'
    },
    {
      id: 6,
      name: 'Headphone',
      price: 700,
      category: 'Electronics',
      description: 'High-quality headphones with clear sound',
      image: 'images/headphone3.jpg'
    },
    {
      id: 7,
      name: 'Sports shoes',
      price: 800,
      category: 'Footwear',
      description: 'Comfortable shoes for daily use',
      image: 'images/shoe1.jpg'
    },
    {
      id: 8,
      name: 'Sports shoes',
      price: 800,
      category: 'Footwear',
      description: 'Comfortable shoes for daily use',
      image: 'images/shoe2.jpg'
    },
    {
      id: 9,
      name: 'Sports shoes',
      price: 800,
      category: 'Footwear',
      description: 'Comfortable shoes for daily use',
      image: 'images/shoe3.jpg'
    },
    {
      id: 10,
      name: 'Wrist watch',
      price: 1200,
      category: 'Accessories',
      description: 'Stylish watch for everyday wear',
      image: 'images/watch1.jpg'
    },
    {
      id: 11,
      name: 'Wrist watch',
      price: 1200,
      category: 'Accessories',
      description: 'Stylish watch for everyday wear',
      image: 'images/watch2.jpg'
    },
    {
      id: 12,
      name: 'Wrist watch',
      price: 1200,
      category: 'Accessories',
      description: 'Stylish watch for everyday wear',
      image: 'images/watch3.jpg'
    },
  ];

  getProductsById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }


}

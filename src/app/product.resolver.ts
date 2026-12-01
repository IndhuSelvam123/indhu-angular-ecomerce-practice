import { ResolveFn } from '@angular/router';
import {inject} from '@angular/core';
import { ProductService} from './product.service';
import { Product } from './models/product';

export const productResolver: ResolveFn<Product | undefined> = (route, state) => {
  const productService = inject(ProductService);
  const id = Number(route.paramMap.get('id'));
  return productService.getProductsById(id);
};

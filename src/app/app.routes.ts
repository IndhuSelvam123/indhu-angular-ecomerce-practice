import { Routes } from '@angular/router';
import { ProductDetailsComponent } from './product-details/product-details.component';
import {CheckoutComponent} from './checkout/checkout.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';
import { unsavedChangesGuard } from './unsaved-changes.guard';
import { productResolver } from './product.resolver';

export const routes: Routes = [
    {
        path: 'product/:id',
        component: ProductDetailsComponent,
        resolve: {
            product: productResolver
        }
    },
    {
        path: 'checkout',
        loadComponent: () => import('./checkout/checkout.component').then(m => m.CheckoutComponent),
        canActivate: [authGuard],
        canDeactivate: [unsavedChangesGuard]
    },
    {
        path: 'order-history',
        loadComponent: () => import('./order-history/order-history.component').then(m => m.OrderHistoryComponent),
        canActivate: [authGuard]
    },
    {
        path: 'login',
        component: LoginComponent
    }
];

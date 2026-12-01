import { CartItem } from "./cart-item";

export interface Order {
    items: CartItem[];
    totalAmount: number;
    orderDate: Date;
}

import { computed, Injectable, signal } from '@angular/core';
import { CartItem } from '../models/cart';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<CartItem[]>([]);

  totalItems = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));
  totalPrice = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.price * item.quantity, 0)
  );

  addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existing = items.find((item) => item.name === product.name);
      if (existing) {
        return items.map((item) =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  updateQuantity(name: string, delta: number) {
    this.cartItems.update((items) =>
      items
        .map((i) => (i.name === name ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  removeItem(name: string) {
    this.cartItems.update((items) => items.filter((i) => i.name !== name));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}

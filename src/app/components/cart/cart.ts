import { Component, inject, signal } from '@angular/core';
import { CartItem } from '../../models/cart';
import { CartService } from '../../service/cart-service';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartItems = signal<CartItem[]>([]);
  cart = inject(CartService);
  showConfirmModal = signal(false);

  confirmOrder() {
    this.showConfirmModal.set(true);
  }

  startNewOrder() {
    this.cart.clearCart();
    this.showConfirmModal.set(false);
  }
}

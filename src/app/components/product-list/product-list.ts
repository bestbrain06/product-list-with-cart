import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, Inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../service/product';
import { Product } from '../../models/product';
import { CartService } from '../../service/cart-service';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  isLoading = signal(true);
  hasError = signal(false);

  cartService = inject(CartService);

  itemInCart = (name: string) =>
    computed(() => this.cartService.cartItems().find((i) => i.name === name));

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log('Products:', data);

        this.products.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading products:', err);

        this.hasError.set(true);
        this.isLoading.set(false);
      },
    });
  }
}

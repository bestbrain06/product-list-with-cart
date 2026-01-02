import { Component } from '@angular/core';
import { ProductList } from '../product-list/product-list';
import { Cart } from '../cart/cart';

@Component({
  selector: 'app-home',
  imports: [ProductList, Cart],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}

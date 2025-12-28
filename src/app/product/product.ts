import { Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,             // Important for standalone components
  imports: [RouterLink, NgForOf, NgIf],
  templateUrl: './product.html',
  styleUrls: ['./product.css'], // ✅ must be plural
})
export class Product {

  products: any[] = [];
  isLoading = true;

  constructor(private apiservice: Apiservice) {}

  ngOnInit() {
    // Load products from API
    this.apiservice.getProduct().subscribe((data: any) => {
      this.products = data;
      this.isLoading = false;
    });
  }

  // trackBy for *ngFor
  trackById(index: number, item: any) {
    return item.id;
  }
}

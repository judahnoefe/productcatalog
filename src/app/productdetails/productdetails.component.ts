import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppComponent } from '../app.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.css']
})
export class ProductDetailsComponent {
  app = inject(AppComponent) as AppComponent;
  route = inject(ActivatedRoute);
  product: any;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.app.products[id];
  }
}

import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  products = [
  {name: "Laptop", price: 45000, desc: "High-performance laptop with 16GB RAM and 512GB SSD", availability: "In stock"},
  {name: "Mechanical Keyboard", price: 8500, desc: "RGB backlit mechanical keyboard with blue switches", availability: "In stock"},
  {name: "Wireless Mouse", price: 2800, desc: "Ergonomic wireless mouse with long lasting battery life", availability: "Out of stock"},
  {name: "Smartphone", price: 17000, desc: "Latest smartphone with OLED display and 5G support", availability: "In stock"},
  {name: "Headphones", price: 12000, desc: "Headphones with active noise cancellation", availability: "Limited stock"},
  {name: "Gaming Laptop", price: 65000, desc: "RTX 3060 graphics, 32GB RAM, and 1TB SSD", availability: "In stock"},
  {name: "Ultrabook", price: 52000, desc: "Slim ultrabook with 14-inch display and 10-hour battery life", availability: "In stock"},
  {name: "Tablet", price: 25000, desc: "10-inch tablet with stylus support", availability: "Limited stock"},
  {name: "Smartwatch", price: 9000, desc: "Water-resistant smartwatch with fitness tracking", availability: "In stock"},
  {name: "Bluetooth Speaker", price: 4500, desc: "Portable speaker with 360° sound", availability: "In stock"},
  {name: "Monitor 24-inch", price: 12000, desc: "Full HD IPS display with 75Hz refresh rate", availability: "In stock"},
  {name: "Monitor 27-inch", price: 18500, desc: "QHD monitor with 144Hz refresh rate", availability: "In stock"},
  {name: "Monitor 32-inch", price: 30000, desc: "4K UHD monitor with HDR support", availability: "Limited stock"},
  {name: "External Hard Drive", price: 6000, desc: "2TB portable external hard drive", availability: "In stock"},
  {name: "SSD 1TB", price: 9000, desc: "High-speed NVMe SSD", availability: "In stock"},
  {name: "Power Bank", price: 2500, desc: "10000mAh fast-charging power bank", availability: "In stock"},
  {name: "USB-C Charger", price: 1800, desc: "65W fast charger with dual ports", availability: "In stock"},
  {name: "Wireless Earbuds", price: 7000, desc: "Noise-isolating earbuds with 24-hour battery", availability: "Out of stock"},
  {name: "Smart TV", price: 42000, desc: "55-inch 4K Smart TV with HDR10+", availability: "In stock"},
  {name: "VR Headset", price: 35000, desc: "Virtual reality headset with motion controllers", availability: "Limited stock"},
  {name: "Desktop PC", price: 75000, desc: "Gaming desktop with i7 CPU and RTX 4070", availability: "In stock"},
  {name: "Printer", price: 8000, desc: "Wireless all-in-one printer", availability: "In stock"},
  {name: "Router", price: 5000, desc: "Wi-Fi 6 dual-band router", availability: "In stock"},
  {name: "Webcam", price: 3200, desc: "1080p HD webcam with built-in mic", availability: "Limited stock"},
  {name: "Microphone", price: 4500, desc: "USB condenser microphone for streaming", availability: "In stock"},
  {name: "Graphics Tablet", price: 15000, desc: "Drawing tablet with 8192 pressure levels", availability: "In stock"},
  {name: "External Monitor Stand", price: 2800, desc: "Adjustable ergonomic monitor stand", availability: "In stock"},
  {name: "Smart Home Hub", price: 12000, desc: "Voice-controlled smart home assistant", availability: "Limited stock"},
  {name: "Gaming Chair", price: 18000, desc: "Ergonomic chair with lumbar support", availability: "In stock"},
  {name: "Portable Projector", price: 22000, desc: "Compact projector with 1080p resolution", availability: "In stock"}
];

}

import { Routes } from '@angular/router';
import { HomeComponent } from "./home/home.component";
import { ProductListComponent } from "./productlist/productlist.component";
import { ProductDetailsComponent } from "./productdetails/productdetails.component";

export const routes: Routes = [
    {path: "", component: HomeComponent},
    {path: "products", component: ProductListComponent},
    {path: "products/:id", component: ProductDetailsComponent}
];

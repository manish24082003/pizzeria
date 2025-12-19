import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BuildPizzaComponent } from './build-pizza/build-pizza.component';
import { HomepageComponent } from './homepage/homepage.component';
import { OrderPizzaComponent } from './order-pizza/order-pizza.component';
import { CartComponent } from './cart/cart.component';
import { ThankYouComponent } from './thank-you/thank-you.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // Default route
  { path: 'home', component: HomepageComponent },
  { path: 'build', component: BuildPizzaComponent },
  { path: 'order', component: OrderPizzaComponent },
  { path: 'cart', component: CartComponent },
  { path: 'thank-you', component: ThankYouComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

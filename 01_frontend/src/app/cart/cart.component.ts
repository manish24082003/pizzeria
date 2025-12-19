import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../cartservice/cartservice.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; // <-- Import Router

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  pizzas: any[] = []; // Loaded from pizza.json

  constructor(
    private cartService: CartService,
    private http: HttpClient,
    private router: Router // <-- Inject Router
  ) {}

  ngOnInit(): void {
    this.loadPizzas();
    this.loadCart(); // fetch current cart on component load
  }

  loadPizzas() {
    this.http.get<any[]>('http://localhost:3000/api/pizzas').subscribe({
      next: (data) => {
        this.pizzas = data;
        this.loadCart();
      },
      error: (err) => console.error('Failed to load pizza data', err),
    });
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (items) => {
        // For each cart item, find pizza in pizzas array and attach image
        this.cartItems = items.map((item) => {
          const pizza = this.pizzas.find((p) => p.id === item.pizzaId);
          return {
            ...item,
            image: pizza ? pizza.image : 'assets/default-pizza.jpg',
          };
        });
      },
      error: (err) => {
        console.error('Failed to load cart items', err);
      },
    });
  }

  increment(item: CartItem) {
    this.cartService.updateQuantity(item._id!, item.quantity + 1).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error('Failed to increment quantity', err),
    });
  }

  decrement(item: CartItem) {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item._id!, item.quantity - 1).subscribe({
        next: () => this.loadCart(),
        error: (err) => console.error('Failed to decrement quantity', err),
      });
    }
  }

  remove(item: CartItem) {
    this.cartService.removeFromCart(item._id!).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error('Failed to remove item', err),
    });
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  }

  proceedToCheckout(): void {
    // Log detailed info about each pizza in the cart
    console.log('Pizzas being ordered:');
    this.cartItems.forEach((item) => {
      const pizza = this.pizzas.find((p) => p.id === item.pizzaId);
      console.log({
        name: pizza?.name || 'Unknown',
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity,
        image: pizza?.image,
      });
    });

    // Proceed to clear cart and navigate
    this.cartService.clearCart().subscribe({
      next: () => {
        this.cartItems = [];
        this.router.navigate(['/thank-you']);
      },
      error: (err) => {
        console.error('Failed to clear cart', err);
        this.router.navigate(['/thank-you']);
      },
    });
  }
}

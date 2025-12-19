import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../cartservice/cartservice.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-order-pizza',
  templateUrl: './order-pizza.component.html',
  styleUrls: ['./order-pizza.component.css'],
})
export class OrderPizzaComponent implements OnInit {
  pizzas: any[] = [];

  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit(): void {
    this.loadPizzas();
  }

  loadPizzas() {
    this.http.get<any[]>('http://localhost:3000/api/pizzas').subscribe({
      next: (data) => {
        this.pizzas = data;
      },
      error: (err) => {
        console.error('Failed to load pizza data', err);
      },
    });
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (items) => {
        console.log('Cart items after add:', items);
        // Update cart display here or emit to other components
      },
      error: (err) => console.error('Failed to load cart items', err),
    });
  }

  addToCart(pizza: any) {
    const cartItem: CartItem = {
      pizzaId: pizza.id || pizza._id || pizza.pizzaId || pizza._id, // make sure correct id prop
      pizzaName: pizza.name,
      quantity: 1,
      price: pizza.price,
      image: pizza.image,
    };

    this.cartService.addToCart(cartItem).subscribe({
      next: (res) => {
        console.log('Added to cart', res);
        alert(`${pizza.name} added to cart!`);
        this.loadCart(); // refresh cart items after adding
      },
      error: (err) => {
        console.error('Add to cart error', err);
      },
    });
  }
}

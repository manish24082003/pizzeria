import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../cartservice/cartservice.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Topping {
  id: number;
  tname: string;
  price: number;
  image: string;
  selected?: boolean;
}

@Component({
  selector: 'app-build-pizza',
  templateUrl: './build-pizza.component.html',
  styleUrls: ['./build-pizza.component.css'],
})
export class BuildPizzaComponent implements OnInit {
  toppings: Topping[] = [];
  totalCost = 0;

  pizzaSizes = [
    { name: 'Small', multiplier: 1, additionalPrice: 0 },
    { name: 'Medium', multiplier: 1.5, additionalPrice: 50 },
    { name: 'Large', multiplier: 2, additionalPrice: 100 },
  ];

  constructor(
    private http: HttpClient,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadIngredients();
  }

  loadIngredients() {
    this.http
      .get<Topping[]>('http://localhost:3000/api/ingredients')
      .subscribe({
        next: (data) => {
          this.toppings = data.map((t) => ({ ...t, selected: false }));
        },
        error: (err) => {
          console.error('Failed to load ingredients', err);
        },
      });
  }

  updateTotal(): void {
    this.totalCost = this.toppings
      .filter((t) => t.selected)
      .reduce((sum, t) => sum + t.price, 0);
  }

  buildPizza(): void {
    const selectedToppings = this.toppings.filter((t) => t.selected);
    if (selectedToppings.length === 0) {
      alert('Please select at least one topping.');
      return;
    }

    const sizeNames = this.pizzaSizes.map((s) => s.name).join(', ');
    let chosenSize = prompt(`Choose pizza size (${sizeNames}):`, 'Medium');

    if (!chosenSize) {
      alert('Pizza size is required.');
      return;
    }

    chosenSize = chosenSize.trim();

    const chosenSizeLower = chosenSize.toLowerCase();

    const size = this.pizzaSizes.find(
      (s) => s.name.toLowerCase() === chosenSizeLower
    );

    if (!size) {
      alert('Invalid size selected. Please try again.');
      return;
    }

    const toppingNames = selectedToppings.map((t) => t.tname);
    const toppingPrice = selectedToppings.reduce((sum, t) => sum + t.price, 0);

    const basePrice = 100; // Base price for small pizza

    const totalPrice =
      basePrice * size.multiplier + size.additionalPrice + toppingPrice;

    const customPizza: CartItem = {
      pizzaId: 'custom_' + new Date().getTime(),
      pizzaName: `Custom Pizza (${size.name}) with ${toppingNames.join(', ')}`,
      quantity: 1,
      price: totalPrice,
      image: '/assets/pizza.jpg',
    };

    this.cartService.addToCart(customPizza).subscribe({
      next: () => {
        alert('Custom pizza added to cart!');
        this.router.navigate(['/cart']);
      },
      error: (err) => {
        console.error('Failed to add custom pizza to cart', err);
        alert('Failed to add pizza to cart. Please try again.');
      },
    });
  }
}

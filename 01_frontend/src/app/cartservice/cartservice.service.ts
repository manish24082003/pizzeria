import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CartItem {
  _id?: string; // MongoDB document ID
  pizzaId: string; // Unique pizza identifier
  pizzaName: string; // Pizza name
  quantity: number; // Quantity in cart
  price: number; // Single pizza price
  image?: string; 
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://localhost:3000/api/cart';

  constructor(private http: HttpClient) {}

  // GET: Fetch all items from the cart
  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.apiUrl);
  }

  // POST: Add new item to cart
  addToCart(item: CartItem): Observable<CartItem> {
    return this.http.post<CartItem>(this.apiUrl, item);
  }

  // PUT: Update item quantity by ID (for cart page)
  updateQuantity(id: string, quantity: number): Observable<CartItem> {
    return this.http.put<CartItem>(`${this.apiUrl}/${id}`, { quantity });
  }

  // PUT: Update full item (for order page)
  updateCartItem(item: CartItem): Observable<CartItem> {
    return this.http.put<CartItem>(`${this.apiUrl}/${item._id}`, item);
  }

  // DELETE: Remove item from cart
  deleteCartItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Alias to getCart() (to match `getCartItems()` used in OrderPizzaComponent)
  getCartItems(): Observable<CartItem[]> {
    return this.getCart();
  }

  // Alias to deleteCartItem() (for readability in CartComponent)
  removeFromCart(id: string): Observable<void> {
    return this.deleteCartItem(id);
  }

  // <-- Add clearCart() method here inside the class
  clearCart(): Observable<void> {
    // Assuming DELETE on the cart API base clears the whole cart
    return this.http.delete<void>(this.apiUrl);
  }
}

// Converted React Native types file
// React Native TypeScript types
import React from 'react';
import { RouteProp, ParamListBase } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the structure of a product item
export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  quantity?: number; // Optional quantity for cart items
}

// Define the structure of a cart item
export interface CartItem {
  product: Product;
  quantity: number;
}

// Define the cart context type
export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// Define the structure for navigation parameters (if needed)
export type RootStackParamList = {
  Home: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderConfirmation: { orderId: string };
  // Add other screens and their parameters here
};

// Define the navigation prop type for a specific screen (e.g., ProductDetails)
export type ProductDetailsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProductDetails'
>;

// Define the route prop type for a specific screen (e.g., ProductDetails)
export type ProductDetailsScreenRouteProp = RouteProp<
  RootStackParamList,
  'ProductDetails'
>;

// Example usage in a component:
// type Props = {
//   navigation: ProductDetailsScreenNavigationProp;
//   route: ProductDetailsScreenRouteProp;
// };

// Define the structure for address information
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Define the structure for payment information
export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  nameOnCard: string;
}

// Define the structure for order information
export interface Order {
  orderId: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: Address;
  paymentInfo: PaymentInfo;
  orderDate: Date;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

// Define the structure for user information (if needed)
export interface User {
  id: string;
  name: string;
  email: string;
  address?: Address;
  paymentMethods?: PaymentInfo[];
  // Add other user-related fields here
}
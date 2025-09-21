// React Native TypeScript types
import React from 'react';
import { RouteProp, ParamListBase } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define possible order statuses
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// Define the structure of an address
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Define the structure of an order item
export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number; // Price per item
  imageUrl: string; // URL to the product image
}

// Define the main order interface
export interface Order {
  orderId: string;
  userId: string;
  orderDate: string; // ISO string
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress: Address;
  items: OrderItem[];
  totalAmount: number;
  shippingCost: number;
  taxAmount: number;
  paymentMethod: string;
  estimatedDeliveryDate?: string; // Optional ISO string
  orderNotes?: string; // Optional notes from the customer
}

// Example type for order history data (array of orders)
export type OrderHistory = Order[];

// Define navigation params if needed
export type RootStackParamList = {
  OrderList: undefined;
  OrderDetail: { orderId: string };
  // Add other screens and their params here
};

// Define navigation props for OrderList screen
export type OrderListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'OrderList'
>;

// Define route props for OrderDetail screen
export type OrderDetailScreenRouteProp = RouteProp<RootStackParamList, 'OrderDetail'>;

// Define navigation props for OrderDetail screen
export type OrderDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'OrderDetail'
>;

// Example type for API response when fetching orders
export interface OrderApiResponse {
  success: boolean;
  data: Order[];
  message?: string;
}

// Example type for API request when creating an order
export interface CreateOrderRequest {
  items: { productId: string; quantity: number }[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  orderNotes?: string;
}

// Example type for API response after creating an order
export interface CreateOrderResponse {
  success: boolean;
  data: Order;
  message?: string;
}
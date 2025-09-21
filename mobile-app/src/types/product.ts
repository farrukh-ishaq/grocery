// Converted React Native types file
// React Native TypeScript types
import React from 'react';
import { ImageSourcePropType } from 'react-native';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: ImageSourcePropType; // Use ImageSourcePropType for image URLs
  category: string;
  rating: number;
  numReviews: number;
  countInStock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PaymentResult {
  id: string;
  status: string;
  update_time: string;
  email_address: string;
}

export interface Order {
  _id: string;
  orderItems: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentResult: PaymentResult;
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  user: string;
  isPaid: boolean;
  paidAt: string;
  isDelivered: boolean;
  deliveredAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  token: string;
}

// Navigation types (if using React Navigation)
import { RouteProp, NavigationProp } from '@react-navigation/native';

export type RootStackParamList = {
  ProductList: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  Shipping: undefined;
  Payment: undefined;
  PlaceOrder: undefined;
  Order: { orderId: string };
  Profile: undefined;
  Login: undefined;
  Register: undefined;
  OrderList: undefined;
  UserEdit: { userId: string };
  UserList: undefined;
  ProductEdit: { productId: string };
  ProductCreate: undefined;
};

export type ProductDetailsScreenRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;
export type ProductDetailsScreenNavigationProp = NavigationProp<RootStackParamList, 'ProductDetails'>;

export type OrderScreenRouteProp = RouteProp<RootStackParamList, 'Order'>;
export type OrderScreenNavigationProp = NavigationProp<RootStackParamList, 'Order'>;

export type UserEditScreenRouteProp = RouteProp<RootStackParamList, 'UserEdit'>;
export type UserEditScreenNavigationProp = NavigationProp<RootStackParamList, 'UserEdit'>;

export type ProductEditScreenRouteProp = RouteProp<RootStackParamList, 'ProductEdit'>;
export type ProductEditScreenNavigationProp = NavigationProp<RootStackParamList, 'ProductEdit'>;
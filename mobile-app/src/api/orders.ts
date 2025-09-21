import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { fetch } from 'cross-fetch'; // Polyfill for fetch in Node.js environments (if needed)

// Define a base URL for your Medusa API.  Replace with your actual URL.
const MEDUSA_API_BASE_URL = 'YOUR_MEDUSA_API_URL';

// Utility function to handle API requests with error handling and offline support
const handleRequest = async (
  url: string,
  method: string = 'GET',
  body: any = null,
  headers: Record<string, string> = {}
) => {
  try {
    const isConnected = await checkInternetConnection(); // Implement this function (see below)

    if (!isConnected) {
      // Attempt to retrieve data from AsyncStorage (offline cache)
      const cachedData = await AsyncStorage.getItem(url);
      if (cachedData) {
        console.log('Serving data from cache:', url);
        return JSON.parse(cachedData);
      } else {
        throw new Error('No internet connection and no cached data available.');
      }
    }

    const requestOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body) {
      requestOptions.body = JSON.stringify(body);
    }

    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error:', errorData);
      throw new Error(`API request failed with status ${response.status}: ${errorData.message || 'Unknown error'}`);
    }

    const data = await response.json();

    // Cache the data in AsyncStorage for offline access
    try {
      await AsyncStorage.setItem(url, JSON.stringify(data));
      console.log('Data cached for:', url);
    } catch (cacheError) {
      console.warn('Error caching data:', cacheError);
    }

    return data;
  } catch (error: any) {
    console.error('Request failed:', error);
    throw error; // Re-throw the error for the calling function to handle
  }
};

// Implement a function to check internet connectivity
const checkInternetConnection = async (): Promise<boolean> => {
  // Use React Native's NetInfo API or a similar library
  // to check for internet connectivity.
  // Example using react-native-community/netinfo:
  try {
    const netInfo = require('@react-native-community/netinfo'); // Conditional import

    const state = await netInfo.default.fetch(); // Access default property

    return state.isConnected === true;
  } catch (error) {
    console.warn('Error checking internet connection:', error);
    return true; // Assume online if there's an error checking
  }
};

// React Native API functions for orders
export const api = {
  /**
   * Retrieves a list of orders.
   * @param {object} params - Query parameters for filtering orders.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the list of orders.
   */
  listOrders: async (params: any = {}, customHeaders: Record<string, string> = {}) => {
    const queryString = Object.keys(params)
      .map(key => `${key}=${params[key]}`)
      .join('&');
    const url = `${MEDUSA_API_BASE_URL}/store/orders?${queryString}`;
    return handleRequest(url, 'GET', null, customHeaders);
  },

  /**
   * Retrieves a single order by ID.
   * @param {string} id - The ID of the order to retrieve.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the order data.
   */
  getOrder: async (id: string, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/${id}`;
    return handleRequest(url, 'GET', null, customHeaders);
  },

  /**
   * Retrieves an order by a customer's email.
   * @param {string} email - The email of the customer.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the order data.
   */
  getOrderByEmail: async (email: string, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/email/${email}`; // Assuming this endpoint exists
    return handleRequest(url, 'GET', null, customHeaders);
  },

  /**
   * Creates a new order.
   * @param {object} orderData - The data for the new order.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the created order data.
   */
  createOrder: async (orderData: any, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders`;
    return handleRequest(url, 'POST', orderData, customHeaders);
  },

  /**
   * Updates an existing order.
   * @param {string} id - The ID of the order to update.
   * @param {object} orderData - The updated data for the order.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the updated order data.
   */
  updateOrder: async (id: string, orderData: any, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/${id}`;
    return handleRequest(url, 'POST', orderData, customHeaders); // Assuming POST for updates
  },

  /**
   * Cancels an order.
   * @param {string} id - The ID of the order to cancel.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the cancellation result.
   */
  cancelOrder: async (id: string, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/${id}/cancel`;
    return handleRequest(url, 'POST', null, customHeaders); // Assuming POST for cancellation
  },

  /**
   * Adds a shipment to an order.
   * @param {string} id - The ID of the order.
   * @param {object} shipmentData - The data for the new shipment.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the updated order data.
   */
  addShipment: async (id: string, shipmentData: any, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/${id}/shipment`;
    return handleRequest(url, 'POST', shipmentData, customHeaders);
  },

  /**
   * Adds a payment to an order.
   * @param {string} id - The ID of the order.
   * @param {object} paymentData - The data for the new payment.
   * @param {object} customHeaders - Custom headers to include in the request.
   * @returns {Promise<any>} - A promise that resolves with the updated order data.
   */
  addPayment: async (id: string, paymentData: any, customHeaders: Record<string, string> = {}) => {
    const url = `${MEDUSA_API_BASE_URL}/store/orders/${id}/payment`;
    return handleRequest(url, 'POST', paymentData, customHeaders);
  },
};
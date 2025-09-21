// Converted React Native api file
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { Medusa } from "@medusajs/js-sdk"
import React from 'react';

// Initialize Medusa client (replace with your store URL)
const medusaClient = new Medusa({ baseUrl: "YOUR_MEDUSA_BACKEND_URL", maxRetries: 3 });

// Utility function to handle errors
const handleApiError = (error: any) => {
  console.error("API Error:", error);
  if (error.response) {
    console.error("Response data:", error.response.data);
    console.error("Response status:", error.response.status);
    console.error("Response headers:", error.response.headers);
  } else if (error.request) {
    console.error("Request:", error.request);
  } else {
    console.error("Error message:", error.message);
  }
  // You can also display a user-friendly error message using a modal or alert
  // Alert.alert("Error", "An error occurred. Please try again later.");
  throw error; // Re-throw the error to be handled by the calling function
};

// Utility function to check network connectivity (optional, requires a library like @react-native-community/netinfo)
// import NetInfo from "@react-native-community/netinfo";
// const isNetworkAvailable = async () => {
//   const state = await NetInfo.fetch();
//   return state.isConnected;
// };

// Cart-related API functions
export const cartApi = {
  /**
   * Retrieves a cart by ID.
   * @param {string} cartId - The ID of the cart to retrieve.
   * @returns {Promise<any>} - A promise that resolves with the cart data.
   */
  getCart: async (cartId: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.retrieve(cartId);
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Creates a new cart.
   * @returns {Promise<any>} - A promise that resolves with the created cart data.
   */
  createCart: async () => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.create();
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Adds an item to a cart.
   * @param {string} cartId - The ID of the cart to add the item to.
   * @param {string} variantId - The ID of the product variant to add.
   * @param {number} quantity - The quantity of the product variant to add.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  addItemToCart: async (cartId: string, variantId: string, quantity: number) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.lineItems.create(cartId, {
        variant_id: variantId,
        quantity: quantity,
      });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Updates the quantity of an item in a cart.
   * @param {string} cartId - The ID of the cart containing the item.
   * @param {string} lineItemId - The ID of the line item to update.
   * @param {number} quantity - The new quantity of the line item.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  updateCartItemQuantity: async (cartId: string, lineItemId: string, quantity: number) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.lineItems.update(cartId, lineItemId, {
        quantity: quantity,
      });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Removes an item from a cart.
   * @param {string} cartId - The ID of the cart containing the item.
   * @param {string} lineItemId - The ID of the line item to remove.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  removeCartItem: async (cartId: string, lineItemId: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.lineItems.delete(cartId, lineItemId);
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Adds a shipping address to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {object} address - The shipping address object.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  addShippingAddress: async (cartId: string, address: any) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.update(cartId, {
        shipping_address: address,
      });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Adds a billing address to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {object} address - The billing address object.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  addBillingAddress: async (cartId: string, address: any) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.update(cartId, {
        billing_address: address,
      });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Completes the cart and creates an order.
   * @param {string} cartId - The ID of the cart to complete.
   * @returns {Promise<any>} - A promise that resolves with the order data.
   */
  completeCart: async (cartId: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { data } = await medusaClient.carts.complete(cartId);
      return data;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Adds a discount code to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} code - The discount code to add.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  addDiscountCode: async (cartId: string, code: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.addDiscount(cartId, { code });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Removes a discount code from the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} code - The discount code to remove.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  removeDiscountCode: async (cartId: string, code: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.removeDiscount(cartId, code);
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },

  /**
   * Adds a shipping method to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} shippingOptionId - The ID of the shipping option to add.
   * @returns {Promise<any>} - A promise that resolves with the updated cart data.
   */
  addShippingMethod: async (cartId: string, shippingOptionId: string) => {
    try {
      // if (!(await isNetworkAvailable())) {
      //   throw new Error("No internet connection");
      // }
      const { cart } = await medusaClient.carts.addShippingMethod(cartId, {
        option_id: shippingOptionId,
      });
      return cart;
    } catch (error: any) {
      return handleApiError(error);
    }
  },
};
typescript
import React from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Medusa } from "@medusajs/js-sdk"

const MEDUSA_BACKEND_URL = "http://localhost:9000"; // Replace with your Medusa backend URL

const client = new Medusa({ baseUrl: MEDUSA_BACKEND_URL, maxRetries: 3 });

// React Native API functions
export const api = {
  /**
   * Retrieves a list of products.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of products.
   */
  listProducts: async (config = {}) => {
    try {
      const { products, count } = await client.products.list(config);
      return { products, count, error: null };
    } catch (error: any) {
      console.error("Error fetching products:", error.message, error.stack);
      return { products: [], count: 0, error: error.message || "Failed to fetch products" };
    }
  },

  /**
   * Retrieves a product by its ID.
   * @param {string} id - The ID of the product to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the product.
   */
  getProduct: async (id: string, config = {}) => {
    try {
      const { product } = await client.products.retrieve(id, config);
      return { product, error: null };
    } catch (error: any) {
      console.error(`Error fetching product with ID ${id}:`, error.message, error.stack);
      return { product: null, error: error.message || `Failed to fetch product with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of collections.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of collections.
   */
  listCollections: async (config = {}) => {
    try {
      const { collections, count } = await client.collections.list(config);
      return { collections, count, error: null };
    } catch (error: any) {
      console.error("Error fetching collections:", error.message, error.stack);
      return { collections: [], count: 0, error: error.message || "Failed to fetch collections" };
    }
  },

  /**
   * Retrieves a collection by its ID.
   * @param {string} id - The ID of the collection to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the collection.
   */
  getCollection: async (id: string, config = {}) => {
    try {
      const { collection } = await client.collections.retrieve(id, config);
      return { collection, error: null };
    } catch (error: any) {
      console.error(`Error fetching collection with ID ${id}:`, error.message, error.stack);
      return { collection: null, error: error.message || `Failed to fetch collection with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of regions.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of regions.
   */
  listRegions: async (config = {}) => {
    try {
      const { regions } = await client.regions.list(config);
      return { regions, error: null };
    } catch (error: any) {
      console.error("Error fetching regions:", error.message, error.stack);
      return { regions: [], error: error.message || "Failed to fetch regions" };
    }
  },

  /**
   * Retrieves a list of shipping options available for a cart.
   * @param {string} cartId - The ID of the cart.
   * @returns {Promise<any>} - A promise that resolves with the list of shipping options.
   */
  listShippingOptions: async (cartId: string) => {
    try {
      const { shipping_options } = await client.shippingOptions.listCartShippingOptions(cartId);
      return { shipping_options, error: null };
    } catch (error: any) {
      console.error(`Error fetching shipping options for cart ${cartId}:`, error.message, error.stack);
      return { shipping_options: [], error: error.message || `Failed to fetch shipping options for cart ${cartId}` };
    }
  },

  /**
   * Creates a cart.
   * @param {object} data - The data for creating the cart.
   * @returns {Promise<any>} - A promise that resolves with the created cart.
   */
  createCart: async (data = {}) => {
    try {
      const { cart } = await client.carts.create(data);
      await AsyncStorage.setItem('cartId', cart.id); // Store cart ID in AsyncStorage
      return { cart, error: null };
    } catch (error: any) {
      console.error("Error creating cart:", error.message, error.stack);
      return { cart: null, error: error.message || "Failed to create cart" };
    }
  },

  /**
   * Retrieves a cart by its ID.  First checks AsyncStorage, then the API.
   * @param {string} cartId - The ID of the cart to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the cart.
   */
  getCart: async (cartId?: string, config = {}) => {
    let cartIdToUse = cartId;

    if (!cartIdToUse) {
      cartIdToUse = await AsyncStorage.getItem('cartId');
    }

    if (!cartIdToUse) {
      return { cart: null, error: "No cart ID found." };
    }

    try {
      const { cart } = await client.carts.retrieve(cartIdToUse, config);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error fetching cart with ID ${cartIdToUse}:`, error.message, error.stack);
      await AsyncStorage.removeItem('cartId'); // Remove invalid cart ID
      return { cart: null, error: error.message || `Failed to fetch cart with ID ${cartIdToUse}` };
    }
  },

  /**
   * Adds a line item to a cart.
   * @param {string} cartId - The ID of the cart.
   * @param {object} data - The data for the line item to add.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  addLineItem: async (cartId: string, data: { variant_id: string; quantity: number }) => {
    try {
      const { cart } = await client.carts.addLineItem(cartId, data);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error adding line item to cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to add line item to cart ${cartId}` };
    }
  },

  /**
   * Updates a line item in a cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} lineItemId - The ID of the line item to update.
   * @param {object} data - The data to update the line item with.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  updateLineItem: async (cartId: string, lineItemId: string, data: { quantity: number }) => {
    try {
      const { cart } = await client.carts.updateLineItem(cartId, lineItemId, data);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error updating line item ${lineItemId} in cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to update line item ${lineItemId} in cart ${cartId}` };
    }
  },

  /**
   * Removes a line item from a cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} lineItemId - The ID of the line item to remove.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  removeLineItem: async (cartId: string, lineItemId: string) => {
    try {
      const { cart } = await client.carts.removeLineItem(cartId, lineItemId);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error removing line item ${lineItemId} from cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to remove line item ${lineItemId} from cart ${cartId}` };
    }
  },

  /**
   * Completes a cart.
   * @param {string} cartId - The ID of the cart to complete.
   * @returns {Promise<any>} - A promise that resolves with the completed cart.
   */
  completeCart: async (cartId: string) => {
    try {
      const { data } = await client.carts.complete(cartId);
      await AsyncStorage.removeItem('cartId'); // Remove cart ID after completion
      return { data, error: null };
    } catch (error: any) {
      console.error(`Error completing cart ${cartId}:`, error.message, error.stack);
      return { data: null, error: error.message || `Failed to complete cart ${cartId}` };
    }
  },

  /**
   * Updates the cart's shipping address.
   * @param {string} cartId - The ID of the cart.
   * @param {object} address - The shipping address data.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  updateCartShippingAddress: async (cartId: string, address: any) => {
    try {
      const { cart } = await client.carts.update(cartId, {
        shipping_address: address,
      });
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error updating cart ${cartId} shipping address:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to update cart ${cartId} shipping address` };
    }
  },

  /**
   * Updates the cart's billing address.
   * @param {string} cartId - The ID of the cart.
   * @param {object} address - The billing address data.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  updateCartBillingAddress: async (cartId: string, address: any) => {
    try {
      const { cart } = await client.carts.update(cartId, {
        billing_address: address,
      });
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error updating cart ${cartId} billing address:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to update cart ${cartId} billing address` };
    }
  },

  /**
   * Adds a shipping method to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} shippingOptionId - The ID of the shipping option.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  addShippingMethod: async (cartId: string, shippingOptionId: string) => {
    try {
      const { cart } = await client.carts.addShippingMethod(cartId, {
        option_id: shippingOptionId,
      });
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error adding shipping method to cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to add shipping method to cart ${cartId}` };
    }
  },

  /**
   * Adds a payment session to the cart.
   * @param {string} cartId - The ID of the cart.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  createPaymentSession: async (cartId: string) => {
    try {
      const { cart } = await client.carts.createPaymentSessions(cartId);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error creating payment session for cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to create payment session for cart ${cartId}` };
    }
  },

  /**
   * Refreshes the payment session.
   * @param {string} cartId - The ID of the cart.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  refreshPaymentSession: async (cartId: string) => {
    try {
      const { cart } = await client.carts.refreshPaymentSession(cartId);
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error refreshing payment session for cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to refresh payment session for cart ${cartId}` };
    }
  },

  /**
   * Sets the payment session.
   * @param {string} cartId - The ID of the cart.
   * @param {string} providerId - The ID of the payment provider.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  setPaymentSession: async (cartId: string, providerId: string) => {
    try {
      const { cart } = await client.carts.setPaymentSession(cartId, {
        provider_id: providerId,
      });
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error setting payment session for cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to set payment session for cart ${cartId}` };
    }
  },

  /**
   * Authorizes the payment session.
   * @param {string} cartId - The ID of the cart.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  authorizePaymentSession: async (cartId: string) => {
    try {
      const { data } = await client.carts.authorizePaymentSession(cartId);
      return { data, error: null };
    } catch (error: any) {
      console.error(`Error authorizing payment session for cart ${cartId}:`, error.message, error.stack);
      return { data: null, error: error.message || `Failed to authorize payment session for cart ${cartId}` };
    }
  },

  /**
   * Adds a discount to the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} code - The discount code.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  addDiscount: async (cartId: string, code: string) => {
    try {
      const { cart } = await client.carts.applyDiscount(cartId, { code });
      return { cart, error: null };
    } catch (error: any) {
      console.error(`Error adding discount to cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to add discount to cart ${cartId}` };
    }
  },

  /**
   * Removes a discount from the cart.
   * @param {string} cartId - The ID of the cart.
   * @param {string} code - The discount code to remove.
   * @returns {Promise<any>} - A promise that resolves with the updated cart.
   */
  removeDiscount: async (cartId: string, code: string) => {
    try {
      // Medusa JS SDK doesn't have a direct method to remove a discount by code.
      // You might need to use the admin API or a custom endpoint for this.
      // The following is a placeholder and might not work as is.
      // Replace with the correct implementation.
      // const { cart } = await client.carts.removeDiscount(cartId, { code });
      // return { cart, error: null };
      console.warn("Remove discount functionality is not directly available in Medusa JS SDK. Implement using admin API or custom endpoint.");
      return { cart: null, error: "Remove discount functionality not implemented." };
    } catch (error: any) {
      console.error(`Error removing discount from cart ${cartId}:`, error.message, error.stack);
      return { cart: null, error: error.message || `Failed to remove discount from cart ${cartId}` };
    }
  },

  /**
   * Retrieves a list of payment providers.
   * @returns {Promise<any>} - A promise that resolves with the list of payment providers.
   */
  listPaymentProviders: async () => {
    try {
      const { payment_providers } = await client.paymentProviders.list();
      return { payment_providers, error: null };
    } catch (error: any) {
      console.error("Error fetching payment providers:", error.message, error.stack);
      return { payment_providers: [], error: error.message || "Failed to fetch payment providers" };
    }
  },

  /**
   * Retrieves a list of shipping profiles.
   * @returns {Promise<any>} - A promise that resolves with the list of shipping profiles.
   */
  listShippingProfiles: async () => {
    try {
      const { shipping_profiles } = await client.shippingProfiles.list();
      return { shipping_profiles, error: null };
    } catch (error: any) {
      console.error("Error fetching shipping profiles:", error.message, error.stack);
      return { shipping_profiles: [], error: error.message || "Failed to fetch shipping profiles" };
    }
  },

  /**
   * Retrieves a list of product types.
   * @returns {Promise<any>} - A promise that resolves with the list of product types.
   */
  listProductTypes: async () => {
    try {
      const { product_types } = await client.productTypes.list();
      return { product_types, error: null };
    } catch (error: any) {
      console.error("Error fetching product types:", error.message, error.stack);
      return { product_types: [], error: error.message || "Failed to fetch product types" };
    }
  },

  /**
   * Retrieves a list of product tags.
   * @returns {Promise<any>} - A promise that resolves with the list of product tags.
   */
  listProductTags: async () => {
    try {
      const { product_tags } = await client.productTags.list();
      return { product_tags, error: null };
    } catch (error: any) {
      console.error("Error fetching product tags:", error.message, error.stack);
      return { product_tags: [], error: error.message || "Failed to fetch product tags" };
    }
  },

  /**
   * Retrieves a list of gift cards.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of gift cards.
   */
  listGiftCards: async (config = {}) => {
    try {
      const { gift_cards } = await client.giftCards.list(config);
      return { gift_cards, error: null };
    } catch (error: any) {
      console.error("Error fetching gift cards:", error.message, error.stack);
      return { gift_cards: [], error: error.message || "Failed to fetch gift cards" };
    }
  },

  /**
   * Retrieves a gift card by its ID.
   * @param {string} id - The ID of the gift card to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the gift card.
   */
  getGiftCard: async (id: string, config = {}) => {
    try {
      const { gift_card } = await client.giftCards.retrieve(id, config);
      return { gift_card, error: null };
    } catch (error: any) {
      console.error(`Error fetching gift card with ID ${id}:`, error.message, error.stack);
      return { gift_card: null, error: error.message || `Failed to fetch gift card with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of customer orders.
   * @param {string} customerId - The ID of the customer.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of customer orders.
   */
  listCustomerOrders: async (customerId: string, config = {}) => {
    try {
      const { orders } = await client.orders.list({ customer_id: customerId, ...config });
      return { orders, error: null };
    } catch (error: any) {
      console.error(`Error fetching customer orders for customer ${customerId}:`, error.message, error.stack);
      return { orders: [], error: error.message || `Failed to fetch customer orders for customer ${customerId}` };
    }
  },

  /**
   * Retrieves an order by its ID.
   * @param {string} id - The ID of the order to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the order.
   */
  getOrder: async (id: string, config = {}) => {
    try {
      const { order } = await client.orders.retrieve(id, config);
      return { order, error: null };
    } catch (error: any) {
      console.error(`Error fetching order with ID ${id}:`, error.message, error.stack);
      return { order: null, error: error.message || `Failed to fetch order with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of returns.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of returns.
   */
  listReturns: async (config = {}) => {
    try {
      const { returns } = await client.returns.list(config);
      return { returns, error: null };
    } catch (error: any) {
      console.error("Error fetching returns:", error.message, error.stack);
      return { returns: [], error: error.message || "Failed to fetch returns" };
    }
  },

  /**
   * Retrieves a return by its ID.
   * @param {string} id - The ID of the return to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the return.
   */
  getReturn: async (id: string, config = {}) => {
    try {
      const { return: returnData } = await client.returns.retrieve(id, config);
      return { return: returnData, error: null };
    } catch (error: any) {
      console.error(`Error fetching return with ID ${id}:`, error.message, error.stack);
      return { return: null, error: error.message || `Failed to fetch return with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of swaps.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of swaps.
   */
  listSwaps: async (config = {}) => {
    try {
      const { swaps } = await client.swaps.list(config);
      return { swaps, error: null };
    } catch (error: any) {
      console.error("Error fetching swaps:", error.message, error.stack);
      return { swaps: [], error: error.message || "Failed to fetch swaps" };
    }
  },

  /**
   * Retrieves a swap by its ID.
   * @param {string} id - The ID of the swap to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the swap.
   */
  getSwap: async (id: string, config = {}) => {
    try {
      const { swap } = await client.swaps.retrieve(id, config);
      return { swap, error: null };
    } catch (error: any) {
      console.error(`Error fetching swap with ID ${id}:`, error.message, error.stack);
      return { swap: null, error: error.message || `Failed to fetch swap with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of drafts.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of drafts.
   */
  listDrafts: async (config = {}) => {
    try {
      const { drafts } = await client.drafts.list(config);
      return { drafts, error: null };
    } catch (error: any) {
      console.error("Error fetching drafts:", error.message, error.stack);
      return { drafts: [], error: error.message || "Failed to fetch drafts" };
    }
  },

  /**
   * Retrieves a draft by its ID.
   * @param {string} id - The ID of the draft to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the draft.
   */
  getDraft: async (id: string, config = {}) => {
    try {
      const { draft } = await client.drafts.retrieve(id, config);
      return { draft, error: null };
    } catch (error: any) {
      console.error(`Error fetching draft with ID ${id}:`, error.message, error.stack);
      return { draft: null, error: error.message || `Failed to fetch draft with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of sales channels.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of sales channels.
   */
  listSalesChannels: async (config = {}) => {
    try {
      const { sales_channels } = await client.salesChannels.list(config);
      return { sales_channels, error: null };
    } catch (error: any) {
      console.error("Error fetching sales channels:", error.message, error.stack);
      return { sales_channels: [], error: error.message || "Failed to fetch sales channels" };
    }
  },

  /**
   * Retrieves a sales channel by its ID.
   * @param {string} id - The ID of the sales channel to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the sales channel.
   */
  getSalesChannel: async (id: string, config = {}) => {
    try {
      const { sales_channel } = await client.salesChannels.retrieve(id, config);
      return { sales_channel, error: null };
    } catch (error: any) {
      console.error(`Error fetching sales channel with ID ${id}:`, error.message, error.stack);
      return { sales_channel: null, error: error.message || `Failed to fetch sales channel with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of price lists.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of price lists.
   */
  listPriceLists: async (config = {}) => {
    try {
      const { price_lists } = await client.priceLists.list(config);
      return { price_lists, error: null };
    } catch (error: any) {
      console.error("Error fetching price lists:", error.message, error.stack);
      return { price_lists: [], error: error.message || "Failed to fetch price lists" };
    }
  },

  /**
   * Retrieves a price list by its ID.
   * @param {string} id - The ID of the price list to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the price list.
   */
  getPriceList: async (id: string, config = {}) => {
    try {
      const { price_list } = await client.priceLists.retrieve(id, config);
      return { price_list, error: null };
    } catch (error: any) {
      console.error(`Error fetching price list with ID ${id}:`, error.message, error.stack);
      return { price_list: null, error: error.message || `Failed to fetch price list with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of store currencies.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of store currencies.
   */
  listCurrencies: async (config = {}) => {
    try {
      const { currencies } = await client.currencies.list(config);
      return { currencies, error: null };
    } catch (error: any) {
      console.error("Error fetching currencies:", error.message, error.stack);
      return { currencies: [], error: error.message || "Failed to fetch currencies" };
    }
  },

  /**
   * Retrieves a currency by its code.
   * @param {string} code - The code of the currency to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the currency.
   */
  getCurrency: async (code: string, config = {}) => {
    try {
      const { currency } = await client.currencies.retrieve(code, config);
      return { currency, error: null };
    } catch (error: any) {
      console.error(`Error fetching currency with code ${code}:`, error.message, error.stack);
      return { currency: null, error: error.message || `Failed to fetch currency with code ${code}` };
    }
  },

  /**
   * Retrieves a list of tax rates.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of tax rates.
   */
  listTaxRates: async (config = {}) => {
    try {
      const { tax_rates } = await client.taxRates.list(config);
      return { tax_rates, error: null };
    } catch (error: any) {
      console.error("Error fetching tax rates:", error.message, error.stack);
      return { tax_rates: [], error: error.message || "Failed to fetch tax rates" };
    }
  },

  /**
   * Retrieves a tax rate by its ID.
   * @param {string} id - The ID of the tax rate to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the tax rate.
   */
  getTaxRate: async (id: string, config = {}) => {
    try {
      const { tax_rate } = await client.taxRates.retrieve(id, config);
      return { tax_rate, error: null };
    } catch (error: any) {
      console.error(`Error fetching tax rate with ID ${id}:`, error.message, error.stack);
      return { tax_rate: null, error: error.message || `Failed to fetch tax rate with ID ${id}` };
    }
  },

  /**
   * Retrieves a list of store promotions.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the list of store promotions.
   */
  listPromotions: async (config = {}) => {
    try {
      const { promotions } = await client.promotions.list(config);
      return { promotions, error: null };
    } catch (error: any) {
      console.error("Error fetching promotions:", error.message, error.stack);
      return { promotions: [], error: error.message || "Failed to fetch promotions" };
    }
  },

  /**
   * Retrieves a promotion by its ID.
   * @param {string} id - The ID of the promotion to retrieve.
   * @param {object} config - Configuration options for the API request.
   * @returns {Promise<any>} - A promise that resolves with the promotion.
   */
  getPromotion: async (id: string, config = {}) => {
    try {
      const { promotion } = await client.promotions.retrieve(id, config);
      return { promotion, error: null };
    } catch (error: any) {
      console.error(`Error fetching promotion with ID ${id}:`, error

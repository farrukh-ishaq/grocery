import React from 'react';
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  // Add other product properties as needed
}

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  addProductToFavorites: (product: Product) => Promise<void>;
  removeProductFromFavorites: (productId: string) => Promise<void>;
  favoriteProductIds: string[];
  fetchProducts: () => Promise<void>;
}

const API_URL = 'https://fakestoreapi.com/products'; // Replace with your actual API endpoint

export const useProducts = (): UseProductsResult => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [favoriteProductIds, setFavoriteProductIds] = useState<string[]>([]);

  useEffect(() => {
    fetchProducts();
    loadFavoriteProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: Product[] = await response.json();
      setProducts(data);
      setError(null);
    } catch (e: any) {
      setError(e.message || 'Failed to fetch products.');
      Alert.alert('Error', 'Failed to fetch products. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const loadFavoriteProducts = async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem('favoriteProducts');
      if (storedFavorites) {
        setFavoriteProductIds(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to load favorite products:', error);
      Alert.alert('Error', 'Failed to load favorite products.');
    }
  };

  const addProductToFavorites = async (product: Product) => {
    try {
      const updatedFavorites = [...favoriteProductIds, product.id];
      await AsyncStorage.setItem('favoriteProducts', JSON.stringify(updatedFavorites));
      setFavoriteProductIds(updatedFavorites);
      Alert.alert('Success', `${product.name} added to favorites!`);
    } catch (error) {
      console.error('Failed to add product to favorites:', error);
      Alert.alert('Error', 'Failed to add product to favorites.');
    }
  };

  const removeProductFromFavorites = async (productId: string) => {
    try {
      const updatedFavorites = favoriteProductIds.filter((id) => id !== productId);
      await AsyncStorage.setItem('favoriteProducts', JSON.stringify(updatedFavorites));
      setFavoriteProductIds(updatedFavorites);
      Alert.alert('Success', 'Product removed from favorites!');
    } catch (error) {
      console.error('Failed to remove product from favorites:', error);
      Alert.alert('Error', 'Failed to remove product from favorites.');
    }
  };

  return {
    products,
    loading,
    error,
    addProductToFavorites,
    removeProductFromFavorites,
    favoriteProductIds,
    fetchProducts,
  };
};
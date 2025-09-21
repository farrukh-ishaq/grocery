// Converted React Native api file
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import React from 'react';

// Define a base URL for your API.  Consider using environment variables.
const BASE_URL = 'YOUR_API_BASE_URL'; // Replace with your actual API base URL

// Utility function for handling API requests
const handleRequest = async (
  url: string,
  method: string = 'GET',
  body: any = null,
  headers: Record<string, string> = {}
) => {
  try {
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
      // Log the error for debugging purposes
      console.error(`API Error: ${response.status} - ${response.statusText}`);
      try {
        const errorBody = await response.json();
        console.error('Error Body:', errorBody); // Log the error body if it's JSON
      } catch (jsonError) {
        console.error('Error parsing error body:', jsonError); // Handle cases where the error body isn't JSON
      }
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error('API request error:', error);
    // Handle network errors or other request failures gracefully
    throw new Error(`Failed to fetch data: ${error.message}`);
  }
};

// Example authentication-related functions (adjust to your specific auth needs)
const auth = {
  getToken: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem('authToken');
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  },

  setToken: async (token: string): Promise<void> => {
    try {
      await AsyncStorage.setItem('authToken', token);
    } catch (error) {
      console.error('Error setting auth token:', error);
    }
  },

  clearToken: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Error clearing auth token:', error);
    }
  },

  login: async (credentials: any): Promise<any> => {
    try {
      const data = await handleRequest(`${BASE_URL}/auth/login`, 'POST', credentials);
      if (data?.token) {
        await auth.setToken(data.token);
      }
      return data;
    } catch (error: any) {
      throw new Error(`Login failed: ${error.message}`);
    }
  },

  register: async (userData: any): Promise<any> => {
    try {
      return await handleRequest(`${BASE_URL}/auth/register`, 'POST', userData);
    } catch (error: any) {
      throw new Error(`Registration failed: ${error.message}`);
    }
  },

  logout: async (): Promise<void> => {
    try {
      // Optionally, invalidate the token on the server-side
      // await handleRequest(`${BASE_URL}/auth/logout`, 'POST');
      await auth.clearToken();
    } catch (error) {
      console.error('Logout error:', error);
      // Even if the server-side logout fails, clear the local token
      await auth.clearToken();
    }
  },

  // Example function to fetch user profile
  getProfile: async (): Promise<any | null> => {
    try {
      const token = await auth.getToken();
      if (!token) {
        return null; // Not logged in
      }
      return await handleRequest(`${BASE_URL}/auth/profile`, 'GET', null, {
        Authorization: `Bearer ${token}`,
      });
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      return null;
    }
  },
};

// Example data fetching functions
const data = {
  getProducts: async (): Promise<any[]> => {
    try {
      return await handleRequest(`${BASE_URL}/products`);
    } catch (error: any) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getProduct: async (id: string): Promise<any | null> => {
    try {
      return await handleRequest(`${BASE_URL}/products/${id}`);
    } catch (error: any) {
      console.error(`Error fetching product with ID ${id}:`, error);
      return null;
    }
  },
};

// Example file upload function
const fileUpload = {
  uploadFile: async (): Promise<any> => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*', // Adjust the type as needed
        copyToCacheDirectory: false,
      });

      if (result.type === 'success') {
        const { uri, name, size } = result;

        // Check file size before uploading
        if (size > 10 * 1024 * 1024) { // 10MB limit
          throw new Error('File size exceeds the limit (10MB).');
        }

        // Read the file as base64
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: 'base64' });

        // Prepare the upload data
        const formData = new FormData();
        formData.append('file', {
          uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri, // Adjust URI for iOS
          type: 'image/jpeg', // Adjust the type as needed
          name: name || 'file.jpg',
        } as any);

        // Make the API request
        const response = await fetch(`${BASE_URL}/upload`, {
          method: 'POST',
          body: formData as any,
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (!response.ok) {
          throw new Error(`File upload failed with status ${response.status}`);
        }

        const data = await response.json();
        return data;
      } else {
        // User cancelled the file picker
        return { cancelled: true };
      }
    } catch (error: any) {
      console.error('File upload error:', error);
      throw new Error(`File upload failed: ${error.message}`);
    }
  },
};

// React Native API functions
export const api = {
  auth,
  data,
  fileUpload,
};
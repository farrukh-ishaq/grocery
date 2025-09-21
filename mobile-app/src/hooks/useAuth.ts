// Converted React Native hooks file
import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { AppState } from 'react-native';

interface AuthState {
  isLoggedIn: boolean | null;
  userToken: string | null;
  isLoading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: null,
    userToken: null,
    isLoading: true,
    error: null,
  });

  // Function to simulate authentication (replace with actual auth logic)
  const login = async (username: string, password: string) => {
    setAuthState({ ...authState, isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (username === 'user' && password === 'password') {
        const token = 'dummy_token'; // Replace with actual token
        await AsyncStorage.setItem('userToken', token);
        setAuthState({
          ...authState,
          isLoggedIn: true,
          userToken: token,
          isLoading: false,
        });
      } else {
        setAuthState({
          ...authState,
          isLoggedIn: false,
          userToken: null,
          isLoading: false,
          error: 'Invalid credentials',
        });
      }
    } catch (error: any) {
      setAuthState({
        ...authState,
        isLoggedIn: false,
        userToken: null,
        isLoading: false,
        error: error.message || 'Login failed',
      });
    }
  };

  const logout = async () => {
    setAuthState({ ...authState, isLoading: true, error: null });
    try {
      await AsyncStorage.removeItem('userToken');
      setAuthState({
        ...authState,
        isLoggedIn: false,
        userToken: null,
        isLoading: false,
      });
    } catch (error: any) {
      setAuthState({
        ...authState,
        isLoggedIn: false,
        userToken: null,
        isLoading: false,
        error: error.message || 'Logout failed',
      });
    }
  };

  const checkToken = useCallback(async () => {
    setAuthState({ ...authState, isLoading: true });
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        setAuthState({
          ...authState,
          isLoggedIn: true,
          userToken: token,
          isLoading: false,
        });
      } else {
        setAuthState({
          ...authState,
          isLoggedIn: false,
          userToken: null,
          isLoading: false,
        });
      }
    } catch (error: any) {
      setAuthState({
        ...authState,
        isLoggedIn: false,
        userToken: null,
        isLoading: false,
        error: error.message || 'Failed to check token',
      });
    }
  }, []);

  // Use useFocusEffect to check token when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      checkToken();
    }, [checkToken])
  );

  // AppState listener for background/foreground transitions
  useEffect(() => {
    const handleAppStateChange = (nextAppState: 'active' | 'background' | 'inactive') => {
      if (nextAppState === 'active') {
        // Refresh token or perform other actions when app returns to foreground
        checkToken();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [checkToken]);

  // Initial token check on mount
  useEffect(() => {
    checkToken();
  }, [checkToken]);

  return {
    isLoggedIn: authState.isLoggedIn,
    userToken: authState.userToken,
    isLoading: authState.isLoading,
    error: authState.error,
    login,
    logout,
  };
};
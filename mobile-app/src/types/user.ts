// Converted React Native types file
// React Native TypeScript types
import { ImageSourcePropType } from 'react-native';
import React from 'react';

export interface User {
  id: string;
  username: string;
  email: string;
  profilePicture?: ImageSourcePropType; // Use ImageSourcePropType for images
  bio?: string;
  followers?: string[];
  following?: string[];
  posts?: string[];
  createdAt: Date;
  updatedAt: Date;
  isOnline?: boolean; // Mobile specific status
  lastSeen?: Date; // Mobile specific status
  phoneNumber?: string; // Mobile specific
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  imageUrl?: ImageSourcePropType; // Use ImageSourcePropType for images
  likes?: string[];
  comments?: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NavigationProps {
  navigation: any; // Replace 'any' with specific navigation type if available (e.g., StackNavigationProp)
  route: any; // Replace 'any' with specific route type if available (e.g., RouteProp)
}

export interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  login: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: User) => Promise<void>;
}

export interface ThemeContextType {
  theme: string;
  toggleTheme: () => void;
}

export interface ChatMessage {
  _id: string;
  text: string;
  createdAt: Date;
  user: {
    _id: string;
    name: string;
    avatar?: string;
  };
  image?: string;
}

export interface ChatRoom {
  _id: string;
  name: string;
  users: User[];
  latestMessage?: ChatMessage;
}
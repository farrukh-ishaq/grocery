import React from 'react';
// Converted React Native constants file
import { Dimensions, Platform, StatusBar } from 'react-native';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import Config from 'react-native-config';

const { width, height } = Dimensions.get('window');

// Colors
const primaryColor = '#007AFF';
const secondaryColor = '#FF3B30';
const backgroundColor = '#FFFFFF';
const textColor = '#000000';
const lightGray = '#D3D3D3';
const darkGray = '#808080';

// Fonts
const regularFont = 'System'; // Default system font
const boldFont = 'System'; // Default system font - can be styled as bold

// API Configuration
const API_BASE_URL = Config.API_BASE_URL || 'https://default-api-url.com'; // Use environment variable or default
const API_TIMEOUT = parseInt(Config.API_TIMEOUT || '15000', 10); // Timeout in milliseconds

// App-Specific Constants
const APP_NAME = 'MyApp';
const APP_VERSION = '1.0.0'; // Ideally, fetch this from build config

// Screen Dimensions
const SCREEN_WIDTH = width;
const SCREEN_HEIGHT = height;

// Platform Specific Constants
const IS_IOS = Platform.OS === 'ios';
const IS_ANDROID = Platform.OS === 'android';
const STATUS_BAR_HEIGHT = getStatusBarHeight(true); // Use true to get the height even when in landscape

// Spacing and Layout
const SPACING_SMALL = 8;
const SPACING_MEDIUM = 16;
const SPACING_LARGE = 24;

// Border Radius
const BORDER_RADIUS_SMALL = 4;
const BORDER_RADIUS_MEDIUM = 8;
const BORDER_RADIUS_LARGE = 12;

// Shadow
const SHADOW = {
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5, // For Android
};

// Example of a platform-specific value
const BOTTOM_TAB_BAR_HEIGHT = Platform.select({
  ios: 50,
  android: 60,
  default: 55,
});

// Export all constants
export const CONSTANTS = {
  API_BASE_URL,
  API_TIMEOUT,
  APP_NAME,
  APP_VERSION,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  IS_IOS,
  IS_ANDROID,
  STATUS_BAR_HEIGHT,
  SPACING_SMALL,
  SPACING_MEDIUM,
  SPACING_LARGE,
  BORDER_RADIUS_SMALL,
  BORDER_RADIUS_MEDIUM,
  BORDER_RADIUS_LARGE,
  SHADOW,
  BOTTOM_TAB_BAR_HEIGHT,
  primaryColor,
  secondaryColor,
  backgroundColor,
  textColor,
  lightGray,
  darkGray,
  regularFont,
  boldFont,
};

// Example usage (optional - can be removed if not needed)
export const COLORS = {
  primary: primaryColor,
  secondary: secondaryColor,
  background: backgroundColor,
  text: textColor,
  lightGray: lightGray,
  darkGray: darkGray,
};

export const SIZES = {
  small: SPACING_SMALL,
  medium: SPACING_MEDIUM,
  large: SPACING_LARGE,
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
};

export const FONTS = {
  regular: regularFont,
  bold: boldFont,
};
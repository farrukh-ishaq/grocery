// Converted React Native constants file
import React from 'react';
import { Dimensions, Platform } from 'react-native';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import Config from 'react-native-config';

const { width, height } = Dimensions.get('window');

// Colors
const primaryColor = '#007AFF';
const secondaryColor = '#FF3B30';
const backgroundColor = '#FFFFFF';
const textColor = '#000000';
const lightGray = '#D3D3D3';

// Fonts
const regularFont = 'System'; // Default system font
const boldFont = 'System'; // Default system font - can be styled as bold

// API URLs - using react-native-config for environment variables
const API_BASE_URL = Config.API_BASE_URL || 'https://default-api-url.com'; // Provide a default value
const AUTH_API_URL = Config.AUTH_API_URL || 'https://default-auth-api-url.com';

// App-specific constants
const APP_NAME = 'MyAwesomeApp';
const APP_VERSION = '1.0.0';

// Screen dimensions
const SCREEN_WIDTH = width;
const SCREEN_HEIGHT = height;

// Platform-specific constants
const IS_IOS = Platform.OS === 'ios';
const IS_ANDROID = Platform.OS === 'android';
const STATUS_BAR_HEIGHT = getStatusBarHeight(true); // Use true to force safe area

// Spacing
const SPACING = 16;

// Border Radius
const BORDER_RADIUS = 8;

// Shadow
const SHADOW = {
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
};

export const URLS = {
    API_BASE_URL,
    AUTH_API_URL,
}

export const COLORS = {
    primaryColor,
    secondaryColor,
    backgroundColor,
    textColor,
    lightGray,
}

export const FONTS = {
    regularFont,
    boldFont,
}

export const APP = {
    APP_NAME,
    APP_VERSION,
}

export const SCREEN = {
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
}

export const PLATFORM = {
    IS_IOS,
    IS_ANDROID,
    STATUS_BAR_HEIGHT,
}

export const SPACING_CONSTANTS = {
    SPACING,
}

export const BORDER = {
    BORDER_RADIUS,
}

export const SHADOW_CONSTANTS = {
    SHADOW,
}

export const CONSTANTS = {
  URLS,
  COLORS,
  FONTS,
  APP,
  SCREEN,
  PLATFORM,
  SPACING_CONSTANTS,
  BORDER,
  SHADOW_CONSTANTS,
};
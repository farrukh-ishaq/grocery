// Converted React Native constants file
import React from 'react';
import { Dimensions, Platform, StatusBar, PixelRatio } from 'react-native';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { RFValue } from 'react-native-responsive-fontsize';

// App dimensions
const { width, height } = Dimensions.get('window');

// Guideline sizes are based on standard ~5" screen mobile device
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

// Platform-specific constants
const isIOS = Platform.OS === 'ios';
const isAndroid = Platform.OS === 'android';

// Status bar height (handle notches, etc.)
const statusBarHeight = getStatusBarHeight(true);

// Navigation bar height (handle bottom navigation)
const navBarHeight = isIOS ? 44 : 56; // Typical values, adjust as needed

// Colors
const primaryColor = '#007AFF';
const secondaryColor = '#FF3B30';
const backgroundColor = '#FFFFFF';
const textColor = '#000000';
const lightGray = '#D3D3D3';

// Fonts
const regularFont = 'System'; // Default system font
const boldFont = 'System'; // Default system font - can be customized with fontWeight

// Spacing
const smallSpacing = 8;
const mediumSpacing = 16;
const largeSpacing = 24;

// Border Radius
const smallBorderRadius = 4;
const mediumBorderRadius = 8;
const largeBorderRadius = 12;

// Font Sizes (using react-native-responsive-fontsize)
const smallFontSize = RFValue(12, guidelineBaseHeight);
const mediumFontSize = RFValue(16, guidelineBaseHeight);
const largeFontSize = RFValue(20, guidelineBaseHeight);

// Shadow
const shadow = {
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
};

// App constants
export const theme = {
  // Dimensions
  screenWidth: width,
  screenHeight: height,
  scale,
  verticalScale,
  moderateScale,

  // Platform
  isIOS,
  isAndroid,

  // Status Bar & Navigation Bar
  statusBarHeight,
  navBarHeight,

  // Colors
  primaryColor,
  secondaryColor,
  backgroundColor,
  textColor,
  lightGray,

  // Fonts
  regularFont,
  boldFont,

  // Spacing
  smallSpacing,
  mediumSpacing,
  largeSpacing,

  // Border Radius
  smallBorderRadius,
  mediumBorderRadius,
  largeBorderRadius,

  // Font Sizes
  smallFontSize,
  mediumFontSize,
  largeFontSize,

  // Shadow
  shadow,
};

export default theme;
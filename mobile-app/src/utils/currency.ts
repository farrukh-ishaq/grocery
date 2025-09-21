// Converted React Native utils file
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, NativeModules } from 'react-native';

const { RNLanguages } = NativeModules;

// Helper function to get the current locale
const getLocale = (): string => {
  try {
    if (Platform.OS === 'ios') {
      return NativeModules.SettingsManager.settings.AppleLocale || NativeModules.SettingsManager.settings.AppleLanguages[0] || 'en_US';
    } else {
      return RNLanguages.language || 'en_US';
    }
  } catch (error) {
    console.error("Error getting locale:", error);
    return 'en_US'; // Default to en_US if locale cannot be determined
  }
};

// Helper function to format currency based on locale
const formatCurrency = (amount: number, currencyCode: string = 'USD'): string => {
  try {
    const locale = getLocale().replace('_', '-'); // Replace underscore with hyphen for proper locale format
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  } catch (error) {
    console.error("Error formatting currency:", error);
    return `${currencyCode} ${amount.toFixed(2)}`; // Fallback to basic formatting if Intl.NumberFormat fails
  }
};

// Helper function to parse currency string to number
const parseCurrency = (currencyString: string): number | null => {
  try {
    const locale = getLocale().replace('_', '-');
    // Attempt to extract the numeric value from the currency string
    const numberString = currencyString.replace(/[^0-9.,-]/g, ''); // Remove non-numeric characters except for decimal points and commas
    const parsedNumber = Number(numberString);

    if (isNaN(parsedNumber)) {
      return null; // Return null if parsing fails
    }

    return parsedNumber;
  } catch (error) {
    console.error("Error parsing currency:", error);
    return null; // Return null if parsing fails
  }
};

// Utility functions
export const currency = {
  format: formatCurrency,
  parse: parseCurrency,
  getLocale: getLocale,
};
```typescript
import React from 'react';
// Converted React Native utils file
import AsyncStorage from '@react-native-async-storage/async-storage';

// React Native utility functions
export const validation = {
  /**
   * Checks if a string is a valid email address.
   * @param email The email address to validate.
   * @returns True if the email is valid, false otherwise.
   */
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Checks if a string is a valid phone number.
   * @param phoneNumber The phone number to validate.
   * @returns True if the phone number is valid, false otherwise.
   */
  isValidPhoneNumber: (phoneNumber: string): boolean => {
    // Basic phone number validation (numbers and optional hyphens/spaces)
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/im;
    return phoneRegex.test(phoneNumber);
  },

  /**
   * Checks if a string is a valid password.
   * Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.
   * @param password The password to validate.
   * @returns True if the password is valid, false otherwise.
   */
  isValidPassword: (password: string): boolean => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return passwordRegex.test(password);
  },

  /**
   * Checks if a string is not empty.
   * @param value The string to check.
   * @returns True if the string is not empty, false otherwise.
   */
  isNotEmpty: (value: string): boolean => {
    return value.trim() !== '';
  },

  /**
   * Checks if a value is a number.
   * @param value The value to check.
   * @returns True if the value is a number, false otherwise.
   */
  isNumber: (value: any): boolean => {
    return !isNaN(value);
  },

  /**
   * Checks if a value is an integer.
   * @param value The value to check.
   * @returns True if the value is an integer, false otherwise.
   */
  isInteger: (value: any): boolean => {
    return Number.isInteger(value);
  },

  /**
   * Checks if a value is a positive number.
   * @param value The value to check.
   * @returns True if the value is a positive number, false otherwise.
   */
  isPositiveNumber: (value: number): boolean => {
    return value > 0;
  },

  /**
   * Checks if a value is a negative number.
   * @param value The value to check.
   * @returns True if the value is a negative number, false otherwise.
   */
  isNegativeNumber: (value: number): boolean => {
    return value < 0;
  },

  /**
   * Checks if a value is a valid URL.
   * @param url The URL to check.
   * @returns True if the URL is valid, false otherwise.
   */
  isValidURL: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  },

  /**
   * Saves data to AsyncStorage.
   * @param key The key to store the data under.
   * @param value The data to store.
   * @returns A promise that resolves when the data is saved.
   */
  saveData: async (key: string, value: any): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
      console.error('Error saving data to AsyncStorage:', e);
      throw e; // Re-throw the error to be handled by the caller
    }
  },

  /**
   * Retrieves data from AsyncStorage.
   * @param key The key to retrieve the data from.
   * @returns A promise that resolves with the retrieved data, or null if the key does not exist.
   */
  getData: async (key: string): Promise<any | null> => {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('Error getting data from AsyncStorage:', e);
      return null; // Return null in case of error
    }
  },

  /**
   * Removes data from AsyncStorage.
   * @param key The key to remove the data from.
   * @returns A promise that resolves when the data is removed.
   */
  removeData: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing data from AsyncStorage:', e);
    }
  },

  /**
   * Clears all data from AsyncStorage. Use with caution!
   * @returns A promise that resolves when all data is cleared.
   */
  clearAllData: async (): Promise<void> => {
    try {
      await AsyncStorage.clear();
    } catch (e) {
      console.error('Error clearing AsyncStorage:', e);
    }
  },

  /**
   * Checks if a string is a valid date in ISO format (YYYY-MM-DD).
   * @param dateString The date string to validate.
   * @returns True if the date string is valid, false otherwise.
   */
  isValidISODate: (dateString: string): boolean => {
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!isoDateRegex.test(dateString)) return false;

    const date = new Date(dateString);
    return !isNaN(date.getTime());
  },

  /**
   * Checks if a string is a valid time in 24-hour format (HH:MM).
   * @param timeString The time string to validate.
   * @returns True if the time string is valid, false otherwise.
   */
  isValidTime: (timeString: string): boolean => {
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    return timeRegex.test(timeString);
  },

  /**
   * Checks if a string is a valid postal code (US format).
   * @param postalCode The postal code to validate.
   * @returns True if the postal code is valid, false otherwise.
   */
  isValidPostalCode: (postalCode: string): boolean => {
    const postalCodeRegex = /^\d{5}(-\d{4})?$/;
    return postalCodeRegex.test(postalCode);
  },

  /**
   * Checks if a string is a valid credit card number (basic Luhn algorithm).
   * @param cardNumber The credit card number to validate.
   * @returns True if the credit card number is valid, false otherwise.
   */
  isValidCreditCard: (cardNumber: string): boolean => {
    const cardNumberRegex = /^\d{13,19}$/;
    if (!cardNumberRegex.test(cardNumber)) return false;

    let sum = 0;
    let alternate = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let n = parseInt(cardNumber.substring(i, i + 1), 10);
      if (alternate) {
        n *= 2;
        if (n > 9) {
          n = (n % 10) + 1;
        }
      }
      sum += n;
      alternate = !alternate;
    }
    return (sum % 10 === 0);
  },

  /**
   * Checks if a string is a valid CVV (Card Verification Value).
   * @param cvv The CVV to validate.
   * @returns True if the CVV is valid, false otherwise.
   */
  isValidCVV: (cvv: string): boolean => {
    const cvvRegex = /^\d{3,4}$/;
    return cvvRegex.test(cvv);
  },

  /**
   * Checks if a string is a valid hex color code.
   * @param hexColor The hex color code to validate.
   * @returns True if the hex color code is valid, false otherwise.
   */
  isValidHexColor: (hexColor: string): boolean => {
    const hexColorRegex = /^#([0-9A-Fa-f]{3}){1,2}$/;
    return hexColorRegex.test(hexColor);
  },

  /**
   * Checks if a string is a valid IP address.
   * @param ipAddress The IP address to validate.
   * @returns True if the IP address is valid, false otherwise.
   */
  isValidIPAddress: (ipAddress: string): boolean => {
    const ipAddressRegex = /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/;
    return ipAddressRegex.test(ipAddress);
  },

  /**
   * Checks if a string is a valid MAC address.
   * @param macAddress The MAC address to validate.
   * @returns True if the MAC address is valid, false otherwise.
   */
  isValidMACAddress: (macAddress: string): boolean => {
    const macAddressRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    return macAddressRegex.test(macAddress);
  },

  /**
   * Checks if a string is a valid latitude.
   * @param latitude The latitude to validate.
   * @returns True if the latitude is valid, false otherwise.
   */
  isValidLatitude: (latitude: number): boolean => {
    return latitude >= -90 && latitude <= 90;
  },

  /**
   * Checks if a string is a valid longitude.
   * @param longitude The longitude to validate.
   * @returns True if the longitude is valid, false otherwise.
   */
  isValidLongitude: (longitude: number): boolean => {
    return longitude >= -180 && longitude <= 180;
  },

  /**
   * Checks if a string is a valid JSON string.
   * @param jsonString The JSON string to validate.
   * @returns True if the JSON string is valid, false otherwise.
   */
  isValidJSON: (jsonString: string): boolean => {
    try {
      JSON.parse(jsonString);
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Checks if a value is null or undefined.
   * @param value The value to check.
   * @returns True if the value is null or undefined, false otherwise.
   */
  isNullOrUndefined: (value: any): boolean => {
    return value === null || value === undefined;
  },

  /**
   * Checks if an array is empty.
   * @param array The array to check.
   * @returns True if the array is empty, false otherwise.
   */
  isArrayEmpty: (array: any[]): boolean => {
    return array.length === 0;
  },

  /**
   * Checks if an object is empty.
   * @param obj The object to check.
   * @returns True if the object is empty, false otherwise.
   */
  isObjectEmpty: (obj: object): boolean => {
    return Object.keys(obj).length === 0;
  },

  /**
   * Checks if a string contains only letters.
   * @param str The string to check.
   * @returns True if the string contains only letters, false otherwise.
   */
  isLettersOnly: (str: string): boolean => {
    const lettersOnlyRegex = /^[a-zA-Z]+$/;
    return lettersOnlyRegex.test(str);
  },

  /**
   * Checks if a string contains only numbers.
   * @param str The string to check.
   * @returns True if the string contains only numbers, false otherwise.
   */
  isNumbersOnly: (str: string): boolean => {
    const numbersOnlyRegex = /^[0-9]+$/;
    return numbersOnlyRegex.test(str);
  },

  /**
   * Checks if a string contains only alphanumeric characters.
   * @param str The string to check.
   * @returns True if the string contains only alphanumeric characters, false otherwise.
   */
  isAlphanumeric: (str: string): boolean => {
    const alphanumericRegex = /^[a-zA-Z0-9]+$/;
    return alphanumericRegex.test(str);
  },

  /**
   * Checks if a string is a valid UUID (Universally Unique Identifier).
   * @param uuid The UUID to validate.
   * @returns True if the UUID is valid, false otherwise.
   */
  isValidUUID: (uuid: string): boolean => {
    const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    return uuidRegex.test(uuid);
  },

  /**
   * Checks if a string is a valid domain name.
   * @param domain The domain name to validate.
   * @returns True if the domain name is valid, false otherwise.
   */
  isValidDomain: (domain: string): boolean => {
    const domainRegex = /^(?:(?:https?:\/\/)?(?:www\.)?)?([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,})$/;
    return domainRegex.test(domain);
  },

  /**
   * Checks if a string is a valid HTML tag.
   * @param tag The HTML tag to validate.
   * @returns True if the HTML tag is valid, false otherwise.
   */
  isValidHTMLTag: (tag: string): boolean => {
    const htmlTagRegex = /^<([a-z]+)([^<]+)*(?:>(.*)<\/\1>|\s+\/>)$/;
    return htmlTagRegex.test(tag);
  },

  /**
   * Checks if a string is a valid CSS class name.
   * @param className The CSS class name to validate.
   * @returns True if the CSS class name is valid, false otherwise.
   */
  isValidCSSClassName: (className: string): boolean => {
    const cssClassNameRegex = /^[a-zA-Z_][a-zA-Z0-9_-]*$/;
    return cssClassNameRegex.test(className);
  },

  /**
   * Checks if a string is a valid file name.
   * @param fileName The file name to validate.
   * @returns True if the file name is valid, false otherwise.
   */
  isValidFileName: (fileName: string): boolean => {
    const fileNameRegex = /^[^<>:"/\\|?*]+$/;
    return fileNameRegex.test(fileName);
  },

  /**
   * Checks if a string is a valid MIME type.
   * @param mimeType The MIME type to validate.
   * @returns True if the MIME type is valid, false otherwise.
   */
  isValidMIMEType: (mimeType: string): boolean => {
    const mimeTypeRegex = /^[-\w.]+\/[-\w.]+$/;
    return mimeTypeRegex.test(mimeType);
  },

  /**
   * Checks if a string is a valid base64 encoded string.
   * @param base64String The base64 encoded string to validate.
   * @returns True if the base64 encoded string is valid, false otherwise.
   */
  isValidBase64: (base64String: string): boolean => {
    try {
      return btoa(atob(base64String)) === base64String;
    } catch (e) {
      return false;
    }
  },

  /**
   * Checks if a string is a valid JWT (JSON Web Token).
   * @param jwt The JWT to validate.
   * @returns True if the JWT is valid, false otherwise.
   */
  isValidJWT: (jwt: string): boolean => {
    const jwtRegex = /^([a-zA-Z0-9_-]+\.){2}[a-zA-Z0-9_-]+$/;
    return jwtRegex.test(jwt);
  },

  /**
   * Checks if a string is a valid SemVer (Semantic Versioning) string.
   * @param semver The SemVer string to validate.
   * @returns True if the SemVer string is valid, false otherwise.
   */
  isValidSemVer: (semver: string): boolean => {
    const semverRegex = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
    return semverRegex.test(semver);
  },

  /**
   * Checks if a string is a valid credit card expiry date (MM/YY).
   * @param expiryDate The expiry date to validate.
   * @returns True if the expiry date is valid, false otherwise.
   */
  isValidCreditCardExpiry: (expiryDate: string): boolean => {
    const expiryDateRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    if (!expiryDateRegex.test(expiryDate)) return false;

    const [month, year] = expiryDate.split('/').map(Number);
    const currentYear = new Date().getFullYear() % 100; // Get last two digits of the year
    const currentMonth = new Date().getMonth() + 1;

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return false;
    }

    return true;
  },

  /**
   * Checks if a string is a valid color name (e.g., "red", "blue", "green").
   * @param colorName The color name to validate.
   * @returns True if the color name is valid, false otherwise.
   */
  isValidColorName: (colorName: string): boolean => {
    const validColorNames = ['red', 'green', 'blue', 'yellow', 'purple', 'orange', 'pink', 'brown', 'black', 'white', 'gray', 'cyan', 'magenta']; // Add more as needed
    return validColorNames.includes(colorName.toLowerCase());
  },

  /**
   * Checks if a string is a valid currency code (e.g., "USD", "EUR", "GBP").
   * @param currencyCode The currency code to validate.
   * @returns True if the currency code is valid, false otherwise.
   */
  isValidCurrencyCode: (currencyCode: string): boolean => {
    const currencyCodeRegex = /^[A-Z]{3}$/;
    return currencyCodeRegex.test(currencyCode);
  },

  /**
   * Checks if a string is a valid language code (e.g., "en", "fr", "es").
   * @param languageCode The language code to validate.
   * @returns True if the language code is valid, false otherwise.
   */
  isValidLanguageCode: (languageCode: string): boolean => {
    const languageCodeRegex = /^[a-z]{2}$/;
    return languageCodeRegex.test(languageCode);
  },

  /**
   * Checks if a string is a valid country code (e.g., "US", "FR", "ES").
   * @param countryCode The country code to validate.
   * @returns True if the country code is valid, false otherwise.
   */
  isValidCountryCode: (countryCode: string): boolean => {
    const countryCodeRegex = /^[A-Z]{2}$/;
    return countryCodeRegex.test(countryCode);
  },

  /**
   * Checks if a string is a valid HTTP status code.
   * @param statusCode The HTTP status code to validate.
   * @returns True if the HTTP status code is valid, false otherwise.
   */
  isValidHTTPStatusCode: (statusCode: number): boolean => {
    return statusCode >= 100 && statusCode <= 599;
  },

  /**
   * Checks if a string is a valid version number (e.g., "1.0.0", "2.5.1").
   * @param version The version number to validate.
   * @returns True if the version number is valid, false otherwise.
   */
  isValidVersionNumber: (version: string): boolean => {
    const versionRegex = /^\d+(\.\d+){0,2}$/;
    return versionRegex.test(version);
  },

  /**
   * Checks if a string is a valid percentage (e.g., "50%", "100%").
   * @param percentage The percentage to validate.
   * @returns True if the percentage is valid, false otherwise.
   */
  isValidPercentage: (percentage: string): boolean => {
    const percentageRegex = /^(100(\.0{1,2})?|[0-9]{1,2}(\.[0-9]{1,2})?)%$/;
    return percentageRegex.test(percentage);
  },

  /**
   * Checks if a string is a valid social security number (SSN).
   * @param ssn The SSN to validate.
   * @returns True if the SSN is valid, false otherwise.
   */
  isValidSSN: (ssn: string): boolean => {
    const ssnRegex = /^(?!000|666)[0-8][0-9]{2}-(?!00)[0-9]{2}-(?!0000)[0-9]{4}$/;
    return ssnRegex.test(ssn);
  },

  /**
   * Checks if a string is a valid tax identification number (TIN).
   * @param tin The TIN to validate.
   * @returns True if the TIN is valid, false otherwise.
   */
  isValidTIN: (tin: string): boolean => {
    const tinRegex = /^\d{2}-\d{7}$/;
    return tinRegex.test(tin);
  },

  /**
   * Checks if a string is a valid routing number.
   * @param routingNumber The routing number to validate.
   * @returns True if the routing number is valid, false otherwise.
   */
  isValidRoutingNumber: (routingNumber: string): boolean => {
    const routingNumberRegex = /^[0-9]{9}$/;
    return routingNumberRegex.test(routingNumber);
  },

  /**
   * Checks if a string is a valid account number.
   * @param accountNumber The account number to validate.
   * @returns True if the account number is valid, false otherwise.
   */
  isValidAccountNumber: (accountNumber: string): boolean => {
    const accountNumberRegex = /^[0-9]{8,17}$/;
    return accountNumberRegex.test(accountNumber);
  },

  /**
   * Checks if a string is a valid BIC (Bank Identifier Code).
   * @param bic The BIC to validate.
   * @returns True if the BIC is valid, false otherwise.
   */
  isValidBIC: (bic: string): boolean => {
    const bicRegex = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/;
    return bicRegex.test(bic);
  },

  /**
   * Checks if a string is a valid IBAN (International Bank Account Number).
   * @param iban The IBAN to validate.
   * @returns True if the IBAN is valid, false otherwise.
   */
  isValidIBAN: (iban: string): boolean => {
    const ibanRegex = /^[A-Z]{2}[0-9]{2}[A-Z0-9]{4}[0-9]{7}([A-Z0-9]?){0,16}$/;
    return ibanRegex.test(iban);
  },

  /**
   * Checks if a string is a valid ISBN (International Standard Book Number).
   * @param isbn The ISBN to validate.
   * @returns True if the ISBN is valid, false otherwise.
   */
  isValidISBN: (isbn: string): boolean => {
    const isbnRegex = /^(ISBN(?:-1[03])?:?)(?=[0-9]{10}$|(?=(?:[0-9]+[- ]){3})[- 0-9]{13}$)[0-9]{1,5}[- ]?[0-9]+[- ]?[0-9]+[- ]?[0-9X]$/;
    return isbnRegex.test(isbn);
  },

  /**
   * Checks if a string is a valid ISSN (International Standard Serial Number).
   * @param issn The ISSN to validate.
   * @returns True if the ISSN is valid, false otherwise.
   */
  isValidISSN: (issn: string): boolean => {
    const issnRegex = /^\d{4}-\d{3}[0-9X]$/;
    return issnRegex.test(issn);
  },

  /**
   * Checks if a string is a valid DOI (Digital Object Identifier).
   * @param doi The DOI to validate.
   * @returns True if the DOI is valid, false otherwise.
   */
  isValidDOI: (doi: string): boolean => {
    const doiRegex = /^10.\d{4,9}\/[-._;()/:A-Z0-9]+$/i;
    return doiRegex.test(doi);
  },

  /**
   * Checks if a string is a valid ORCID (Open Researcher and Contributor ID).
   * @param orcid The ORCID to validate.
   * @returns True if the ORCID is valid, false otherwise.
   */
  isValidORCID: (orcid: string): boolean => {
    const orcidRegex = /^\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/;
    return orcidRegex.test(orcid);
  },

  /**
   * Checks if a string is a valid URL slug.
   * @param slug The URL slug to validate.
   * @returns True if the URL slug is valid, false otherwise.
   */
  isValidURLSlug: (slug: string): boolean => {
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return slugRegex.test(slug);
  },

  /**
   * Checks if a string is a valid hashtag.
   * @param hashtag The hashtag to validate.
   * @returns True if the hashtag is valid, false otherwise.
   */
  isValidHashtag: (hashtag: string): boolean => {
    const hashtagRegex = /^#\w+$/;
    return hashtagRegex.test(hashtag);
  },

  /**
   * Checks if a string is a valid mention.
   * @param mention The mention to validate.
   * @returns True if the mention is valid, false otherwise.
   */
  isValidMention: (mention: string): boolean => {
    const mentionRegex = /^@\w+$/;
    return mentionRegex.test(mention);
  },

  /**
   * Checks if a string is a valid emoji.
   * @param emoji The emoji to validate.
   * @returns True if the emoji is valid, false otherwise.
   */
  isValidEmoji: (emoji: string): boolean => {
    const emojiRegex = /\p{Emoji}/u;
    return emojiRegex.test(emoji);
  },

  /**
   * Checks if a string is a valid phone number with country code.
   * @param phoneNumber The phone number to validate.
   * @returns True if the phone number is valid, false otherwise.
   */
  isValidPhoneNumberWithCountryCode: (phoneNumber: string): boolean => {
    const phoneRegex = /^\+(?:[0-9] ?){6,14}[0-9]$/;
    return phoneRegex.test(phoneNumber);
  },

  /**
   * Checks if a string is a valid postal code for a specific country.
   * @param postalCode The postal code to validate.
   * @param countryCode The country code to validate against.
   * @returns True if the postal code is valid for the country, false otherwise.
   */
  isValidPostalCodeForCountry: (postalCode: string, countryCode: string): boolean => {
    switch (countryCode.toUpperCase()) {
      case 'US':
        return /^\d{5}(-\d{4})?$/.test(postalCode);
      case 'CA':
        return /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(postalCode);
      case 'GB':
        return /^(GIR|[A-Z]{1,2}[0-9][0-9A-Z]?)[ ]?[0-9][A-Z]{2}$/.test(postalCode);
      case 'DE':
        return /^\d{5}$/.test(postalCode);
      case 'FR':
        return /^\d{5}$/.test(postalCode);
      case 'AU':
        return /^\d{4}$/.test(postalCode);
      default:
        return false; // Unsupported country code
    }
  },

  /**
   * Checks if a string is a valid date and time in ISO format (YYYY-MM-DDTHH:MM:SSZ).
   * @param dateTimeString The date and time string to validate.
   * @returns True if the date and time string is valid, false otherwise.
   */
  isValidISODateTime: (dateTimeString: string): boolean => {
    const isoDateTimeRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
    if (!isoDateTimeRegex.test(dateTimeString)) return false;

    const date = new Date(dateTimeString);
    return !isNaN(date.getTime());
  },

  /**
   * Checks if a string is a valid time zone.
   * @param timeZone The time zone to validate.
   * @returns True if the time zone is valid, false otherwise.
   */
  isValidTimeZone: (timeZone: string): boolean => {
    try {
      Intl.DateTimeFormat(undefined, { timeZone });
      return true;
    } catch (ex) {
      return false;
    }
  },

  /**
   * Checks if a string is a valid language tag (e.g., "en-US", "fr-CA").
   * @param languageTag The language tag to validate.
   * @returns True if the language tag is valid, false otherwise.
   */
  isValidLanguageTag: (languageTag: string): boolean => {
    try {
      Intl.getCanonicalLocales(languageTag);
      return true;
    } catch (ex) {
      return false;
    }
  },

  /**
   * Checks if a string is a valid currency symbol (e.g., "$", "€", "£").
   * @param currencySymbol The currency symbol to validate.
   * @returns True if the currency symbol is valid, false otherwise.
   */
  isValidCurrencySymbol: (currencySymbol: string): boolean => {
    const currencySymbolRegex = /^[\p{Sc}]$/u;
    return currencySymbolRegex.test(currencySymbol);
  },

  /**
   * Checks if a string is a valid MIME type for images.
   * @param mimeType The MIME type to validate.
   * @returns True if the MIME type is valid for images, false otherwise.
   */
  isValidImageMIMEType: (mimeType: string): boolean => {
    const imageMIMETypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml'];
    return imageMIMETypes.includes(mimeType);
  },

  /**
   * Checks if a string is a valid MIME type for videos.
   * @param mimeType The MIME type to validate.
   * @returns True if the MIME type is valid for videos, false otherwise.
   */
  isValidVideoMIMEType: (mimeType: string): boolean => {
    const videoMIMETypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
    return videoMIMETypes.includes(mimeType);
  },

  /**
   * Checks if a string is a valid MIME type for audio.
   * @param mimeType The MIME type to validate.
   * @returns True if the MIME type is valid for audio, false otherwise.
   */
  isValidAudioMIMEType: (mimeType: string): boolean => {
    const audioMIMETypes = ['audio/mpeg', 'audio/ogg', 'audio/wav', 'audio/aac', 'audio/webm'];
    return audioMIMETypes.includes(mimeType);
  },

  /**
   * Checks if a string is a valid MIME type for documents.
   * @param mimeType The MIME type to validate.
   * @returns True if the MIME type is valid for documents, false otherwise.
   */
  isValidDocumentMIMEType: (mimeType: string): boolean => {
    const documentMIMETypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'text/plain', 'text/csv'];
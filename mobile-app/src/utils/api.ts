```typescript
import React from 'react';
// Converted React Native utils file
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, Dimensions, Alert, Keyboard, Linking, Image } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import { manipulateAsync, FlipType, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import * as Clipboard from 'expo-clipboard';
import * as NetInfo from '@react-native-community/netinfo';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import Toast from 'react-native-toast-message';
import { EmitterSubscription } from 'react-native';
import mime from 'mime';
import { AlertButton, AlertOptions } from 'react-native';

// React Native utility functions
export const api = {
  /**
   * Saves data to AsyncStorage.
   * @param key The key to store the data under.
   * @param value The data to store (must be stringified).
   */
  async saveData(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error: any) {
      console.error('Error saving data to AsyncStorage:', error);
      throw new Error(`Failed to save data for key ${key}: ${error.message}`);
    }
  },

  /**
   * Retrieves data from AsyncStorage.
   * @param key The key to retrieve the data for.
   * @returns The retrieved data, or null if the key doesn't exist.
   */
  async getData(key: string): Promise<string | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (error: any) {
      console.error('Error getting data from AsyncStorage:', error);
      return null;
    }
  },

  /**
   * Removes data from AsyncStorage.
   * @param key The key to remove the data for.
   */
  async removeData(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error: any) {
      console.error('Error removing data from AsyncStorage:', error);
    }
  },

  /**
   * Clears all data from AsyncStorage.  Use with caution!
   */
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error: any) {
      console.error('Error clearing AsyncStorage:', error);
    }
  },

  /**
   * Checks if the app is running on Android.
   * @returns True if the app is running on Android, false otherwise.
   */
  isAndroid(): boolean {
    return Platform.OS === 'android';
  },

  /**
   * Checks if the app is running on iOS.
   * @returns True if the app is running on iOS, false otherwise.
   */
  isIOS(): boolean {
    return Platform.OS === 'ios';
  },

  /**
   * Opens the document picker to select a file.
   * @returns The selected document, or null if the user cancelled the picker.
   */
  async pickDocument(): Promise<DocumentPicker.DocumentResult | null> {
    try {
      const result = await DocumentPicker.getDocumentAsync({});
      if (result.type === 'success') {
        return result;
      } else {
        return null; // User cancelled
      }
    } catch (error: any) {
      console.error('Error picking document:', error);
      return null;
    }
  },

  /**
   * Reads the content of a file from its URI.
   * @param uri The URI of the file to read.
   * @returns The content of the file as a string, or null if an error occurred.
   */
  async readFileContent(uri: string): Promise<string | null> {
    try {
      const content = await FileSystem.readAsStringAsync(uri);
      return content;
    } catch (error: any) {
      console.error('Error reading file content:', error);
      return null;
    }
  },

  /**
   * Writes content to a file at the specified URI.
   * @param uri The URI of the file to write to.
   * @param content The content to write to the file.
   */
  async writeFileContent(uri: string, content: string): Promise<void> {
    try {
      await FileSystem.writeAsStringAsync(uri, content);
    } catch (error: any) {
      console.error('Error writing file content:', error);
      throw new Error(`Failed to write to file ${uri}: ${error.message}`);
    }
  },

  /**
   * Downloads a file from a URL to a local URI.
   * @param url The URL of the file to download.
   * @param localUri The local URI to save the file to.
   */
  async downloadFile(url: string, localUri: string): Promise<void> {
    try {
      const { uri } = await FileSystem.downloadAsync(url, localUri);
      console.log('File downloaded to:', uri);
    } catch (error: any) {
      console.error('Error downloading file:', error);
      throw new Error(`Failed to download file from ${url} to ${localUri}: ${error.message}`);
    }
  },

  /**
   * Opens the image picker to select an image from the device's library or camera.
   * @param options ImagePicker options.
   * @returns The selected image, or null if the user cancelled the picker.
   */
  async pickImage(options?: ImagePicker.ImagePickerOptions): Promise<ImagePicker.ImagePickerResult | null> {
    try {
      let permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        console.log('Camera roll permissions are required!');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync(options);

      if (!result.canceled) {
        return result;
      } else {
        return null;
      }
    } catch (error: any) {
      console.error('Error picking image:', error);
      return null;
    }
  },

  /**
   * Launches the camera to take a picture.
   * @param options ImagePicker options.
   * @returns The taken picture, or null if the user cancelled the camera.
   */
  async takePicture(options?: ImagePicker.ImagePickerOptions): Promise<ImagePicker.ImagePickerResult | null> {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

      if (permissionResult.granted === false) {
        console.log('Camera permissions are required!');
        return null;
      }

      const result = await ImagePicker.launchCameraAsync(options);

      if (!result.canceled) {
        return result;
      } else {
        return null;
      }
    } catch (error: any) {
      console.error('Error taking picture:', error);
      return null;
    }
  },

  /**
   * Manipulates an image (e.g., resize, rotate, flip).
   * @param uri The URI of the image to manipulate.
   * @param actions An array of manipulation actions.
   * @param saveOptions Options for saving the manipulated image.
   * @returns The manipulated image, or null if an error occurred.
   */
  async manipulateImage(
    uri: string,
    actions: Parameters<typeof manipulateAsync>[1],
    saveOptions?: Parameters<typeof manipulateAsync>[2]
  ): Promise<FileSystem.FileSystemInfo | null> {
    try {
      const result = await manipulateAsync(uri, actions, saveOptions);
      return result;
    } catch (error: any) {
      console.error('Error manipulating image:', error);
      return null;
    }
  },

  /**
   * Gets the file information for a given URI.
   * @param uri The URI of the file.
   * @returns The file information, or null if an error occurred.
   */
  async getFileInfo(uri: string): Promise<FileSystem.FileSystemInfo | null> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(uri);
      return fileInfo;
    } catch (error: any) {
      console.error('Error getting file info:', error);
      return null;
    }
  },

  /**
   * Deletes a file at the specified URI.
   * @param uri The URI of the file to delete.
   */
  async deleteFile(uri: string): Promise<void> {
    try {
      await FileSystem.deleteAsync(uri);
    } catch (error: any) {
      console.error('Error deleting file:', error);
      throw new Error(`Failed to delete file ${uri}: ${error.message}`);
    }
  },

  /**
   * Converts a base64 string to a Blob (React Native alternative).
   * @param base64String The base64 string to convert.
   * @param contentType The content type of the Blob.
   * @returns A Promise that resolves with the Blob.
   */
  async base64ToBlob(base64String: string, contentType: string): Promise<any> {
    try {
      const response = await fetch(`data:${contentType};base64,${base64String}`);
      const blob = await response.blob();
      return blob;
    } catch (error: any) {
      console.error('Error converting base64 to Blob:', error);
      throw new Error(`Failed to convert base64 to Blob: ${error.message}`);
    }
  },

  /**
   * Generates a unique ID.
   * @returns A unique ID string.
   */
  generateUniqueId(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  },

  /**
   * Checks if a string is empty or contains only whitespace.
   * @param str The string to check.
   * @returns True if the string is empty or contains only whitespace, false otherwise.
   */
  isEmptyString(str: string | null | undefined): boolean {
    return !str || str.trim().length === 0;
  },

  /**
   * Validates an email address.
   * @param email The email address to validate.
   * @returns True if the email address is valid, false otherwise.
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Logs a message to the console (with a prefix for easy identification).
   * @param message The message to log.
   * @param optionalParams Optional parameters to pass to the console.log function.
   */
  log(message: string, ...optionalParams: any[]): void {
    console.log(`[API Utils]: ${message}`, ...optionalParams);
  },

  /**
   * Logs an error message to the console (with a prefix for easy identification).
   * @param message The error message to log.
   * @param optionalParams Optional parameters to pass to the console.error function.
   */
  error(message: string, ...optionalParams: any[]): void {
    console.error(`[API Utils - ERROR]: ${message}`, ...optionalParams);
  },

  /**
   * Delays execution for a specified number of milliseconds.
   * @param ms The number of milliseconds to delay.
   * @returns A Promise that resolves after the delay.
   */
  delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * Formats a number as currency.
   * @param amount The number to format.
   * @param currency The currency code (e.g., 'USD', 'EUR').
   * @param locale The locale to use for formatting (e.g., 'en-US', 'fr-FR').
   * @returns The formatted currency string.
   */
  formatCurrency(amount: number, currency: string, locale: string): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
    }).format(amount);
  },

  /**
   * Parses a JSON string.  Handles errors gracefully.
   * @param jsonString The JSON string to parse.
   * @returns The parsed JSON object, or null if an error occurred.
   */
  parseJson(jsonString: string): any {
    try {
      return JSON.parse(jsonString);
    } catch (error: any) {
      console.error('Error parsing JSON:', error);
      return null;
    }
  },

  /**
   * Stringifies a JSON object.  Handles errors gracefully.
   * @param jsonObject The JSON object to stringify.
   * @returns The stringified JSON string, or null if an error occurred.
   */
  stringifyJson(jsonObject: any): string | null {
    try {
      return JSON.stringify(jsonObject);
    } catch (error: any) {
      console.error('Error stringifying JSON:', error);
      return null;
    }
  },

  /**
   * Checks if a value is a number.
   * @param value The value to check.
   * @returns True if the value is a number, false otherwise.
   */
  isNumber(value: any): boolean {
    return typeof value === 'number' && isFinite(value);
  },

  /**
   * Clamps a number between a minimum and maximum value.
   * @param num The number to clamp.
   * @param min The minimum value.
   * @param max The maximum value.
   * @returns The clamped number.
   */
  clamp(num: number, min: number, max: number): number {
    return Math.min(Math.max(num, min), max);
  },

  /**
   * Generates a random integer between a minimum and maximum value (inclusive).
   * @param min The minimum value.
   * @param max The maximum value.
   * @returns A random integer.
   */
  getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  /**
   * Shuffles an array in place using the Fisher-Yates algorithm.
   * @param array The array to shuffle.
   */
  shuffleArray<T>(array: T[]): void {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  },

  /**
   * Converts a Date object to a string in ISO format.
   * @param date The Date object to convert.
   * @returns The date string in ISO format.
   */
  dateToISOString(date: Date): string {
    return date.toISOString();
  },

  /**
   * Converts a string in ISO format to a Date object.
   * @param dateString The date string in ISO format.
   * @returns The Date object.
   */
  isoStringToDate(dateString: string): Date {
    return new Date(dateString);
  },

  /**
   * Formats a Date object to a human-readable string.
   * @param date The Date object to format.
   * @param locale The locale to use for formatting (e.g., 'en-US', 'fr-FR').
   * @param options The formatting options.
   * @returns The formatted date string.
   */
  formatDate(date: Date, locale: string, options?: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(locale, options).format(date);
  },

  /**
   * Calculates the distance between two points (latitude/longitude) using the Haversine formula.
   * @param lat1 Latitude of the first point.
   * @param lon1 Longitude of the first point.
   * @param lat2 Latitude of the second point.
   * @param lon2 Longitude of the second point.
   * @returns The distance in kilometers.
   */
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.degreesToRadians(lat2 - lat1);
    const dLon = this.degreesToRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.degreesToRadians(lat1)) * Math.cos(this.degreesToRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance;
  },

  /**
   * Converts degrees to radians.
   * @param degrees The angle in degrees.
   * @returns The angle in radians.
   */
  degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  },

  /**
   * Checks if a URL is valid.
   * @param url The URL to check.
   * @returns True if the URL is valid, false otherwise.
   */
  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch (error: any) {
      return false;
    }
  },

  /**
   * Extracts the filename from a URL.
   * @param url The URL.
   * @returns The filename, or an empty string if the URL is invalid or doesn't contain a filename.
   */
  getFilenameFromUrl(url: string): string {
    try {
      const urlObject = new URL(url);
      const pathname = urlObject.pathname;
      const filename = pathname.substring(pathname.lastIndexOf('/') + 1);
      return filename;
    } catch (error: any) {
      return '';
    }
  },

  /**
   * Copies text to the clipboard (using Clipboard API).
   * @param text The text to copy.
   */
  async copyToClipboard(text: string): Promise<void> {
    try {
      await Clipboard.setStringAsync(text);
    } catch (error: any) {
      console.error('Error copying to clipboard:', error);
      throw new Error(`Failed to copy to clipboard: ${error.message}`);
    }
  },

  /**
   * Reads text from the clipboard (using Clipboard API).
   * @returns The text from the clipboard, or null if an error occurred.
   */
  async readFromClipboard(): Promise<string | null> {
    try {
      const content = await Clipboard.getStringAsync();
      return content;
    } catch (error: any) {
      console.error('Error reading from clipboard:', error);
      return null;
    }
  },

  /**
   * Checks if the device is connected to the internet.
   * @returns True if the device is connected to the internet, false otherwise.
   */
  async isInternetConnected(): Promise<boolean> {
    try {
      const netInfo = await NetInfo.fetch();
      return netInfo.isConnected !== null && netInfo.isConnected;
    } catch (error: any) {
      console.error('Error checking internet connection:', error);
      return false;
    }
  },

  /**
   * Listens for changes in internet connectivity.
   * @param callback A function to call when the internet connectivity changes.
   * @returns A function to unsubscribe from the listener.
   */
  addInternetConnectivityListener(callback: (isConnected: boolean) => void): () => void {
    const unsubscribe = NetInfo.addEventListener(state => {
      callback(state.isConnected !== null && state.isConnected);
    });
    return unsubscribe;
  },

  /**
   * Gets the device's unique ID (using Expo Device API).
   * @returns The device's unique ID, or null if an error occurred.
   */
  async getDeviceId(): Promise<string | null> {
    try {
      const deviceId = Device.osBuildId;
      return deviceId || null;
    } catch (error: any) {
      console.error('Error getting device ID:', error);
      return null;
    }
  },

  /**
   * Gets the device's name (using Expo Device API).
   * @returns The device's name, or null if an error occurred.
   */
  async getDeviceName(): Promise<string | null> {
    try {
      const deviceName = Device.deviceName;
      return deviceName || null;
    } catch (error: any) {
      console.error('Error getting device name:', error);
      return null;
    }
  },

  /**
   * Gets the device's operating system version (using Expo Device API).
   * @returns The device's operating system version, or null if an error occurred.
   */
  async getDeviceOsVersion(): Promise<string | null> {
    try {
      const osVersion = Device.osVersion;
      return osVersion || null;
    } catch (error: any) {
      console.error('Error getting device OS version:', error);
      return null;
    }
  },

  /**
   * Gets the device's platform (using React Native Platform API).
   * @returns The device's platform ('ios' or 'android').
   */
  getDevicePlatform(): string {
    return Platform.OS;
  },

  /**
   * Gets the device's screen dimensions (using React Native Dimensions API).
   * @returns An object containing the screen width and height.
   */
  getScreenDimensions(): { width: number; height: number } {
    const { width, height } = Dimensions.get('window');
    return { width, height };
  },

  /**
   * Opens a URL in the device's default browser.
   * @param url The URL to open.
   */
  async openUrl(url: string): Promise<void> {
    try {
      await Linking.openURL(url);
    } catch (error: any) {
      console.error('Error opening URL:', error);
      throw new Error(`Failed to open URL ${url}: ${error.message}`);
    }
  },

  /**
   * Sends an email using the device's default email client.
   * @param to The recipient's email address.
   * @param subject The email subject.
   * @param body The email body.
   */
  async sendEmail(to: string | string[], subject: string, body: string): Promise<void> {
    try {
      let url = `mailto:${Array.isArray(to) ? to.join(',') : to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      await Linking.openURL(url);
    } catch (error: any) {
      console.error('Error sending email:', error);
      throw new Error(`Failed to send email to ${to}: ${error.message}`);
    }
  },

  /**
   * Makes a phone call using the device's default phone app.
   * @param phoneNumber The phone number to call.
   */
  async makePhoneCall(phoneNumber: string): Promise<void> {
    try {
      let url = `tel:${phoneNumber}`;
      await Linking.openURL(url);
    } catch (error: any) {
      console.error('Error making phone call:', error);
      throw new Error(`Failed to make phone call to ${phoneNumber}: ${error.message}`);
    }
  },

  /**
   * Sends an SMS message using the device's default SMS app.
   * @param phoneNumber The phone number to send the SMS to.
   * @param message The SMS message.
   */
  async sendSms(phoneNumber: string, message: string): Promise<void> {
    try {
      let url = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`;
      await Linking.openURL(url);
    } catch (error: any) {
      console.error('Error sending SMS:', error);
      throw new Error(`Failed to send SMS to ${phoneNumber}: ${error.message}`);
    }
  },

  /**
   * Gets the app's version number (using Expo Constants API).
   * @returns The app's version number, or null if an error occurred.
   */
  getAppVersion(): string | undefined {
    return Constants.expoConfig?.version;
  },

  /**
   * Gets the app's name (using Expo Constants API).
   * @returns The app's name, or null if an error occurred.
   */
  getAppName(): string | undefined {
    return Constants.expoConfig?.name;
  },

  /**
   * Gets the app's bundle identifier (using Expo Constants API).
   * @returns The app's bundle identifier, or null if an error occurred.
   */
  getAppBundleId(): string | undefined {
    return Constants.expoConfig?.slug;
  },

  /**
   * Navigates to a specific screen using React Navigation.
   * @param navigation The navigation object.
   * @param screenName The name of the screen to navigate to.
   * @param params Optional parameters to pass to the screen.
   */
  navigateToScreen(navigation: any, screenName: string, params?: any): void {
    navigation.navigate(screenName, params);
  },

  /**
   * Displays an alert message.
   * @param title The alert title.
   * @param message The alert message.
   * @param buttons Optional array of buttons.
   * @param options Optional alert options.
   */
  showAlert(title: string, message: string, buttons?: AlertButton[], options?: AlertOptions): void {
    Alert.alert(title, message, buttons, options);
  },

  /**
   * Displays a toast message (using react-native-toast-message).
   * @param type The toast type ('success', 'info', 'warning', 'error').
   * @param text1 The main text of the toast.
   * @param text2 The secondary text of the toast.
   */
  showToast(type: 'success' | 'info' | 'warning' | 'error', text1: string, text2?: string): void {
    Toast.show({
      type: type,
      text1: text1,
      text2: text2,
    });
  },

  /**
   * Hides the keyboard.
   */
  hideKeyboard(): void {
    Keyboard.dismiss();
  },

  /**
   * Adds a keyboard listener.
   * @param onKeyboardShow A function to call when the keyboard is shown.
   * @param onKeyboardHide A function to call when the keyboard is hidden.
   * @returns An object containing the keyboard show and hide listeners.
   */
  addKeyboardListeners(
    onKeyboardShow: (height: number) => void,
    onKeyboardHide: () => void
  ): { keyboardShowListener: EmitterSubscription; keyboardHideListener: EmitterSubscription } {
    const keyboardShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      onKeyboardShow(e.endCoordinates.height);
    });
    const keyboardHideListener = Keyboard.addListener('keyboardDidHide', () => {
      onKeyboardHide();
    });
    return { keyboardShowListener, keyboardHideListener };
  },

  /**
   * Removes keyboard listeners.
   * @param keyboardShowListener The keyboard show listener.
   * @param keyboardHideListener The keyboard hide listener.
   */
  removeKeyboardListeners(keyboardShowListener: EmitterSubscription, keyboardHideListener: EmitterSubscription): void {
    keyboardShowListener.remove();
    keyboardHideListener.remove();
  },

  /**
   * Gets the current date and time.
   * @returns A Date object representing the current date and time.
   */
  getCurrentDateTime(): Date {
    return new Date();
  },

  /**
   * Formats a file size in bytes to a human-readable string (e.g., "1.2 MB").
   * @param bytes The file size in bytes.
   * @param decimals The number of decimal places to include.
   * @returns The formatted file size string.
   */
  formatFileSize(bytes: number, decimals = 2): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  },

  /**
   * Checks if a file exists at the specified URI.
   * @param uri The URI of the file to check.
   * @returns True if the file exists, false otherwise.
   */
  async checkIfFileExists(uri: string): Promise<boolean> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(uri);
      return fileInfo.exists;
    } catch (error: any) {
      console.error('Error checking if file exists:', error);
      return false;
    }
  },

  /**
   * Creates a directory at the specified URI.
   * @param uri The URI of the directory to create.
   * @param options Options for creating the directory.
   */
  async createDirectory(uri: string, options?: FileSystem.MakeDirectoryOptions): Promise<void> {
    try {
      await FileSystem.makeDirectoryAsync(uri, options);
    } catch (error: any) {
      console.error('Error creating directory:', error);
      throw new Error(`Failed to create directory ${uri}: ${error.message}`);
    }
  },

  /**
   * Deletes a directory at the specified URI.
   * @param uri The URI of the directory to delete.
   * @param options Options for deleting the directory.
   */
  async deleteDirectory(uri: string, options?: FileSystem.DeleteOptions): Promise<void> {
    try {
      await FileSystem.deleteAsync(uri, options);
    } catch (error: any) {
      console.error('Error deleting directory:', error);
      throw new Error(`Failed to delete directory ${uri}: ${error.message}`);
    }
  },

  /**
   * Lists the contents of a directory at the specified URI.
   * @param uri The URI of the directory to list.
   * @returns An array of filenames in the directory, or null if an error occurred.
   */
  async readDirectory(uri: string): Promise<string[] | null> {
    try {
      const contents = await FileSystem.readDirectoryAsync(uri);
      return contents;
    } catch (error: any) {
      console.error('Error reading directory:', error);
      return null;
    }
  },

  /**
   * Moves a file from one URI to another.
   * @param fromUri The URI of the file to move.
   * @param toUri The URI to move the file to.
   * @param options Options for moving the file.
   */
  async moveFile(fromUri: string, toUri: string, options?: FileSystem.MoveOptions): Promise<void> {
    try {
      await FileSystem.moveAsync({ from: fromUri, to: toUri, ...options });
    } catch (error: any) {
      console.error('Error moving file:', error);
      throw new Error(`Failed to move file from ${fromUri} to ${toUri}: ${error.message}`);
    }
  },

  /**
   * Copies a file from one URI to another.
   * @param fromUri The URI of the file to copy.
   * @param toUri The URI to copy the file to.
   */
  async copyFile(fromUri: string, toUri: string): Promise<void> {
    try {
      await FileSystem.copyAsync({ from: fromUri, to: toUri });
    } catch (error: any) {
      console.error('Error copying file:', error);
      throw new Error(`Failed to copy file from ${fromUri} to ${toUri}: ${error.message}`);
    }
  },

  /**
   * Gets the MIME type of a file from its URI.
   * @param uri The URI of the file.
   * @returns The MIME type of the file, or null if it cannot be determined.
   */
  async getMimeType(uri: string): Promise<string | null> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(uri);
      if (fileInfo.exists) {
        const fileExtension = uri.split('.').pop()?.toLowerCase();
        if (fileExtension) {
          return mime.getType(fileExtension) || null;
        }
      }
      return null;
    } catch (error: any) {
      console.error('Error getting MIME type:', error);
      return null;
    }
  },

  /**
   * Converts a file to a base64 string.
   * @param uri The URI of the file.
   * @returns The base64 string representation of the file, or null if an error occurred.
   */
  async fileToBase64(uri: string): Promise<string | null> {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
      return base64;
    } catch (error: any) {
      console.error('Error converting file to base64:', error);
      return null;
    }
  },

  /**
   * Checks if a given value is an object.
   * @param item The value to check.
   * @returns True if the value is an object, false otherwise.
   */
  isObject(item: any): boolean {
    return (item && typeof item === 'object' && !Array.isArray(item));
  },

  /**
   * Deep merges two
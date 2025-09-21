// Converted React Native utils file
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, Linking } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as IntentLauncher from 'expo-intent-launcher';
import React from 'react';

// React Native utility functions
export const helpers = {
  /**
   * Stores data in AsyncStorage.
   * @param key The key to store the data under.
   * @param value The data to store (must be stringifiable).
   */
  storeData: async (key: string, value: any): Promise<void> => {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
      console.error('Error storing data:', e);
      throw new Error('Failed to store data.');
    }
  },

  /**
   * Retrieves data from AsyncStorage.
   * @param key The key to retrieve the data from.
   * @returns The retrieved data, or null if not found.
   */
  getData: async (key: string): Promise<any | null> => {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('Error getting data:', e);
      return null;
    }
  },

  /**
   * Removes data from AsyncStorage.
   * @param key The key to remove.
   */
  removeData: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing data:', e);
      throw new Error('Failed to remove data.');
    }
  },

  /**
   * Opens a URL in the device's default browser.
   * @param url The URL to open.
   */
  openURL: async (url: string): Promise<void> => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        console.error("Don't know how to open URI: " + url);
        throw new Error("Don't know how to open URI: " + url);
      }
    } catch (e) {
      console.error('Error opening URL:', e);
      throw new Error('Failed to open URL.');
    }
  },

  /**
   * Downloads a file from a URL to the device's file system.
   * @param url The URL of the file to download.
   * @param fileName The name to save the file as.
   * @returns The local URI of the downloaded file.
   */
  downloadFile: async (url: string, fileName: string): Promise<string> => {
    try {
      const fileUri = FileSystem.documentDirectory + fileName;
      const { uri } = await FileSystem.downloadAsync(url, fileUri);
      return uri;
    } catch (e) {
      console.error('Error downloading file:', e);
      throw new Error('Failed to download file.');
    }
  },

  /**
   * Allows the user to pick a document from their device.
   * @returns The picked document, or null if the user cancelled.
   */
  pickDocument: async (): Promise<DocumentPicker.DocumentResult | null> => {
    try {
      const result = await DocumentPicker.getDocumentAsync();

      if (result.type === 'success') {
        return result;
      } else {
        return null; // User cancelled
      }
    } catch (e) {
      console.error('Error picking document:', e);
      return null;
    }
  },

  /**
   * Reads the content of a file as a string.
   * @param fileUri The URI of the file to read.
   * @returns The content of the file as a string.
   */
  readFile: async (fileUri: string): Promise<string> => {
    try {
      const content = await FileSystem.readAsStringAsync(fileUri);
      return content;
    } catch (e) {
      console.error('Error reading file:', e);
      throw new Error('Failed to read file.');
    }
  },

  /**
   * Writes a string to a file.
   * @param fileUri The URI of the file to write to.
   * @param content The content to write to the file.
   */
  writeFile: async (fileUri: string, content: string): Promise<void> => {
    try {
      await FileSystem.writeAsStringAsync(fileUri, content);
    } catch (e) {
      console.error('Error writing file:', e);
      throw new Error('Failed to write file.');
    }
  },

  /**
   * Deletes a file.
   * @param fileUri The URI of the file to delete.
   */
  deleteFile: async (fileUri: string): Promise<void> => {
    try {
      await FileSystem.deleteAsync(fileUri);
    } catch (e) {
      console.error('Error deleting file:', e);
      throw new Error('Failed to delete file.');
    }
  },

  /**
   * Checks if a file exists.
   * @param fileUri The URI of the file to check.
   * @returns True if the file exists, false otherwise.
   */
  fileExists: async (fileUri: string): Promise<boolean> => {
    try {
      const fileInfo = await FileSystem.getInfoAsync(fileUri);
      return fileInfo.exists;
    } catch (e) {
      console.error('Error checking file existence:', e);
      return false;
    }
  },

  /**
   * Opens the device's settings.  Android only.
   */
  openSettings: async (): Promise<void> => {
    if (Platform.OS === 'android') {
      try {
        await IntentLauncher.startActivityAsync(
          IntentLauncher.ACTION_APPLICATION_DETAILS_SETTINGS,
          { data: 'package:your.app.package.name' } // Replace with your app's package name
        );
      } catch (e) {
        console.error('Error opening settings:', e);
        throw new Error('Failed to open settings.');
      }
    } else {
      // iOS doesn't allow directly opening settings to a specific app's settings.
      // You can only open the general settings app.
      try {
        await Linking.openSettings();
      } catch (e) {
        console.error('Error opening settings:', e);
        throw new Error('Failed to open settings.');
      }
    }
  },

  /**
   * Gets the platform the app is running on.
   * @returns 'ios' | 'android' | 'web' | 'windows' | 'macos' | 'default'
   */
  getPlatform: (): string => {
    return Platform.OS;
  },

  /**
   * Checks if the app is running on a specific platform.
   * @param platform The platform to check for.
   * @returns True if the app is running on the specified platform, false otherwise.
   */
  isPlatform: (platform: 'ios' | 'android' | 'web' | 'windows' | 'macos'): boolean => {
    return Platform.OS === platform;
  },
};
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/constants/api';

export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('SecureStore setItem error:', error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('SecureStore removeItem error:', error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN),
        SecureStore.deleteItemAsync(STORAGE_KEYS.REFRESH_TOKEN),
        SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA),
      ]);
    } catch (error) {
      console.error('SecureStore clearAll error:', error);
    }
  },
};

export const authStorage = {
  async getToken(): Promise<string | null> {
    return secureStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  async setToken(token: string): Promise<void> {
    return secureStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },

  async getRefreshToken(): Promise<string | null> {
    return secureStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  async setRefreshToken(token: string): Promise<void> {
    return secureStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
  },

  async getUserData(): Promise<string | null> {
    return secureStorage.getItem(STORAGE_KEYS.USER_DATA);
  },

  async setUserData(userData: string): Promise<void> {
    return secureStorage.setItem(STORAGE_KEYS.USER_DATA, userData);
  },

  async clearAuth(): Promise<void> {
    return secureStorage.clearAll();
  },
};
// Storage service for handling local storage and session storage

import { STORAGE_KEYS } from '../../utils/constants';

/**
 * Storage service class
 */
class StorageService {
  /**
   * Set item in localStorage
   */
  setItem(key: string, value: unknown): void {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error setting localStorage item:', error);
    }
  }

  /**
   * Get item from localStorage
   */
  getItem<T = unknown>(key: string, defaultValue?: T): T | null {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue || null;
      return JSON.parse(item);
    } catch (error) {
      console.error('Error getting localStorage item:', error);
      return defaultValue || null;
    }
  }

  /**
   * Remove item from localStorage
   */
  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing localStorage item:', error);
    }
  }

  /**
   * Clear all localStorage
   */
  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }

  /**
   * Set item in sessionStorage
   */
  setSessionItem(key: string, value: unknown): void {
    try {
      const serializedValue = JSON.stringify(value);
      sessionStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error setting sessionStorage item:', error);
    }
  }

  /**
   * Get item from sessionStorage
   */
  getSessionItem<T = unknown>(key: string, defaultValue?: T): T | null {
    try {
      const item = sessionStorage.getItem(key);
      if (item === null) return defaultValue || null;
      return JSON.parse(item);
    } catch (error) {
      console.error('Error getting sessionStorage item:', error);
      return defaultValue || null;
    }
  }

  /**
   * Remove item from sessionStorage
   */
  removeSessionItem(key: string): void {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing sessionStorage item:', error);
    }
  }

  /**
   * Clear all sessionStorage
   */
  clearSession(): void {
    try {
      sessionStorage.clear();
    } catch (error) {
      console.error('Error clearing sessionStorage:', error);
    }
  }

  /**
   * Check if storage is available
   */
  isStorageAvailable(): boolean {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get storage size in bytes
   */
  getStorageSize(): number {
    let total = 0;
    for (const key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return total;
  }

  /**
   * Get all keys from localStorage
   */
  getAllKeys(): string[] {
    return Object.keys(localStorage);
  }

  /**
   * Get all keys from sessionStorage
   */
  getAllSessionKeys(): string[] {
    return Object.keys(sessionStorage);
  }

  // Convenience methods for common storage operations

  /**
   * Set user preferences
   */
  setUserPreferences(preferences: Record<string, unknown>): void {
    this.setItem(STORAGE_KEYS.USER_PREFERENCES, preferences);
  }

  /**
   * Get user preferences
   */
  getUserPreferences(): Record<string, unknown> {
    return this.getItem(STORAGE_KEYS.USER_PREFERENCES, {}) || {};
  }

  /**
   * Set theme
   */
  setTheme(theme: string): void {
    this.setItem(STORAGE_KEYS.THEME, theme);
  }

  /**
   * Get theme
   */
  getTheme(): string {
    return this.getItem(STORAGE_KEYS.THEME, 'light') || 'light';
  }

  /**
   * Set language
   */
  setLanguage(language: string): void {
    this.setItem(STORAGE_KEYS.LANGUAGE, language);
  }

  /**
   * Get language
   */
  getLanguage(): string {
    return this.getItem(STORAGE_KEYS.LANGUAGE, 'en') || 'en';
  }

  /**
   * Set sidebar collapsed state
   */
  setSidebarCollapsed(collapsed: boolean): void {
    this.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, collapsed);
  }

  /**
   * Get sidebar collapsed state
   */
  getSidebarCollapsed(): boolean {
    return this.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, false) || false;
  }
}

// Create and export singleton instance
export const storageService = new StorageService();

// Export the class for testing
export { StorageService };

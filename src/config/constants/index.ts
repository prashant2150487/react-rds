// Application constants

export const APP_CONSTANTS = {
  // Application metadata
  APP_NAME: 'Enterprise React App',
  APP_VERSION: '1.0.0',
  APP_DESCRIPTION: 'Enterprise-level React application with modern architecture',
  
  // API configuration
  API_TIMEOUT: 10000,
  API_RETRY_ATTEMPTS: 3,
  API_RETRY_DELAY: 1000,
  
  // Authentication
  TOKEN_EXPIRY_BUFFER: 5 * 60 * 1000, // 5 minutes
  REFRESH_TOKEN_THRESHOLD: 10 * 60 * 1000, // 10 minutes
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
  
  // File uploads
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  
  // Form validation
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 30,
  
  // UI/UX
  DEBOUNCE_DELAY: 300,
  TOAST_DURATION: 5000,
  MODAL_ANIMATION_DURATION: 200,
  
  // Feature flags
  FEATURES: {
    DARK_MODE: true,
    MULTI_LANGUAGE: true,
    ANALYTICS: true,
    PUSH_NOTIFICATIONS: false,
    OFFLINE_SUPPORT: false,
  },
  
  // Cache
  CACHE_DURATION: {
    SHORT: 5 * 60 * 1000, // 5 minutes
    MEDIUM: 30 * 60 * 1000, // 30 minutes
    LONG: 24 * 60 * 60 * 1000, // 24 hours
  },
  
  // Error messages
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Network error. Please check your connection.',
    SERVER_ERROR: 'Server error. Please try again later.',
    VALIDATION_ERROR: 'Please check your input and try again.',
    AUTH_ERROR: 'Authentication failed. Please log in again.',
    PERMISSION_ERROR: 'You do not have permission to perform this action.',
    NOT_FOUND: 'The requested resource was not found.',
    TIMEOUT_ERROR: 'Request timeout. Please try again.',
  },
  
  // Success messages
  SUCCESS_MESSAGES: {
    SAVED: 'Changes saved successfully.',
    CREATED: 'Item created successfully.',
    UPDATED: 'Item updated successfully.',
    DELETED: 'Item deleted successfully.',
    LOGGED_IN: 'Welcome back!',
    LOGGED_OUT: 'You have been logged out.',
  },
} as const;

export type AppConstants = typeof APP_CONSTANTS;

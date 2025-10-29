// Environment configuration

export const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  STAGING: 'staging',
  PRODUCTION: 'production',
  TEST: 'test',
} as const;

export type Environment = typeof ENVIRONMENTS[keyof typeof ENVIRONMENTS];

/**
 * Get current environment
 */
export const getCurrentEnvironment = (): Environment => {
  const env = import.meta.env.MODE;
  
  switch (env) {
    case 'development':
      return ENVIRONMENTS.DEVELOPMENT;
    case 'staging':
      return ENVIRONMENTS.STAGING;
    case 'production':
      return ENVIRONMENTS.PRODUCTION;
    case 'test':
      return ENVIRONMENTS.TEST;
    default:
      return ENVIRONMENTS.DEVELOPMENT;
  }
};

/**
 * Environment-specific configurations
 */
export const ENV_CONFIG = {
  [ENVIRONMENTS.DEVELOPMENT]: {
    API_BASE_URL: 'http://localhost:3000/api',
    DEBUG_MODE: true,
    LOG_LEVEL: 'debug',
    ENABLE_ANALYTICS: false,
  },
  [ENVIRONMENTS.STAGING]: {
    API_BASE_URL: 'https://staging-api.example.com/api',
    DEBUG_MODE: true,
    LOG_LEVEL: 'info',
    ENABLE_ANALYTICS: true,
  },
  [ENVIRONMENTS.PRODUCTION]: {
    API_BASE_URL: 'https://api.example.com/api',
    DEBUG_MODE: false,
    LOG_LEVEL: 'error',
    ENABLE_ANALYTICS: true,
  },
  [ENVIRONMENTS.TEST]: {
    API_BASE_URL: 'http://localhost:3001/api',
    DEBUG_MODE: true,
    LOG_LEVEL: 'debug',
    ENABLE_ANALYTICS: false,
  },
} as const;

/**
 * Get environment-specific configuration
 */
export const getEnvConfig = () => {
  const currentEnv = getCurrentEnvironment();
  return ENV_CONFIG[currentEnv];
};

/**
 * Check if current environment is development
 */
export const isDevelopment = (): boolean => {
  return getCurrentEnvironment() === ENVIRONMENTS.DEVELOPMENT;
};

/**
 * Check if current environment is production
 */
export const isProduction = (): boolean => {
  return getCurrentEnvironment() === ENVIRONMENTS.PRODUCTION;
};

/**
 * Check if current environment is staging
 */
export const isStaging = (): boolean => {
  return getCurrentEnvironment() === ENVIRONMENTS.STAGING;
};

/**
 * Check if current environment is test
 */
export const isTest = (): boolean => {
  return getCurrentEnvironment() === ENVIRONMENTS.TEST;
};

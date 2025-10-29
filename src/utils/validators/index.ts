// Validation utility functions

import { VALIDATION } from '../constants';

/**
 * Validation result interface
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Generic validator function type
 */
export type Validator<T = unknown> = (value: T) => ValidationResult;

/**
 * Create a validator that checks if a value is required
 */
export const required = (message: string = 'This field is required'): Validator => {
  return (value: unknown): ValidationResult => {
    const isValid = value !== null && value !== undefined && value !== '';
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Create a validator that checks minimum length
 */
export const minLength = (min: number, message?: string): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid = value.length >= min;
    return {
      isValid,
      errors: isValid ? [] : [message || `Must be at least ${min} characters long`],
    };
  };
};

/**
 * Create a validator that checks maximum length
 */
export const maxLength = (max: number, message?: string): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid =value.length <= max;
    return {
      isValid,
      errors: isValid ? [] : [message || `Must be no more than ${max} characters long`],
    };
  };
};

/**
 * Create a validator that checks email format
 */
export const email = (message: string = 'Please enter a valid email address'): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid = VALIDATION.EMAIL_REGEX.test(value);
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Create a validator that checks phone number format
 */
export const phone = (message: string = 'Please enter a valid phone number'): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid = VALIDATION.PHONE_REGEX.test(value);
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Create a validator that checks URL format
 */
export const url = (message: string = 'Please enter a valid URL'): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid = VALIDATION.URL_REGEX.test(value);
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Create a validator that checks if a value matches a pattern
 */
export const pattern = (regex: RegExp, message: string): Validator<string> => {
  return (value: string): ValidationResult => {
    const isValid = regex.test(value);
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Create a validator that checks if a value is within a range
 */
export const range = (min: number, max: number, message?: string): Validator<number> => {
  return (value: number): ValidationResult => {
    const isValid = value >= min && value <= max;
    return {
      isValid,
      errors: isValid ? [] : [message || `Must be between ${min} and ${max}`],
    };
  };
};

/**
 * Create a validator that checks if a value is one of the allowed values
 */
export const oneOf = (allowedValues: unknown[], message?: string): Validator => {
  return (value: unknown): ValidationResult => {
    const isValid = allowedValues.includes(value);
    return {
      isValid,
      errors: isValid ? [] : [message || `Must be one of: ${allowedValues.join(', ')}`],
    };
  };
};

/**
 * Create a validator that checks if two values match
 */
export const match = (otherValue: unknown, message: string = 'Values do not match'): Validator => {
  return (value: unknown): ValidationResult => {
    const isValid = value === otherValue;
    return {
      isValid,
      errors: isValid ? [] : [message],
    };
  };
};

/**
 * Combine multiple validators
 */
export const combineValidators = (...validators: Validator[]): Validator => {
  return (value: unknown): ValidationResult => {
    const errors: string[] = [];
    
    for (const validator of validators) {
      const result = validator(value);
      if (!result.isValid) {
        errors.push(...result.errors);
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  };
};

/**
 * Password strength validator
 */
export const passwordStrength = (): Validator<string> => {
  return (value: string): ValidationResult => {
    const errors: string[] = [];
    
    if (value.length < VALIDATION.PASSWORD_MIN_LENGTH) {
      errors.push(`Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters long`);
    }
    
    if (value.length > VALIDATION.PASSWORD_MAX_LENGTH) {
      errors.push(`Password must be no more than ${VALIDATION.PASSWORD_MAX_LENGTH} characters long`);
    }
    
    if (!/(?=.*[a-z])/.test(value)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    
    if (!/(?=.*[A-Z])/.test(value)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    
    if (!/(?=.*\d)/.test(value)) {
      errors.push('Password must contain at least one number');
    }
    
    if (!/(?=.*[@$!%*?&])/.test(value)) {
      errors.push('Password must contain at least one special character (@$!%*?&)');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  };
};

/**
 * Validate form data against a schema
 */
export const validateForm = <T extends Record<string, unknown>>(
  data: T,
  schema: Record<keyof T, Validator[]>
): { isValid: boolean; errors: Record<keyof T, string[]> } => {
  const errors: Record<keyof T, string[]> = {} as Record<keyof T, string[]>;
  let isValid = true;
  
  for (const [field, validators] of Object.entries(schema)) {
    const fieldErrors: string[] = [];
    
    for (const validator of validators) {
      const result = validator(data[field as keyof T]);
      if (!result.isValid) {
        fieldErrors.push(...result.errors);
      }
    }
    
    errors[field as keyof T] = fieldErrors;
    if (fieldErrors.length > 0) {
      isValid = false;
    }
  }
  
  return { isValid, errors };
};

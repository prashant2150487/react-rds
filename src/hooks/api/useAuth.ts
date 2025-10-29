// Custom hook for authentication

import { useState, useEffect, useCallback } from 'react';
import { authService } from '../../services/auth';
import type { User, LoginRequest, RegisterRequest } from '../../types/api';

/**
 * Auth hook state interface
 */
interface UseAuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

/**
 * Auth hook return type
 */
interface UseAuthReturn extends UseAuthState {
  login: (credentials: LoginRequest) => Promise<boolean>;
  register: (userData: RegisterRequest) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
  clearError: () => void;
}

/**
 * Custom hook for authentication
 */
export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<UseAuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const user = await authService.getCurrentUser();
          setState({
            user,
            isAuthenticated: !!user,
            loading: false,
            error: null,
          });
        } else {
          setState({
            user: null,
            isAuthenticated: false,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        setState({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: error instanceof Error ? error.message : 'Authentication check failed',
        });
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (credentials: LoginRequest): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const response = await authService.login(credentials);
      if (response) {
        const user = await authService.getCurrentUser();
        setState({
          user,
          isAuthenticated: true,
          loading: false,
          error: null,
        });
        return true;
      } else {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Invalid credentials',
        }));
        return false;
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      return false;
    }
  }, []);

  const register = useCallback(async (userData: RegisterRequest): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const user = await authService.register(userData);
      if (user) {
        setState({
          user,
          isAuthenticated: true,
          loading: false,
          error: null,
        });
        return true;
      } else {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Registration failed',
        }));
        return false;
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      }));
      return false;
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setState(prev => ({ ...prev, loading: true }));

    try {
      await authService.logout();
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      }));
    }
  }, []);

  const refreshToken = useCallback(async (): Promise<boolean> => {
    try {
      const newToken = await authService.refreshToken();
      if (newToken) {
        const user = await authService.getCurrentUser();
        setState(prev => ({
          ...prev,
          user,
          isAuthenticated: true,
        }));
        return true;
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          loading: false,
          error: 'Token refresh failed',
        });
        return false;
      }
    } catch (error) {
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: error instanceof Error ? error.message : 'Token refresh failed',
      });
      return false;
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    login,
    register,
    logout,
    refreshToken,
    clearError,
  };
}

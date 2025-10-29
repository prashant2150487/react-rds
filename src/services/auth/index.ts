// Authentication service

import { apiClient } from '../api';
import { AUTH_CONFIG } from '../../utils/constants';
import type { LoginRequest, LoginResponse, RegisterRequest, User, ChangePasswordRequest, ForgotPasswordRequest, ResetPasswordRequest } from '../../types/api';

/**
 * Authentication service class
 */
class AuthService {
  /**
   * Login user
   */
  async login(credentials: LoginRequest): Promise<LoginResponse | null> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    
    if (response.success && response.data) {
      // Store tokens
      this.setTokens(response.data.accessToken, response.data.refreshToken);
      return response.data;
    }
    
    return null;
  }

  /**
   * Register user
   */
  async register(userData: RegisterRequest): Promise<User | null> {
    const response = await apiClient.post<User>('/auth/register', userData);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    return null;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearTokens();
    }
  }

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<User | null> {
    const response = await apiClient.get<User>('/auth/me');
    
    if (response.success && response.data) {
      return response.data;
    }
    
    return null;
  }

  /**
   * Refresh access token
   */
  async refreshToken(): Promise<string | null> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) return null;

    const response = await apiClient.post<{ accessToken: string }>('/auth/refresh', {
      refreshToken,
    });

    if (response.success && response.data) {
      this.setAccessToken(response.data.accessToken);
      return response.data.accessToken;
    }

    return null;
  }

  /**
   * Change password
   */
  async changePassword(passwordData: ChangePasswordRequest): Promise<boolean> {
    const response = await apiClient.post('/auth/change-password', passwordData);
    return response.success;
  }

  /**
   * Forgot password
   */
  async forgotPassword(email: ForgotPasswordRequest): Promise<boolean> {
    const response = await apiClient.post('/auth/forgot-password', email);
    return response.success;
  }

  /**
   * Reset password
   */
  async resetPassword(resetData: ResetPasswordRequest): Promise<boolean> {
    const response = await apiClient.post('/auth/reset-password', resetData);
    return response.success;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    return !!token && !this.isTokenExpired(token);
  }

  /**
   * Get access token
   */
  getAccessToken(): string | null {
    return localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
  }

  /**
   * Get refresh token
   */
  getRefreshToken(): string | null {
    return localStorage.getItem(AUTH_CONFIG.REFRESH_TOKEN_KEY);
  }

  /**
   * Set tokens
   */
  private setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, accessToken);
    localStorage.setItem(AUTH_CONFIG.REFRESH_TOKEN_KEY, refreshToken);
    
    // Set authorization header
    apiClient.setAuthToken(accessToken);
  }

  /**
   * Set access token
   */
  private setAccessToken(accessToken: string): void {
    localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, accessToken);
    apiClient.setAuthToken(accessToken);
  }

  /**
   * Clear all tokens
   */
  private clearTokens(): void {
    localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
    localStorage.removeItem(AUTH_CONFIG.REFRESH_TOKEN_KEY);
    apiClient.removeAuthToken();
  }

  /**
   * Check if token is expired
   */
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch {
      return true;
    }
  }

  /**
   * Get token expiration time
   */
  getTokenExpiration(): Date | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  }

  /**
   * Check if token needs refresh
   */
  needsRefresh(): boolean {
    const expiration = this.getTokenExpiration();
    if (!expiration) return true;

    const now = new Date();
    const timeUntilExpiry = expiration.getTime() - now.getTime();
    return timeUntilExpiry < AUTH_CONFIG.TOKEN_EXPIRY_BUFFER;
  }
}

// Create and export singleton instance
export const authService = new AuthService();

// Export the class for testing
export { AuthService };


import axios, { AxiosError, AxiosRequestConfig } from 'axios';

// Base URL from environment variable
// The base URL is "https://kogidi-be.onrender.com"
const API_BASE_URL = "https://kogidi-be.onrender.com";

/**
 * Axios instance configured for API requests
 * - withCredentials: true ensures cookies are sent with every request
 * - baseURL: API endpoint from environment variable
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important: Sends cookies with cross-origin requests
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response, // Return successful responses as-is
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    
    // If the error is unauthorized and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log('Token expired, attempting refresh...');
      
      try {
        // Mark that we've tried refresh for this request
        originalRequest._retry = true;
        
        // Send refresh token request
        await api.post('/api/v1/auth/refresh/');
        
        // After refresh, retry the original request
        return api(originalRequest);
      } catch (refreshError) {
        // If refresh failed, we have a permanent authentication issue
        console.error('Token refresh failed', refreshError);
        
        // Clear any application state
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        
        // Redirect to login page
        window.location.href = '/login';
        
        return Promise.reject(refreshError);
      }
    }
    
    // Handle 403 Forbidden - user authenticated but unauthorized for this resource
    if (error.response?.status === 403) {
      console.error('Permission denied', error);
      // Let components handle 403 errors, but could also redirect
    }
    
    // Pass through all other errors
    return Promise.reject(error);
  }
);

export default api;

/**
 * Security Notes:
 * 
 * HttpOnly Cookie: Prevents client-side JavaScript from accessing the cookie,
 * protecting against XSS attacks. Only the browser can send it with HTTP requests.
 * 
 * Secure Flag: Ensures cookies are only sent over HTTPS, preventing
 * man-in-the-middle attacks on unencrypted connections.
 * 
 * SameSite=Lax: Restricts when cookies are sent in cross-site requests,
 * mitigating CSRF attacks while still allowing normal navigation.
 * 
 * TTL (Time to Live): Enforced server-side. The server sets expiration
 * timestamps in the JWT payload and verifies them on each request.
 * - access_token: Short-lived (30 min) for active sessions
 * - refresh_token: Longer-lived (7 days) for session persistence
 */

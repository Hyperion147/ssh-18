import apiClient from '../lib/axios';
import type { User } from '../types/auth';

/**
 * API Service for making HTTP requests
 * Uses axios client with automatic token management
 */
class ApiService {
  /**
   * Get current user profile
   */
  async getUserProfile(): Promise<User> {
    const response = await apiClient.get('/user');
    return response.data.user;
  }

  /**
   * Update user profile
   */
  async updateUserProfile(data: Partial<User>): Promise<User> {
    const response = await apiClient.patch('/user', data);
    return response.data.user;
  }

  /**
   * Get user orders
   */
  async getUserOrders() {
    const response = await apiClient.get('/orders');
    return response.data;
  }

  /**
   * Create a new order
   */
  async createOrder(orderData: any) {
    const response = await apiClient.post('/orders', orderData);
    return response.data;
  }

  /**
   * Get order by ID
   */
  async getOrderById(orderId: string) {
    const response = await apiClient.get(`/orders/${orderId}`);
    return response.data;
  }

  /**
   * Generic GET request
   */
  async get<T = any>(url: string, config?: any): Promise<T> {
    const response = await apiClient.get(url, config);
    return response.data;
  }

  /**
   * Generic POST request
   */
  async post<T = any>(url: string, data?: any, config?: any): Promise<T> {
    const response = await apiClient.post(url, data, config);
    return response.data;
  }

  /**
   * Generic PUT request
   */
  async put<T = any>(url: string, data?: any, config?: any): Promise<T> {
    const response = await apiClient.put(url, data, config);
    return response.data;
  }

  /**
   * Generic PATCH request
   */
  async patch<T = any>(url: string, data?: any, config?: any): Promise<T> {
    const response = await apiClient.patch(url, data, config);
    return response.data;
  }

  /**
   * Generic DELETE request
   */
  async delete<T = any>(url: string, config?: any): Promise<T> {
    const response = await apiClient.delete(url, config);
    return response.data;
  }
}

export const apiService = new ApiService();

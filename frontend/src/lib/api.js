const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth methods
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async register(name, email, password) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async logout() {
    this.setToken(null);
  }

  // Sneakers methods
  async searchSneakers(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/sneakers/search?${queryString}`);
  }

  async getSneakerById(id) {
    return this.request(`/sneakers/${id}`);
  }

  async getFeaturedSneakers() {
    return this.request('/sneakers/featured');
  }

  async getTrendingSneakers() {
    return this.request('/sneakers/trending');
  }

  async addToFavorites(sneakerId) {
    return this.request(`/sneakers/${sneakerId}/favorite`, {
      method: 'POST',
    });
  }

  async removeFromFavorites(sneakerId) {
    return this.request(`/sneakers/${sneakerId}/favorite`, {
      method: 'DELETE',
    });
  }

  async getUserFavorites() {
    return this.request('/sneakers/user/favorites');
  }

  // Stores methods
  async getStores() {
    return this.request('/stores');
  }

  async getStoreById(id) {
    return this.request(`/stores/${id}`);
  }

  async getCheapestSneakersByStore(storeId) {
    return this.request(`/stores/${storeId}/cheapest`);
  }

  async getPricesForSneaker(sneakerId) {
    return this.request(`/stores/prices/${sneakerId}`);
  }
}

export const apiClient = new ApiClient();


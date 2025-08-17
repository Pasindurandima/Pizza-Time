const API_BASE_URL = 'http://localhost:5000/api';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// Pizza API functions
export const pizzaAPI = {
  // Get all pizzas
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, value);
      }
    });
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/pizzas${query}`);
  },

  // Get single pizza
  getById: (id) => apiRequest(`/pizzas/${id}`),

  // Create pizza (admin)
  create: (pizzaData) => apiRequest('/pizzas', {
    method: 'POST',
    body: JSON.stringify(pizzaData),
  }),

  // Update pizza (admin)
  update: (id, pizzaData) => apiRequest(`/pizzas/${id}`, {
    method: 'PUT',
    body: JSON.stringify(pizzaData),
  }),

  // Delete pizza (admin)
  delete: (id) => apiRequest(`/pizzas/${id}`, {
    method: 'DELETE',
  }),
};

// Order API functions
export const orderAPI = {
  // Create new order
  create: (orderData) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),

  // Get all orders
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, value);
      }
    });
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/orders${query}`);
  },

  // Get single order by ID
  getById: (id) => apiRequest(`/orders/${id}`),

  // Get order by order number
  getByOrderNumber: (orderNumber) => apiRequest(`/orders/number/${orderNumber}`),

  // Update order status
  updateStatus: (id, status) => apiRequest(`/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }),

  // Cancel order
  cancel: (id) => apiRequest(`/orders/${id}`, {
    method: 'DELETE',
  }),
};

// User API functions (if needed)
export const userAPI = {
  // Register user
  register: (userData) => apiRequest('/users/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // Login user
  login: (credentials) => apiRequest('/users/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  // Get user profile
  getProfile: (token) => apiRequest('/users/profile', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }),
};

// Payment API functions
export const paymentAPI = {
  // Create payment intent
  createPaymentIntent: (amount, orderData) => apiRequest('/payments/create-payment-intent', {
    method: 'POST',
    body: JSON.stringify({ amount, orderData }),
  }),

  // Confirm payment
  confirmPayment: (paymentIntentId, orderId) => apiRequest('/payments/confirm-payment', {
    method: 'POST',
    body: JSON.stringify({ paymentIntentId, orderId }),
  }),

  // Get Stripe config
  getConfig: () => apiRequest('/payments/config'),
};

// Health check
export const healthCheck = () => apiRequest('/health');

export default {
  pizzaAPI,
  orderAPI,
  userAPI,
  paymentAPI,
  healthCheck,
};
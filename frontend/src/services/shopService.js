const BASE_URL = "http://localhost:8081";

const getToken = () => {
  return localStorage.getItem("token");
};

// Common API request
const apiRequest = async (url, options = {}) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const getProducts = async () => {
  const token = getToken();

  return apiRequest("/products", {
    headers: token
      ? { Authorization: `Bearer ${token}` }
      : {},
  });
};

export const getProductById = async (id) => {
  return apiRequest(`/products/${id}`);
};

export const createProduct = async (productData) => {
  return apiRequest("/products", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(productData),
  });
};

export const updateProduct = async (id, productData) => {
  return apiRequest(`/products/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(productData),
  });
};

export const deleteProduct = async (id) => {
  return apiRequest(`/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// ============== AUTHENTICATION ==============

export const registerUser = async (userData) => {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const loginUser = async (userData) => {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};

// ============== ORDERS ==============

export const placeOrder = async (orderData) => {
  return apiRequest("/orders", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(orderData),
  });
};

export const getMyOrders = async () => {
  return apiRequest("/orders/my", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
};

// Used by Orders.jsx
export const getOrders = getMyOrders;

export const updateOrderStatus = async (id, status) => {
  return apiRequest(`/orders/${id}/status`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ status }),
  });
};
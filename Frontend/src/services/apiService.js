
import axios from "axios";

// ========================================
// AXIOS INSTANCE
// ========================================
const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:8080/api",

    headers: {
        "Content-Type": "application/json",
    },

    timeout: 15000,
});

// ========================================
// REQUEST INTERCEPTOR - JWT TOKEN
// ========================================
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ========================================
// RESPONSE INTERCEPTOR - ERROR HANDLING
// ========================================
api.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response) {
            const status = error.response.status;

            console.error("API Error:", {
                status,
                message: error.response.data,
            });

            // Handle expired or invalid JWT
            if (
                status === 401 &&
                !error.config?.url?.includes("/auth/login") &&
                !error.config?.url?.includes("/auth/register")
            ) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                window.location.href = "/login";
            }

            if (status === 403) {
                console.error("Access denied. You do not have permission.");
            }
        } else if (error.request) {
            console.error("Network Error: Backend server is not responding.");
        } else {
            console.error("Request Error:", error.message);
        }

        return Promise.reject(error);
    }
);

// ========================================
// AUTHENTICATION APIs
// ========================================
export const authService = {
    register: async (userData) => {
        const response = await api.post("/auth/register", userData);
        return response.data;
    },

    login: async (loginData) => {
        const response = await api.post("/auth/login", loginData);

        if (response.data.token) {
            localStorage.setItem("token", response.data.token);
        }

        if (response.data.user) {
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );
        }

        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get("/auth/me");
        return response.data;
    },

    updateProfile: async (userData) => {
        const response = await api.put("/auth/profile", userData);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    },
};

// ========================================
// PRODUCT APIs
// ========================================
export const productService = {
    getAll: async () => {
        const response = await api.get("/products");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    getBySlug: async (slug) => {
        const response = await api.get(`/products/slug/${slug}`);
        return response.data;
    },

    getByCategory: async (categoryId) => {
        const response = await api.get(`/products/category/${categoryId}`);
        return response.data;
    },

    search: async (params) => {
        const response = await api.get("/products/search", { params });
        return response.data;
    },
};

// ========================================
// CATEGORY APIs
// ========================================
export const categoryService = {
    getAll: async () => {
        const response = await api.get("/categories");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/categories/${id}`);
        return response.data;
    },

    getBySlug: async (slug) => {
        const response = await api.get(`/categories/slug/${slug}`);
        return response.data;
    },
};

// ========================================
// CART APIs
// ========================================
export const cartService = {
    getCart: async () => {
        const response = await api.get("/cart/");
        return response.data;
    },

    addItem: async (productId, quantity = 1) => {
        const response = await api.post("/cart/items", {
            productId,
            quantity,
        });
        return response.data;
    },

    updateItem: async (itemId, quantity) => {
        const response = await api.put(
            `/cart/items/${itemId}`,
            null,
            { params: { quantity } }
        );
        return response.data;
    },

    removeItem: async (itemId) => {
        const response = await api.delete(`/cart/items/${itemId}`);
        return response.data;
    },

    clearCart: async () => {
        const response = await api.delete("/cart/clear");
        return response.data;
    },
};

// ========================================
// WISHLIST APIs
// ========================================
export const wishlistService = {
    getWishlist: async () => {
        const response = await api.get("/wishlist");
        return response.data;
    },

    addItem: async (productId) => {
        const response = await api.post(`/wishlist/items/${productId}`);
        return response.data;
    },

    removeItem: async (itemId) => {
        const response = await api.delete(`/wishlist/items/${itemId}`);
        return response.data;
    },

    clearWishlist: async () => {
        const response = await api.delete("/wishlist/clear");
        return response.data;
    },
};

// ========================================
// ADDRESS APIs
// ========================================
export const addressService = {
    getAll: async () => {
        const response = await api.get("/addresses");
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/addresses/${id}`);
        return response.data;
    },

    create: async (addressData) => {
        const response = await api.post("/addresses", addressData);
        return response.data;
    },

    update: async (id, addressData) => {
        const response = await api.put(`/addresses/${id}`, addressData);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/addresses/${id}`);
        return response.data;
    },

    setDefault: async (id) => {
        const response = await api.patch(`/addresses/${id}/default`);
        return response.data;
    },
};

// ========================================
// ORDER APIs
// ========================================
export const orderService = {
    placeOrder: async (orderData) => {
        const response = await api.post("/orders", orderData);
        return response.data;
    },

    getMyOrders: async () => {
        const response = await api.get("/orders/my");
        return response.data;
    },

    getById: async (orderId) => {
        const response = await api.get(`/orders/${orderId}`);
        return response.data;
    },

    cancelOrder: async (orderId) => {
        const response = await api.patch(`/orders/${orderId}/cancel`);
        return response.data;
    },
};

// ========================================
// DEFAULT EXPORT
// ========================================
export default api;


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
        const isAdminRequest =
            config.url?.startsWith("/admin/");

        const token = isAdminRequest
            ? localStorage.getItem("adminToken")
            : localStorage.getItem("token");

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
            const url = error.config?.url || "";

            console.error("API Error:", {
                status,
                message: error.response.data,
            });

            const isAdminRequest =
                url.startsWith("/admin/");

            const isPublicAuthRequest =
                url.includes("/auth/login") ||
                url.includes("/auth/register") ||
                url.includes("/auth/send-otp") ||
                url.includes("/auth/verify-otp");

            if (status === 401 && !isPublicAuthRequest) {
                if (isAdminRequest) {
                    localStorage.removeItem("adminToken");
                    localStorage.removeItem("adminUser");

                    window.location.href = "/admin/login";
                } else {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");

                    window.location.href = "/login";
                }
            }

            if (status === 403) {
                console.error(
                    "Access denied. You do not have permission."
                );
            }
        } else if (error.request) {
            console.error(
                "Network Error: Backend server is not responding."
            );
        } else {
            console.error("Request Error:", error.message);
        }

        return Promise.reject(error);
    }
);

// ========================================
// CUSTOMER AUTHENTICATION APIs
// ========================================
export const authService = {
    register: async (userData) => {
        const response = await api.post(
            "/auth/register",
            userData
        );

        return response.data;
    },

    login: async (loginData) => {
        const response = await api.post(
            "/auth/login",
            loginData
        );

        if (response.data.token) {
            localStorage.setItem(
                "token",
                response.data.token
            );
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
        const response = await api.put(
            "/auth/profile",
            userData
        );

        return response.data;
    },

    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    },
};

// ========================================
// OTP APIs
// ========================================
export const otpService = {
    sendOtp: async (mobileNumber) => {
        const response = await api.post(
            "/auth/send-otp",
            { mobileNumber }
        );

        return response.data;
    },

    verifyOtp: async (mobileNumber, otp) => {
        const response = await api.post(
            "/auth/verify-otp",
            { mobileNumber, otp }
        );

        return response.data;
    },
};

// ========================================
// ADMIN AUTHENTICATION APIs
// ========================================
export const adminAuthService = {
    login: async (loginData) => {
        const response = await api.post(
            "/admin/auth/login",
            loginData
        );

        if (response.data.token) {
            localStorage.setItem(
                "adminToken",
                response.data.token
            );
        }

        if (response.data.user) {
            localStorage.setItem(
                "adminUser",
                JSON.stringify(response.data.user)
            );
        }

        return response.data;
    },

    logout: () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
    },
};

// ========================================
// PUBLIC PRODUCT APIs
// ========================================
export const productService = {

    // Get all active products
    getAll: async (params = {}) => {
        const response = await api.get(
            "/products",
            { params }
        );

        return response.data;
    },

    // Get product by numeric database ID or SKU
    // Example: 2 or P002
    getById: async (id) => {
        const identifier = String(id).trim();

        const isNumericId = /^\d+$/.test(identifier);

        const endpoint = isNumericId
            ? `/products/${encodeURIComponent(identifier)}`
            : `/products/sku/${encodeURIComponent(identifier)}`;

        const response = await api.get(endpoint);

        return response.data;
    },

    // Get product directly by SKU
    // Example: P002
    getBySku: async (sku) => {
        const response = await api.get(
            `/products/sku/${encodeURIComponent(sku.trim())}`
        );

        return response.data;
    },

    // Get product by slug
    // Example: modular-switch
    getBySlug: async (slug) => {
        const response = await api.get(
            `/products/slug/${encodeURIComponent(slug)}`
        );

        return response.data;
    },

    // Get products by category
    getByCategory: async (categoryId) => {
        const response = await api.get(
            `/products/category/${categoryId}`
        );

        return response.data;
    },

    // Search, filter and sort products
    search: async (params = {}) => {
        const response = await api.get(
            "/products/search",
            { params }
        );

        return response.data;
    },
};

// ========================================
// ADMIN PRODUCT APIs
// ========================================
export const adminProductService = {
    create: async (productData) => {
        const response = await api.post(
            "/admin/products",
            productData
        );

        return response.data;
    },

    getAll: async () => {
        const response = await api.get(
            "/admin/products"
        );

        return response.data;
    },

    getLowStock: async (threshold = 5) => {
        const response = await api.get(
            "/admin/products/low-stock",
            {
                params: { threshold },
            }
        );

        return response.data;
    },

    update: async (id, productData) => {
        const response = await api.put(
            `/admin/products/${id}`,
            productData
        );

        return response.data;
    },

    updateStatus: async (id, active) => {
        const response = await api.patch(
            `/admin/products/${id}/status`,
            null,
            {
                params: { active },
            }
        );

        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(
            `/admin/products/${id}`
        );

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
        const response = await api.get(
            `/categories/${id}`
        );

        return response.data;
    },

    getBySlug: async (slug) => {
        const response = await api.get(
            `/categories/slug/${slug}`
        );

        return response.data;
    },
};

// ========================================
// CART APIs
// ========================================
export const cartService = {
    getCart: async () => {
        const response = await api.get("/cart");
        return response.data;
    },

    addItem: async (productId, quantity = 1) => {
        const response = await api.post(
            "/cart/items",
            { productId, quantity }
        );

        return response.data;
    },

    updateItem: async (itemId, quantity) => {
        const response = await api.put(
            `/cart/items/${itemId}`,
            null,
            {
                params: { quantity },
            }
        );

        return response.data;
    },

    removeItem: async (itemId) => {
        const response = await api.delete(
            `/cart/items/${itemId}`
        );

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
        const response = await api.post(
            `/wishlist/items/${productId}`
        );

        return response.data;
    },

    removeItem: async (itemId) => {
        const response = await api.delete(
            `/wishlist/items/${itemId}`
        );

        return response.data;
    },

    clearWishlist: async () => {
        const response = await api.delete(
            "/wishlist/clear"
        );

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
        const response = await api.get(
            `/addresses/${id}`
        );

        return response.data;
    },

    create: async (addressData) => {
        const response = await api.post(
            "/addresses",
            addressData
        );

        return response.data;
    },

    update: async (id, addressData) => {
        const response = await api.put(
            `/addresses/${id}`,
            addressData
        );

        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(
            `/addresses/${id}`
        );

        return response.data;
    },

    setDefault: async (id) => {
        const response = await api.patch(
            `/addresses/${id}/default`
        );

        return response.data;
    },
};

// ========================================
// CUSTOMER ORDER APIs
// ========================================
export const orderService = {
    placeOrder: async (orderData) => {
        const response = await api.post(
            "/orders",
            orderData
        );

        return response.data;
    },

    getMyOrders: async () => {
        const response = await api.get(
            "/orders/my-orders"
        );

        return response.data;
    },

    getById: async (orderId) => {
        const response = await api.get(
            `/orders/${orderId}`
        );

        return response.data;
    },
};

// ========================================
// ADMIN ORDER APIs
// ========================================
export const adminOrderService = {
    getAll: async () => {
        const response = await api.get(
            "/admin/orders"
        );

        return response.data;
    },

    getById: async (orderId) => {
        const response = await api.get(
            `/admin/orders/${orderId}`
        );

        return response.data;
    },

    updateStatus: async (orderId, orderStatus) => {
        const response = await api.patch(
            `/admin/orders/${orderId}/status`,
            { orderStatus }
        );

        return response.data;
    },
};

// ========================================
// ADMIN DASHBOARD APIs
// ========================================
export const adminDashboardService = {
    getSummary: async () => {
        const response = await api.get(
            "/admin/dashboard/summary"
        );

        return response.data;
    },

    getRecentOrders: async () => {
        const response = await api.get(
            "/admin/dashboard/recent-orders"
        );

        return response.data;
    },

    getLowStockProducts: async (threshold = 5) => {
        const response = await api.get(
            "/admin/dashboard/low-stock",
            {
                params: { threshold },
            }
        );

        return response.data;
    },
};

// ========================================
// DEFAULT EXPORT
// ========================================
export default api;

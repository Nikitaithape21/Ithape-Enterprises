import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Admin Pages
import AdminLogin from "../admin/pages/AdminLogin";
import AdminDashboard from "../admin/pages/AdminDashboard";
import AdminProducts from "../admin/pages/AdminProducts";
import AdminCategories from "../admin/pages/AdminCategories";
import AdminOrders from "../admin/pages/AdminOrders";
import AdminCustomers from "../admin/pages/AdminCustomers";
import AdminInventory from "../admin/pages/AdminInventory";
import AdminSettings from "../admin/pages/AdminSettings";

// Admin Components
import AdminLayout from "../admin/components/AdminLayout";
import AdminProtectedRoute from "../admin/components/AdminProtectedRoute";

// Main Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";

// Category Pages
import Categories from "../pages/Categories";
import CategoryDetails from "../pages/CategoryDetails";

// Dedicated Category Homepages
import PaintsHome from "../pages/categories/PaintsHome";
import ElectronicsHome from "../pages/categories/ElectronicsHome";
import AgricultureHome from "../pages/categories/AgricultureHome";
import WaterPumpsHome from "../pages/categories/WaterPumpsHome";
import PlumbingHome from "../pages/categories/PlumbingHome";

// Product Pages
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import SearchResults from "../pages/SearchResults";

// Offers
import Offers from "../pages/Offers";

// Authentication
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ForgotPassword from "../pages/ForgotPassword";

// Account Pages
import MyAccount from "../pages/MyAccount";
import MyProfile from "../pages/MyProfile";
import Addresses from "../pages/Addresses";
import MyOrders from "../pages/MyOrders";
import OrderDetails from "../pages/OrderDetails";

// Shopping Pages
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";

// Not Found
import NotFound from "../pages/NotFound";

// Check login status
const isLoggedIn = () => {
  return Boolean(localStorage.getItem("token"));
};

// Protected Route
function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Main Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Categories */}
      <Route path="/categories" element={<Categories />} />

      {/* Dedicated Category Homepages */}
      <Route path="/categories/paints" element={<PaintsHome />} />
      <Route path="/categories/electronics" element={<ElectronicsHome />} />
      <Route path="/categories/agriculture" element={<AgricultureHome />} />
      <Route path="/categories/water-pumps" element={<WaterPumpsHome />} />
      <Route path="/categories/plumbing" element={<PlumbingHome />} />

      {/* Category Details */}
      <Route
        path="/categories/:categoryId/products"
        element={<CategoryDetails />}
      />

      <Route path="/categories/:categoryId" element={<CategoryDetails />} />

      {/* Products */}
      <Route path="/products" element={<Products />} />
      <Route path="/products/:productId" element={<ProductDetails />} />

      {/* Search */}
      <Route path="/search" element={<SearchResults />} />

      {/* Offers */}
      <Route path="/offers" element={<Offers />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected Account Pages */}
      <Route
        path="/my-account"
        element={
          <ProtectedRoute>
            <MyAccount />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-profile"
        element={
          <ProtectedRoute>
            <MyProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/addresses"
        element={
          <ProtectedRoute>
            <Addresses />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-orders"
        element={
          <ProtectedRoute>
            <MyOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/order-details/:id"
        element={
          <ProtectedRoute>
            <OrderDetails />
          </ProtectedRoute>
        }
      />

      {/* Shopping Pages */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/order-success"
        element={
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        }
      />

      {/* ADMIN AUTHENTICATION */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* PROTECTED ADMIN PANEL */}
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="inventory" element={<AdminInventory />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* Invalid Routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;

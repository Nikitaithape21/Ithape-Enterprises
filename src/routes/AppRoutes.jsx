
import React from "react";
import { Routes, Route } from "react-router-dom";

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

      <Route
        path="/categories/electronics"
        element={<ElectronicsHome />}
      />

      <Route
        path="/categories/agriculture"
        element={<AgricultureHome />}
      />

      <Route
        path="/categories/water-pumps"
        element={<WaterPumpsHome />}
      />

      <Route
        path="/categories/plumbing"
        element={<PlumbingHome />}
      />

      {/* Other Category Homepages */}
      <Route
        path="/categories/:categoryId"
        element={<CategoryDetails />}
      />

      {/* Category Products */}
      <Route
        path="/categories/:categoryId/products"
        element={<CategoryDetails />}
      />

      {/* All Products */}
      <Route path="/products" element={<Products />} />

      {/* Product Details */}
      <Route
        path="/products/:productId"
        element={<ProductDetails />}
      />

      {/* Search */}
      <Route path="/search" element={<SearchResults />} />

      {/* Offers */}
      <Route path="/offers" element={<Offers />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      {/* Account */}
      <Route path="/my-account" element={<MyAccount />} />
      <Route path="/my-profile" element={<MyProfile />} />
      <Route path="/addresses" element={<Addresses />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route
        path="/order-details/:id"
        element={<OrderDetails />}
      />

      {/* Shopping */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-success" element={<OrderSuccess />} />

      {/* Invalid Routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;


import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";

import Categories from "../pages/Categories";
import CategoryDetails from "../pages/CategoryDetails";

import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import SearchResults from "../pages/SearchResults";

import Offers from "../pages/Offers";

import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ForgotPassword from "../pages/ForgotPassword";

import MyAccount from "../pages/MyAccount";
import MyProfile from "../pages/MyProfile";
import Addresses from "../pages/Addresses";
import MyOrders from "../pages/MyOrders";
import OrderDetails from "../pages/OrderDetails";

import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";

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
      <Route
        path="/categories/:categoryId"
        element={<CategoryDetails />}
      />

      {/* Products */}
      <Route path="/products" element={<Products />} />
      <Route
        path="/products/:productId"
        element={<ProductDetails />}
      />
      <Route path="/search" element={<SearchResults />} />

      {/* Offers */}
      <Route path="/offers" element={<Offers />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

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

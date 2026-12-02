
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./component/pages/Home";
import Login from "./component/pages/Login";
import Signup from "./component/pages/Signup";
import AdminLogin from "./component/pages/AdminLogin";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Customer Login */}
        <Route path="/login" element={<Login />} />

        {/* Customer Signup */}
        <Route path="/signup" element={<Signup />} />

        {/* Separate Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Invalid URL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

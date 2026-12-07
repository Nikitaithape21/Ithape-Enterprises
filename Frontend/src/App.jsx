
import React from "react";
import { BrowserRouter } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";

import "./CSS/Global.css";
import "./CSS/Responsive.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navbar />

        <main className="main-content">
          <AppRoutes />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

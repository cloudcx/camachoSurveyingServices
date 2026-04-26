import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      <Navbar />
      <main
        style={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center" /* Vertically centers the page content */,
          alignItems: "center" /* Horizontally centers the page content */,
          background:
            "#f4f4f4" /* Applies the gray background to the whole middle area */,
        }}
      >
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/services" element={<ServicesSection />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

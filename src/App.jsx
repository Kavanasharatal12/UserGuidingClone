// src/App.jsx
import React from "react";
import TopBanner from "./components/TopBanner";
import Navbar from "./components/Navbar";
import Home from "./components/Home";   // contains all main sections
import CaseCarousel from "./components/CaseCarousel";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="site-root">
      <TopBanner />
      <header><Navbar /></header>

      {/* Main content (Hero + Awards + Features + InAppExperience + more) */}
      <main>
        <Home />
        {/* Place CaseCarousel where you want in the page — example: under Home */}
        <CaseCarousel />
      </main>

      <Footer />
    </div>
  );
}

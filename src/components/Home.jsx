// src/components/Home.jsx
import React from "react";
import Hero from "./Hero";
import Awards from "./AwardsAndClients";
import Features from "./Features";
import InAppExperience from "./InAppExperience";
import SectionOnboarding from "./SectionOnboarding";
import SectionFeatureAdoption from "./SectionFeatureAdoption";

export default function Home() {
  return (
    <>
      {/* HERO: full-width navy area (keep this outside the white wrapper) */}
      <div style={{ width: "100%", background: "linear-gradient(180deg,#071228 0%,#0b1221 100%)", boxSizing: "border-box" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 20px 0" }}>
          <Hero />
          <Awards />
        </div>
      </div>

      {/* WHITE WRAPPER: everything below this will be pure white (no navy tint) */}
      <div style={{ width: "100%", background: "#ffffff", boxSizing: "border-box", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 20px 80px" }}>
          {/* Features (cards) */}
          <Features />

          {/* In-app headline */}
          <InAppExperience />

          {/* Onboarding and Feature Adoption sections */}
          <SectionOnboarding />
          <SectionFeatureAdoption />
        </div>
      </div>
    </>
  );
}

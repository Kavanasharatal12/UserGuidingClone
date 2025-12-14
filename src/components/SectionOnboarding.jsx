// src/components/SectionOnboarding.jsx
import React from "react";
import onboardingImg from "../assets/onboarding.png";

export default function SectionOnboarding() {
  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",               // page background = WHITE
        padding: "72px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          gap: 40,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT: text */}
        <div style={{ flex: "1 1 480px", minWidth: 300 }}>
          <h2
            style={{
              fontSize: 48,
              lineHeight: 1.03,
              margin: 0,
              color: "#0f1724",
              fontWeight: 800,
              marginBottom: 18,
            }}
          >
            Effortlessly create user
            <br />
            onboarding experiences
          </h2>

          <p style={{ color: "#28323b", fontSize: 18, marginTop: 10 }}>
            Use the UserGuiding Chrome Extension to build whole onboarding flows right on top of your web app.
          </p>

          <p style={{ color: "#28323b", fontSize: 18, marginTop: 18 }}>
            Update and publish your content with just a few clicks; easy as that.
          </p>

          <ul style={{ listStyle: "none", padding: 0, marginTop: 24 }}>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ 15-min one-time setup</li>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ Preview instantly, go live within minutes</li>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ One-click publish to update all content</li>
          </ul>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              display: "inline-block",
              marginTop: 20,
              color: "#4b64f0",
              fontWeight: 700,
              textDecoration: "none",
              fontSize: 18,
            }}
          >
            Create Your First Guide in 5 Minutes →
          </a>
        </div>

        {/* RIGHT: image card */}
        <div style={{ flex: "1 1 480px", minWidth: 300 }}>
          <div
            style={{
              background: "#f6f8ff",               // card background (light blue)
              borderRadius: 20,
              padding: 12,
              boxShadow: "0 20px 40px rgba(15,20,36,0.06)",
              display: "block",
              overflow: "hidden",
            }}
          >
            <img
              src={onboardingImg}
              alt="onboarding demo"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: 16,
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

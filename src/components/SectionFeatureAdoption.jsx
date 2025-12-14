// src/components/SectionFeatureAdoption.jsx
import React from "react";
import featureImg from "../assets/feature-adoption.png";

export default function SectionFeatureAdoption() {
  return (
    <section style={{ width: "100%", background: "#ffffff", padding: "80px 20px", boxSizing: "border-box" }}>
      <div style={{
        maxWidth: 1120,
        margin: "0 auto",
        display: "flex",
        gap: 40,
        alignItems: "center",
        flexWrap: "wrap"
      }}>
        {/* LEFT: IMAGE */}
        <div style={{ flex: "1 1 480px", minWidth: 320 }}>
          <img
            src={featureImg}
            alt="feature adoption"
            style={{
              width: "100%",
              borderRadius: 28,
              display: "block",
              objectFit: "cover",
              boxShadow: "0 10px 30px rgba(15,20,36,0.06)"
            }}
          />
        </div>

        {/* RIGHT: TEXT */}
        <div style={{ flex: "1 1 480px", minWidth: 320 }}>
          <h2 style={{ fontSize: 40, lineHeight: 1.06, margin: 0, color: "#0f1724", fontWeight: 800, marginBottom: 18 }}>
            Breathe life into new or
            <br />
            unused features
          </h2>

          <p style={{ color: "#28323b", fontSize: 18, marginTop: 8 }}>
            Execute efficient feature adoption campaigns. Use UserGuiding’s in-app modals, tooltips, and hotspots to bring unused features to the spotlight.
          </p>

          <ul style={{ listStyle: "none", padding: 0, marginTop: 22 }}>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ Improve product-wide adoption</li>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ Increase usage rates</li>
            <li style={{ marginBottom: 12, fontSize: 18, color: "#0f1724" }}>✔️ Streamline feature rollouts</li>
          </ul>

          <a href="#" onClick={(e)=>e.preventDefault()} style={{ display: "inline-block", marginTop: 18, color: "#4b64f0", fontWeight: 700, textDecoration: "none", fontSize: 18 }}>
            Build a Feature Adoption Campaign →
          </a>
        </div>
      </div>
    </section>
  );
}

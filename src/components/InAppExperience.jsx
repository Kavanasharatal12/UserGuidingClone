// src/components/InAppExperience.jsx
import React from "react";

export default function InAppExperience() {
  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "90px 0",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: 42, lineHeight: 1.2, fontWeight: 600, color: "#1a2333", margin: 0 }}>
          UserGuiding helps you create and improve in-
          <br />
         app experiences that{" "}
          <span style={{
            textDecoration: "underline",
            textDecorationThickness: "3px",
            textUnderlineOffset: "4px",
            display: "inline-block",
            marginBottom: 10
          }}>
            drive adoption and product strategy
          </span>
          <br />
          <span style={{ display: "inline-block", marginTop: 12 }}>
            without coding.
          </span>
        </h2>
      </div>
    </section>
  );
}

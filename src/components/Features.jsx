import React from "react";

const cards = [
  {
    title: "Multiple Tools Complicate Your Workflow",
    text:
      "UserGuiding provides the most comprehensive toolkit, enabling product teams to handle all tasks in one place.",
    cta: "Learn More →"
  },
  {
    title: "Get the Best ROI Without Overpaying",
    text:
      "UserGuiding delivers top-tier performance without the high costs, ensuring you get the most from your investment.",
    cta: "Learn More →"
  },
  {
    title: "Slow Implementations Hinder Progress",
    text:
      "Get started with UserGuiding in just 15 minutes—the fastest implementation for immediate results.",
    cta: "Learn More →"
  }
];

export default function Features() {
  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "60px 0 80px"
      }}
    >
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "0 20px"
        }}
      >
        {/* Title */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "34px",
            fontWeight: 800,
            color: "#0f1724",
            lineHeight: 1.2,
            marginBottom: "35px"
          }}
        >
          Maximize expansion & minimize support needs
          <br />
          with UserGuiding’s All-in-One, High-Value Solution
        </h2>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            alignItems: "stretch"
          }}
        >
          {cards.map((c, idx) => (
            <article
              key={idx}
              tabIndex={0}
              style={{
                background: "#f6f8ff",
                borderRadius: "14px",
                padding: "18px",
                display: "flex",
                gap: "12px",
                alignItems: "center",
                minHeight: "170px",
                boxShadow: "0 10px 22px rgba(8,12,30,0.04)",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}

              // 🔥 Hover effect (yellow highlight)
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffe66b";
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 28px 48px rgba(2,8,36,0.28)";
              }}

              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#f6f8ff";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 22px rgba(8,12,30,0.04)";
              }}
            >
              {/* LEFT CONTENT */}
              <div style={{ flex: "1 1 60%" }}>
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    color: "#0f1724",
                    marginBottom: "6px"
                  }}
                >
                  {c.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#28323b",
                    lineHeight: 1.5,
                    marginBottom: "10px",
                    maxWidth: "46ch"
                  }}
                >
                  {c.text}
                </p>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    fontWeight: 700,
                    color: "#5b6ffb",
                    textDecoration: "none",
                  }}
                >
                  {c.cta}
                </a>
              </div>

              {/* RIGHT ART */}
              <div style={{ width: "140px", flex: "0 0 140px" }}>
                <svg
                  viewBox="0 0 200 140"
                  width="160"
                  height="120"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="100%" height="100%" rx="12" fill="#eef2ff" />
                  <g transform="translate(12,12)">
                    <rect
                      x="56"
                      y="8"
                      width="70"
                      height="44"
                      rx="8"
                      fill="#fff"
                      stroke="#cfdcff"
                    />
                    <circle cx="30" cy="36" r="18" fill="#fff" stroke="#cfdcff" />
                    <path
                      d="M10 110 L60 80 L110 110"
                      stroke="#d6e3ff"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

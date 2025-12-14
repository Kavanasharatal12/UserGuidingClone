import React from "react";

export default function AwardsAndClients() {
  // Placeholder arrays (use real image imports if you want)
  const badges = [1, 2, 3, 4, 5];

  // Marquee company names
  const companies = [
    "Google",
    "Amazon",
    "Microsoft",
    "Netflix",
    "Adobe",
    "IBM",
    "Spotify",
    "Airbnb",
    "Slack",
    "Shopify"
  ];

  // Duplicate for infinite loop animation
  const marqueeList = [...companies, ...companies];

  return (
    <section className="awards-section" aria-label="Awards and trusted by">

      {/* ---------------- BADGES ---------------- */}
      <div className="awards-inner">
        <div className="badges-row" role="list" aria-label="Awards">
          {badges.map((b, i) => (
            <div className="badge-item" key={i}>
              <svg
                viewBox="0 0 180 220"
                width="120"
                height="150"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={`Award ${i + 1}`}
              >
                <rect x="0" y="0" width="180" height="140" fill="#fff" rx="6" />
                <path
                  d="M0 140 L90 200 L180 140 Z"
                  fill={["#ffd66b", "#ffb47a", "#cdb1ff", "#ffe39b", "#aeeadf"][i % 5]}
                />
                <rect x="0" y="0" width="180" height="28" fill="#111827" rx="6" />
                <text
                  x="90"
                  y="20"
                  fontSize="14"
                  textAnchor="middle"
                  fill="#fff"
                  fontFamily="Poppins, Arial"
                >
                  FALL 2025
                </text>
                <text
                  x="90"
                  y="86"
                  fontSize="20"
                  textAnchor="middle"
                  fill="#111827"
                  fontWeight="700"
                  fontFamily="Poppins, Arial"
                >
                  Badge {i + 1}
                </text>
              </svg>
            </div>
          ))}
        </div>

        {/* ---------------- MOVING MARQUEE ---------------- */}
        <div className="marquee-section">
          <div className="marquee">
            <div className="marquee-inner">
              {marqueeList.map((name, index) => (
                <span className="marquee-item" key={index}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

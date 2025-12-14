import React from "react";

/* Right side fallback illustration as inline SVG for the demo card */
function DemoSVG() {
  return (
    <svg viewBox="0 0 600 380" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5e80ff" />
          <stop offset="1" stopColor="#a9c1ff" />
        </linearGradient>
      </defs>
      <rect rx="24" width="100%" height="100%" fill="url(#g1)" />
      <g transform="translate(36,40)">
        <text x="0" y="32" fontSize="28" fill="#fff" fontWeight="700">UserGuiding</text>
        <text x="0" y="86" fontSize="38" fill="#fff" fontWeight="700">Watch a Demo</text>
        <circle cx="140" cy="180" r="46" fill="#fff" />
        <polygon points="130,165 130,195 160,180" fill="#2b2f6b"/>
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-label="Main hero">
      <div className="hero-left">
        <h1>Boost Product Adoption<br/>with Self-Serve Experiences</h1>
        <p className="lead">
          Drive revenue growth with superior self-service — built for product teams seeking the most effective solution.
        </p>

        <div className="cta-row">
          <button className="primary">START FOR FREE</button>
          <button className="outline">BOOK A DEMO</button>
        </div>
      </div>

      <div className="demo-card" role="img" aria-label="Demo card preview">
        {/* If you have an image, place it in src/assets/demo-card.png and uncomment below */}
        {/* <img src="/src/assets/demo-card.png" alt="Demo" style={{width:'100%',borderRadius:18}}/> */}
        <div style={{width: "100%",maxWidth:420}}>
          <DemoSVG />
        </div>
      </div>
    </section>
  );
}

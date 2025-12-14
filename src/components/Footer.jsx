// src/components/Footer.jsx
import React from "react";
import { FiGlobe } from "react-icons/fi";
import { FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="ug-footer">
      <div className="ug-footer__inner">
        {/* left column: logo + badges */}
        <div className="ug-col ug-col--left">
          <div className="ug-logo-wrap">
            <img src="/images/logo.png" alt="logo" className="ug-logo" />
          </div>

          <div className="ug-badges">
            <img src="/images/badge1.png" alt="badge1" className="ug-badge" />
            <img src="/images/badge2.png" alt="badge2" className="ug-badge" />
          </div>

          <div className="ug-capterra">
            <img src="/images/capterra.png" alt="capterra" />
          </div>

          <div className="ug-socials" aria-hidden>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

        {/* columns */}
        <div className="ug-col ug-col--links">
          <h4>Get Started</h4>
          <ul>
            <li>Free UserGuiding Trial</li>
            <li>Book a Demo</li>
            <li>Pricing</li>
          </ul>

          <h5 className="ug-subheading">Policies</h5>
          <ul>
            <li>Security and Trust Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
          </ul>

          <div className="ug-lang">
            <FiGlobe /> <span>English ▾</span>
          </div>
        </div>

        <div className="ug-col">
          <h4>Resources</h4>
          <ul>
            <li>Product Updates</li>
            <li>Happy Customers</li>
            <li>On Board Newsletter</li>
            <li>Status</li>
            <li>Help Center</li>
            <li>Customer Support</li>
            <li>Integrations</li>
          </ul>
        </div>

        <div className="ug-col">
          <h4>Comparison</h4>
          <ul>
            <li>Appcues alternative</li>
            <li>Userflow alternative</li>
            <li>Userlane alternative</li>
            <li>Userpilot alternative</li>
            <li>Pendo alternative</li>
            <li>WalkMe alternative</li>
            <li>Stonly alternative</li>
          </ul>
        </div>

        <div className="ug-col ug-col--blog">
          <h4>Latest from our Blog</h4>
          <ul>
            <li>The State of Product-Led Growth in SaaS for 2026</li>
            <li>How HealthTech Companies Onboard Their New Users</li>
            <li>Real-World Employee Training Examples</li>
            <li>Cohort Analysis for Product Adoption</li>
            <li>Digital Transformation in Transportation</li>
          </ul>
        </div>
      </div>

      <div className="ug-footer__bottom">
        © 2025 UserGuiding — This is a demo clone for practice.
      </div>

      {/* styles scoped to this component */}
      <style>{`
        .ug-footer {
          background: linear-gradient(180deg, #071228 0%, #061226 55%);
          color: #e6eef8;
          padding: 56px 16px 28px;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }
        .ug-footer__inner {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 260px 1fr 1fr 1fr 1fr;
          gap: 40px;
          align-items: start;
        }

        /* left column */
        .ug-col--left { padding-top: 6px; }
        .ug-logo { width: 180px; display:block; margin-bottom: 18px; }
        .ug-badges { display:flex; gap: 12px; margin-bottom: 16px; align-items:center; }
        .ug-badge { width: 86px; height: auto; object-fit:contain; display:block; border-radius:6px; }
        .ug-capterra img { width: 150px; margin-top: 10px; display:block; }

        .ug-socials { display:flex; gap: 14px; margin-top: 18px; color: #9fb0cc; }
        .ug-socials a { color: inherit; text-decoration: none; font-size: 20px; }

        /* columns */
        .ug-col h4 { color: #ffffff; margin: 0 0 14px; font-size: 20px; font-weight: 700; }
        .ug-col ul { list-style: none; margin: 0; padding: 0; color: #b7c7db; line-height: 1.9; }
        .ug-col li { font-size: 15px; }
        .ug-subheading { margin-top: 18px; color: #ffffff; font-weight: 700; font-size: 18px; }

        .ug-lang { margin-top: 20px; display: flex; align-items: center; gap: 8px; color: #dbe8ff; font-weight: 600; }

        /* blog narrower column layout (keeps items readable) */
        .ug-col--blog ul { line-height: 1.8; }

        /* bottom */
        .ug-footer__bottom { max-width: 1300px; margin: 22px auto 0; padding-top: 22px; border-top: 1px solid rgba(255,255,255,0.04); color: rgba(255,255,255,0.55); font-size: 14px; text-align:center; }

        /* responsive */
        @media (max-width: 1100px) {
          .ug-footer__inner { grid-template-columns: 220px 1fr 1fr; grid-auto-rows: auto; gap: 28px; }
          .ug-col--blog { grid-column: 1 / -1; }
        }
        @media (max-width: 720px) {
          .ug-footer__inner { grid-template-columns: 1fr; gap: 18px; }
          .ug-logo { width: 140px; }
          .ug-badges { gap: 10px; }
          .ug-badge { width: 72px; }
          .ug-capterra img { width: 120px; }
          .ug-footer { padding: 32px 12px 20px; }
        }
      `}</style>
    </footer>
  );
}

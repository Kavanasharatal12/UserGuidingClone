import React, { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); 
  const navRef = useRef(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) setOpenMenu(null);
    }
    function handleEsc(e) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <nav className="navbar" ref={navRef} role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        {/* LEFT */}
        <div className="navbar-left">
          <div className="logo" aria-hidden>
            <div className="icon">UG</div>
            <div className="brand-text">
              <div className="brand-name">UserGuiding</div>
              <div className="brand-sub">Product</div>
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="nav-center" role="menubar" aria-label="Primary">
          <div className="nav-item">
            <button
              className="nav-link-btn"
              aria-haspopup="true"
              aria-expanded={openMenu === "product"}
              onClick={() => toggleMenu("product")}
            >
              Product <span className="caret">▾</span>
            </button>

            {openMenu === "product" && (
              <div className="mega-menu" role="menu" aria-label="Product menu">
                <div className="mega-col">
                  <h4 className="mega-heading">Features</h4>
                  <ul>
                    <li>Product Tours</li>
                    <li>Onboarding Checklists</li>
                    <li>Knowledge Base</li>
                    <li>In-App Surveys</li>
                    <li>Analytics</li>
                    <li>Customization</li>
                  </ul>
                </div>

                <div className="mega-col">
                  <h4 className="mega-heading invisible">&nbsp;</h4>
                  <ul>
                    <li>Hotspots & Tooltips</li>
                    <li>Resource Centers</li>
                    <li>AI Assistant</li>
                    <li>Product Updates</li>
                    <li>Segmentation</li>
                    <li>Integrations</li>
                  </ul>
                </div>

                <div className="mega-col mega-col-border">
                  <h4 className="mega-heading">Use Cases</h4>
                  <ul>
                    <li>User Onboarding</li>
                    <li>Self-Service Support</li>
                    <li>Feedback Collection</li>
                    <li>Product Adoption</li>
                    <li>Announcements & Updates</li>
                    <li>Revenue Expansion</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>Customers</a>
          <a className="nav-link" href="#" onClick={(e) => e.preventDefault()}>Pricing</a>

          <div className="nav-item">
            <button
              className="nav-link-btn"
              aria-haspopup="true"
              aria-expanded={openMenu === "resources"}
              onClick={() => toggleMenu("resources")}
            >
              Resources <span className="caret">▾</span>
            </button>

            {openMenu === "resources" && (
              <div className="mega-menu narrow" role="menu" aria-label="Resources menu">
                <div className="mega-col">
                  <h4 className="mega-heading">Resources</h4>
                  <ul>
                    <li>Blog</li>
                    <li>Guides</li>
                    <li>Webinars</li>
                    <li>Help Center</li>
                  </ul>
                </div>

                <div className="mega-col mega-col-border">
                  <h4 className="mega-heading">Learn</h4>
                  <ul>
                    <li>Product Tours Academy</li>
                    <li>Onboarding Academy</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <button className="btn-ghost">Login</button>
          <button className="btn-primary">START FOR FREE</button>
        </div>
      </div>
    </nav>
  );
}

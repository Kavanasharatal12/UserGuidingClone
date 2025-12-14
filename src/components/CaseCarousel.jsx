// src/components/CaseCarousel.jsx
import React, { useRef, useEffect, useState } from "react";


export default function CaseCarousel({ slides: slidesProp }) {
  const defaultSlides = [
    { value: 550, title: "Increase in number of trial conversions", desc: "Keyhole achieved a large increase after improving onboarding.", logo: "/images/keyhole.png", circleColor: "#f6d85a" },
    { value: 47, title: "Achieved a feature adoption rate", desc: "Indicata improved product adoption with step-by-step tours.", logo: "/images/indicata.png", circleColor: "#ff6b6b" },
    { value: 80, title: "Decrease in demo call time", desc: "Customers reduced demo call time and increased conversions.", logo: "/images/badge.png", circleColor: "#6b9cff" },
    { value: 320, title: "Boost in monthly active users", desc: "MAU rose after guided onboarding.", logo: "/images/analytics.png", circleColor: "#ffd27f" },
    { value: 62, title: "Reduction in support tickets", desc: "Self-serve flows lowered support volume.", logo: "/images/helpdesk.png", circleColor: "#ffa8a8" },
  ];

  const slides = Array.isArray(slidesProp) && slidesProp.length ? slidesProp : defaultSlides;

  const trackRef = useRef(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Responsive card widths defined by CSS below (1/2/3)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Wheel handler: convert vertical wheel into horizontal scroll when pointer is over carousel
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        // prevent page vertical scroll while using wheel over carousel
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });

    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  // Pointer (mouse/touch) drag handlers
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onPointerDown = (e) => {
      draggingRef.current = true;
      setIsDragging(true);
      startXRef.current = e.touches ? e.touches[0].clientX : e.clientX;
      scrollStartRef.current = track.scrollLeft;
      // prevent text selection on desktop while dragging
      document.body.style.userSelect = "none";
      document.body.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
      if (!draggingRef.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = startXRef.current - x; // positive -> move right (show next)
      track.scrollLeft = scrollStartRef.current + dx;
    };

    const onPointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      
    };

    // mouse
    track.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);

    // touch
    track.addEventListener("touchstart", onPointerDown, { passive: true });
    track.addEventListener("touchmove", onPointerMove, { passive: false });
    track.addEventListener("touchend", onPointerUp);

    return () => {
      track.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      track.removeEventListener("touchstart", onPointerDown);
      track.removeEventListener("touchmove", onPointerMove);
      track.removeEventListener("touchend", onPointerUp);
    };
  }, []);

  return (
    <section style={{ background: "#ffffff", color: "#0B1221" }} className="casecarousel-root">
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px" }}>
        <h2 style={{ textAlign: "center", fontWeight: 800, fontSize: 38, marginBottom: 24 }}>Your success story next</h2>

        {/* VIEWPORT */}
        <div style={{ overflow: "hidden" }}>
          {/* TRACK: horizontal, scrollable, snap */}
          <div
            ref={trackRef}
            className={`casecarousel-track ${isDragging ? "dragging" : ""}`}
            style={{
              display: "flex",
              gap: 24,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
              paddingBottom: 8,
              // ensure track background is white regardless of global styles
              background: "#ffffff",
            }}
          >
            {slides.map((s, i) => (
              <div
                key={i}
                className="case-card"
                style={{
                  flex: "0 0 auto",
                  scrollSnapAlign: "start",
                  boxSizing: "border-box",
                  width: "calc(100% - 48px)", // default mobile width; overridden by CSS media queries below
                  padding: 18,
                }}
              >
                
                <div style={{
                  background: "#F3F7FF",
                  borderRadius: 12,
                  boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: 220,
                }}>
                  {/* small logo circle top-left */}
                  <div style={{
                    position: "absolute",
                    left: 16,
                    top: 16,
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    background: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10,
                    boxShadow: "0 2px 6px rgba(2,6,23,0.06)",
                  }}>
                    {s.logo && <img src={s.logo} alt="" style={{ width: 28, height: 28, objectFit: "contain", display: "block" }} />}
                  </div>

                  {/* decorative circle bottom-right (subtle and behind content) */}
                  <div style={{
                    position: "absolute",
                    right: -50,
                    bottom: -30,
                    width: 160,
                    height: 160,
                    borderRadius: 999,
                    background: s.circleColor || "#ffd85a",
                    zIndex: 0,
                    pointerEvents: "none",
                    opacity: 0.98,
                  }} />

                  {/* content */}
                  <div style={{ position: "relative", zIndex: 20, padding: "22px 24px 28px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1, color: "#0B1221", marginLeft: 36 }}>
                        {s.value}
                        <span style={{ fontSize: 20, marginLeft: 6 }}>%</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 14 }}>
                      <div style={{ fontSize: 18, color: "#0B1221", fontWeight: 600 }}>{s.title}</div>
                      {s.desc && <div style={{ marginTop: 8, color: "#334155", fontSize: 14 }}>{s.desc}</div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Component-scoped CSS */}
      <style>{`
        /* hide scrollbar where supported */
        .casecarousel-track::-webkit-scrollbar { display: none; }
        .casecarousel-track { -ms-overflow-style: none; scrollbar-width: none; }

        /* card widths: 1 / 2 / 3 per viewport (must match visible design) */
        @media (max-width: 719px) {
          .case-card { width: calc(100% - 48px) !important; } /* 1 card */
        }
        @media (min-width: 720px) and (max-width: 1099px) {
          .case-card { width: calc(50% - 36px) !important; } /* 2 cards */
        }
        @media (min-width: 1100px) {
          .case-card { width: calc(33.3333% - 32px) !important; } /* 3 cards */
        }

        /* visual cursor while dragging */
        .casecarousel-track.dragging { cursor: grabbing; }
        .casecarousel-track { cursor: grab; }
      `}</style>
    </section>
  );
}

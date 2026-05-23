import { useState, useEffect } from "react";
import { NAV_LINKS } from "../../data/constants";
import logoImg from "../../assets/logo.png";
export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [activeLink,  setActiveLink]  = useState("Home");
  const [logoHovered, setLogoHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @keyframes navSlideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0);     opacity: 1; }
        }
        @keyframes logoPulse {
          0%,100% { filter: brightness(1.1) drop-shadow(0 0 6px rgba(0,212,255,0.4)); }
          50%      { filter: brightness(1.4) drop-shadow(0 0 18px rgba(0,212,255,0.9)); }
        }
        @keyframes shimmer {
          0%   { left: -60%; }
          100% { left: 120%;  }
        }
        .nav-link-snx {
          position: relative;
          color: #8a9ab5;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.25s;
          padding: 6px 0;
          letter-spacing: 0.02em;
        }
        .nav-link-snx::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 2px;
          background: linear-gradient(90deg, #00d4ff, #0055ff);
          border-radius: 2px;
          transition: width 0.32s cubic-bezier(0.4,0,0.2,1);
          box-shadow: 0 0 8px rgba(0,212,255,0.7);
        }
        .nav-link-snx:hover, .nav-link-snx.snx-active { color: #fff !important; }
        .nav-link-snx:hover::after, .nav-link-snx.snx-active::after { width: 100%; }

        .snx-cta-btn {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg,#00d4ff,#0055ff);
          color: #fff; border: none;
          padding: 11px 24px; border-radius: 8px;
          font-weight: 700; font-size: 13px; cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          letter-spacing: 0.04em;
        }
        .snx-cta-btn:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 8px 28px rgba(0,212,255,0.5);
        }
        .snx-cta-btn::before {
          content: '';
          position: absolute; top: 0; left: -60%;
          width: 35%; height: 100%;
          background: rgba(255,255,255,0.28);
          transform: skewX(-18deg);
          animation: shimmer 2.8s ease-in-out infinite 1.2s;
        }
        @media (max-width: 768px) {
          .snx-nav-links { display: none !important; }
          .snx-nav-cta   { display: none !important; }
          .snx-nav-divider { display: none !important; }
        }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        height: 70, display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 5%",
        background: scrolled ? "rgba(3,7,20,0.97)" : "rgba(4,9,26,0.15)",
        backdropFilter: "blur(24px)",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.1)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.5), inset 0 -1px 0 rgba(0,212,255,0.07)" : "none",
        transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
        animation: "navSlideDown 0.7s ease forwards",
      }}>

        {/* Logo */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer" }}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
        >
          <img src={logoImg} alt="SmarterNX" style={{
            width: 46, height: 46, objectFit: "contain", mixBlendMode: "screen",
            animation: "logoPulse 3s ease-in-out infinite",
            transition: "transform 0.3s",
            transform: logoHovered ? "rotate(-8deg) scale(1.13)" : "rotate(0) scale(1)",
          }} />
          <div>
            <div style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 900, fontSize: 21, letterSpacing: "-0.5px",
              background: logoHovered ? "linear-gradient(135deg,#00d4ff,#ffffff)" : "none",
              WebkitBackgroundClip: logoHovered ? "text" : "unset",
              WebkitTextFillColor: logoHovered ? "transparent" : "unset",
              transition: "all 0.3s",
              color: "#fff",
            }}>
              Smarter<span style={{ color: "#00d4ff", WebkitTextFillColor: "#00d4ff" }}>NX</span>
            </div>
            <div style={{ fontSize: 9, color: "rgba(0,212,255,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: -2 }}>
              Intelligence · Integrated
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="snx-nav-links" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s/g, "-")}`}
              className={`nav-link-snx${activeLink === link ? " snx-active" : ""}`}
              onClick={() => setActiveLink(link)}
            >{link}</a>
          ))}
          <div className="snx-nav-divider" style={{ width: 1, height: 22, background: "rgba(255,255,255,0.08)" }} />
          <button className="snx-cta-btn snx-nav-cta" onClick={() => setActiveLink("Contact")}>Get Started ↗</button>
        </div>
      </nav>
    </>
  );
}

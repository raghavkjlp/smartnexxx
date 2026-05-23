import { NAV_LINKS } from "../../data/constants";
import logoImg from "../../assets/logo.png";
export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "42px 5%",
        background: "rgba(0,0,0,0.22)",
      }}
    >
      <div
        style={{
          maxWidth: 1200, margin: "0 auto",
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 18,
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src={logoImg}
            alt="SmarterNX Logo"
            style={{
              width: 38, height: 38,
              objectFit: "contain",
              mixBlendMode: "screen",
              filter: "brightness(1.1)",
            }}
          />
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 17 }}>
            Smarter<span style={{ color: "#00d4ff" }}>NX</span>
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {NAV_LINKS.map(link => (
            <span
              key={link}
              style={{ color: "#3d5068", fontSize: 13, cursor: "pointer", transition: "color 0.2s" }}
              onMouseOver={e => e.target.style.color = "#00d4ff"}
              onMouseOut={e  => e.target.style.color = "#3d5068"}
            >
              {link}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div style={{ color: "#253040", fontSize: 12 }}>
          © 2025 SmarterNX · Intelligence, Integrated.
        </div>
      </div>
    </footer>
  );
}

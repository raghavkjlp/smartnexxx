import ParticleCanvas from "../ui/ParticleCanvas";
import TypingText     from "../ui/TypingText";

const TYPING_WORDS = ["Learning.", "Innovation.", "Intelligence.", "Growth.", "The Future."];

const FLOATING_CARDS = [
  { icon: "🧠", label: "AI Models",    val: "50+",  top: "22%", left: "2%",  delay: "0s"   },
  { icon: "⚡", label: "Deployments",  val: "200+", top: "68%", left: "2%",  delay: "0.6s" },
  { icon: "🌍", label: "Countries",    val: "50+",  top: "22%", right: "2%", delay: "1.1s" },
  { icon: "🏆", label: "Client Score", val: "98%",  top: "68%", right: "2%", delay: "1.6s" },
];

export default function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center",
      padding: "120px 5% 80px",
      position: "relative", overflow: "hidden",
      background: "linear-gradient(160deg,#020918 0%,#04091a 40%,#060d24 70%,#050b1e 100%)",
    }}>
      <style>{`
        @keyframes heroFloat {
          0%,100% { transform: translateY(0px) rotate(0deg);   }
          33%      { transform: translateY(-10px) rotate(1deg); }
          66%      { transform: translateY(-5px) rotate(-1deg); }
        }
        @keyframes heroFadeUp {
          from { opacity:0; transform: translateY(40px); }
          to   { opacity:1; transform: translateY(0);    }
        }
        @keyframes glowPulse {
          0%,100% { opacity:0.6; transform:scale(1);    }
          50%      { opacity:1;   transform:scale(1.08); }
        }
        @keyframes floatCardIn {
          from { opacity:0; transform: translateY(16px); }
          to   { opacity:1; transform: translateY(0);    }
        }

        /* Floating cards — hidden on mobile, shown on desktop */
        .hero-float-card {
          position: absolute;
          background: rgba(4,15,40,0.88);
          border: 1px solid rgba(0,212,255,0.25);
          border-radius: 14px;
          padding: 13px 16px;
          display: flex; align-items: center; gap: 11px;
          backdrop-filter: blur(16px);
          box-shadow: 0 8px 28px rgba(0,0,0,0.45);
          animation: heroFloat 5s ease-in-out infinite, floatCardIn 0.8s ease forwards;
          z-index: 3;
          min-width: 140px;
        }
        .hero-float-card:hover {
          border-color: rgba(0,212,255,0.55);
          box-shadow: 0 12px 36px rgba(0,212,255,0.18);
        }

        /* Hide floating cards on screens < 900px */
        @media (max-width: 900px) {
          .hero-float-card { display: none !important; }
        }

        .snx-hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(0,212,255,0.06);
          border: 1px solid rgba(0,212,255,0.28);
          border-radius: 100px; padding: 9px 20px;
          font-size: 11px; color: #00d4ff; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          animation: heroFadeUp 0.8s ease 0.1s both;
          white-space: nowrap;
        }
        .snx-hero-h1  { animation: heroFadeUp 0.9s ease 0.25s both; }
        .snx-hero-type{ animation: heroFadeUp 0.9s ease 0.4s  both; }
        .snx-hero-p   { animation: heroFadeUp 0.9s ease 0.55s both; }
        .snx-hero-btns{ animation: heroFadeUp 0.9s ease 0.7s  both; }
        .snx-hero-trust{ animation: heroFadeUp 0.9s ease 0.85s both; }

        .snx-orbit-ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(0,212,255,0.07);
          pointer-events: none;
        }
        @media (max-width: 900px) {
          .snx-orbit-ring { display: none; }
        }

        /* Trust bar wrapping on mobile */
        @media (max-width: 600px) {
          .snx-trust-inner {
            flex-direction: column !important;
            gap: 10px !important;
            align-items: center !important;
          }
          .snx-trust-tags {
            display: flex !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 8px !important;
          }
        }
      `}</style>

      <ParticleCanvas />

      {/* Glow blobs */}
      <div style={{ position:"absolute", top:"5%",  left:"50%", width:700, height:700, background:"radial-gradient(circle,rgba(0,85,255,0.15),transparent 65%)",  borderRadius:"50%", pointerEvents:"none", animation:"glowPulse 6s ease-in-out infinite" }} />
      <div style={{ position:"absolute", top:"55%", left:"0%",  width:480, height:480, background:"radial-gradient(circle,rgba(0,212,255,0.08),transparent 65%)", borderRadius:"50%", pointerEvents:"none", animation:"glowPulse 8s ease-in-out infinite 2s" }} />
      <div style={{ position:"absolute", bottom:0,  right:0,    width:400, height:400, background:"radial-gradient(circle,rgba(0,50,200,0.1),transparent 65%)",   borderRadius:"50%", pointerEvents:"none" }} />

      {/* Orbit rings — desktop only */}
      {[320, 500, 680].map((s, i) => (
        <div key={s} className="snx-orbit-ring" style={{ width:s, height:s, top:`calc(50% - ${s/2}px)`, right:`-${s/3}px` }} />
      ))}

      {/* Floating stat cards — desktop only */}
      {FLOATING_CARDS.map(c => (
        <div key={c.label} className="hero-float-card" style={{ top:c.top, left:c.left, right:c.right, animationDelay:c.delay }}>
          <div style={{ fontSize:24 }}>{c.icon}</div>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:19, color:"#00d4ff", lineHeight:1 }}>{c.val}</div>
            <div style={{ fontSize:10, color:"#5a6e85", marginTop:3, textTransform:"uppercase", letterSpacing:"0.06em" }}>{c.label}</div>
          </div>
        </div>
      ))}

      {/* ── Main Content ── */}
      <div style={{ maxWidth:820, margin:"0 auto", width:"100%", position:"relative", zIndex:2, textAlign:"center" }}>

        <div className="snx-hero-badge">
          <span style={{ width:7, height:7, background:"#00d4ff", borderRadius:"50%", boxShadow:"0 0 10px #00d4ff", display:"inline-block", animation:"blink 1.5s ease-in-out infinite" }} />
          Next-Gen AI Platform · Intelligence Integrated
        </div>

        <h1 className="snx-hero-h1" style={{
          fontFamily:"'Syne',sans-serif", fontWeight:900,
          fontSize:"clamp(52px,9vw,128px)",
          lineHeight:0.9, letterSpacing:"-4px",
          color:"#fff", margin:"24px 0 0", userSelect:"none",
        }}>
          Smarter
          <span style={{ background:"linear-gradient(135deg,#00d4ff,#4488ff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>N</span>
          <span style={{ background:"linear-gradient(135deg,#4488ff,#0033cc)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>X</span>
        </h1>

        <div className="snx-hero-type" style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(18px,3vw,42px)", letterSpacing:"-0.5px", marginTop:14, minHeight:52 }}>
          Powering&nbsp;<TypingText words={TYPING_WORDS} />
        </div>

        <p className="snx-hero-p" style={{ color:"#6a7d96", fontSize:"clamp(14px,1.5vw,17px)", lineHeight:1.85, maxWidth:540, margin:"24px auto 36px" }}>
          SmarterNX is an AI-driven innovation company building intelligent, scalable products across{" "}
          <strong style={{color:"#aab4c8"}}>education</strong>,{" "}
          <strong style={{color:"#aab4c8"}}>healthcare</strong>,{" "}
          <strong style={{color:"#aab4c8"}}>enterprise</strong>, and{" "}
          <strong style={{color:"#aab4c8"}}>talent acquisition</strong>{" "}
          — transforming how the world thinks, learns, and operates.
        </p>

        <div className="snx-hero-btns" style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginBottom:44 }}>
          <button className="btn-primary" style={{ fontSize:15, padding:"15px 36px", borderRadius:10 }}>Explore Solutions →</button>
          <button className="btn-outline"  style={{ fontSize:15, padding:"14px 30px", borderRadius:10 }}>Watch Demo ▶</button>
        </div>

        {/* Trust bar */}
        <div className="snx-hero-trust snx-trust-inner" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:16, flexWrap:"wrap" }}>
          <span style={{ color:"#3d5068", fontSize:11, textTransform:"uppercase", letterSpacing:"0.08em", whiteSpace:"nowrap" }}>Trusted by teams at</span>
          <div className="snx-trust-tags" style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center" }}>
            {["Fortune 500", "EdTech Leaders", "Global NGOs", "Healthcare Orgs"].map(t => (
              <span key={t} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:6, padding:"5px 13px", fontSize:11, color:"#5a6e85", fontWeight:500, whiteSpace:"nowrap" }}>{t}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

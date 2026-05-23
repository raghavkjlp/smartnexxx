import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";

const MISSION_VISION = [
  { label:"Mission", icon:"🎯", text:"To create a future where AI seamlessly integrates with every enterprise, unlocking intelligence, efficiency, and strategic advantage at unprecedented scale." },
  { label:"Vision",  icon:"🔮", text:"Creating smarter generations of organizations through AI-integrated intelligence that drives innovation, efficiency, and lasting impact across every domain." },
];
const KEY_POINTS = [
  "Domain-specific AI — not one-size-fits-all",
  "Built for real-world deployment, not demos",
  "Secure, compliant, and scalable by design",
  "Continuous learning models that improve over time",
];

export default function AboutSection() {
  return (
    <section id="about" className="snx-section" style={{ background:"rgba(255,255,255,0.01)" }}>
      <style>{`
        @keyframes imgFloat { 0%,100%{transform:translateY(0) rotate(0.3deg)} 50%{transform:translateY(-8px) rotate(-0.3deg)} }
        .snx-about-img-main { width:100%; border-radius:20px; display:block; box-shadow:0 24px 60px rgba(0,0,0,0.5); animation:imgFloat 7s ease-in-out infinite; }
        .snx-about-img-accent { position:absolute; width:50%; border-radius:14px; box-shadow:0 14px 40px rgba(0,0,0,0.5); border:3px solid rgba(4,9,26,0.9); animation:imgFloat 9s ease-in-out infinite 1.5s; }
        .snx-kp-item { display:flex; align-items:center; gap:12px; padding:11px 0; border-bottom:1px solid rgba(255,255,255,0.04); transition:all 0.25s; }
        .snx-kp-item:hover { padding-left:5px; }
        .snx-kp-item:last-child { border-bottom:none; }
      `}</style>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <Tag>Who We Are</Tag>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,52px)", letterSpacing:"-1px", marginTop:8 }}>
              About <span style={{ color:"#00d4ff" }}>SmarterNX</span>
            </h2>
          </div>
        </Reveal>

        <div className="snx-grid-2">
          {/* Image */}
          <Reveal>
            <div style={{ position:"relative", paddingBottom:"16px", paddingRight:"16px" }}>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80" alt="Team" className="snx-about-img-main" />
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&q=80" alt="AI Work" className="snx-about-img-accent" style={{ bottom:"-20px", right:"-16px" }} />
              <div className="snx-about-stat-badge" style={{ position:"absolute", top:"-14px", left:"-14px", background:"linear-gradient(135deg,#00d4ff,#0055ff)", borderRadius:14, padding:"18px 22px", boxShadow:"0 14px 40px rgba(0,85,255,0.4)", zIndex:2 }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:900, fontSize:32, lineHeight:1 }}>10+</div>
                <div style={{ fontSize:11, opacity:0.9, marginTop:3, fontWeight:500 }}>Years Excellence</div>
              </div>
              <div className="snx-about-float-tag" style={{ position:"absolute", top:"38%", right:"-24px", background:"rgba(4,9,26,0.92)", border:"1px solid rgba(0,212,255,0.3)", borderRadius:12, padding:"11px 15px", backdropFilter:"blur(12px)", zIndex:2 }}>
                <div style={{ fontSize:10, color:"#00d4ff", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:3 }}>Active Projects</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:22 }}>200+</div>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <Reveal delay={140}>
            <Tag>Our Story</Tag>
            <h3 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(20px,2.6vw,34px)", letterSpacing:"-0.5px", marginBottom:16, marginTop:8, lineHeight:1.25 }}>
              A Next-Generation<br />AI Innovation Company
            </h3>
            <p style={{ color:"#5a6e85", fontSize:15, lineHeight:1.9, marginBottom:24 }}>
              SmarterNX designs and delivers curated, domain-specific AI products and services — <strong style={{color:"#aab4c8"}}>practical</strong>, <strong style={{color:"#aab4c8"}}>secure</strong>, and <strong style={{color:"#aab4c8"}}>tailored to real-world needs</strong>.
            </p>
            <div style={{ marginBottom:28 }}>
              {KEY_POINTS.map(p => (
                <div key={p} className="snx-kp-item">
                  <div style={{ width:22, height:22, borderRadius:6, background:"linear-gradient(135deg,#00d4ff,#0055ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, flexShrink:0 }}>✓</div>
                  <span style={{ color:"#8a9ab5", fontSize:14 }}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {MISSION_VISION.map(({ label, icon, text }) => (
                <div key={label} style={{ background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"20px 16px", transition:"all 0.3s" }}
                  onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(0,212,255,0.22)"; e.currentTarget.style.background="rgba(0,212,255,0.04)";}}
                  onMouseOut={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"; e.currentTarget.style.background="rgba(255,255,255,0.025)";}}
                >
                  <div style={{ marginBottom:7 }}>{icon}</div>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:11, color:"#00d4ff", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:7 }}>{label}</div>
                  <p style={{ color:"#5a6e85", fontSize:12.5, lineHeight:1.75 }}>{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

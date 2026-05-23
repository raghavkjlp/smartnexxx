import Reveal from "../ui/Reveal";

export default function CTASection() {
  return (
    <section className="snx-section">
      <Reveal>
        <div style={{ maxWidth:900, margin:"0 auto", textAlign:"center", background:"linear-gradient(135deg,rgba(0,85,255,0.13),rgba(0,212,255,0.08))", border:"1px solid rgba(0,212,255,0.17)", borderRadius:24, padding:"clamp(40px,7vw,72px) clamp(24px,5vw,48px)", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-80, right:-80, width:280, height:280, background:"radial-gradient(circle,rgba(0,212,255,0.12),transparent 70%)", borderRadius:"50%", pointerEvents:"none" }} />
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(24px,4vw,46px)", letterSpacing:"-0.8px", marginBottom:14, position:"relative" }}>
            Ready to Build Something<br /><span style={{ color:"#00d4ff" }}>Extraordinary?</span>
          </h2>
          <p style={{ color:"#5a6e85", fontSize:"clamp(14px,1.5vw,16px)", maxWidth:420, margin:"0 auto 32px", lineHeight:1.75 }}>
            Let's talk about how AI can transform your operations, reduce costs, and accelerate growth.
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-primary" style={{ fontSize:15, padding:"14px 32px" }}>Schedule a Call →</button>
            <button className="btn-outline"  style={{ fontSize:15 }}>View Our Work</button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

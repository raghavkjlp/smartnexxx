import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";
import { WHAT_WE_DO } from "../../data/constants";

export default function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="snx-section" style={{ background:"rgba(255,255,255,0.015)", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <Tag>Our Capabilities</Tag>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,52px)", letterSpacing:"-1px", marginTop:8 }}>
              What We <span style={{ color:"#00d4ff" }}>Do?</span>
            </h2>
          </div>
        </Reveal>

        <div className="snx-grid-2" style={{ alignItems:"center" }}>
          {/* Image */}
          <Reveal>
            <div style={{ borderRadius:22, background:"linear-gradient(135deg,rgba(0,212,255,0.07),rgba(0,85,255,0.1))", border:"1px solid rgba(0,212,255,0.14)", overflow:"hidden", aspectRatio:"1", position:"relative" }}>
              <img src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=700&q=80" alt="AI" style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.45, mixBlendMode:"luminosity" }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(0,85,255,0.3),rgba(0,212,255,0.16))", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", textAlign:"center", padding:24 }}>
                <div style={{ fontSize:52, marginBottom:12 }}>⚙️</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"clamp(16px,2vw,22px)" }}>AI-Powered<br />Enterprise Systems</div>
              </div>
            </div>
          </Reveal>

          {/* Cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {WHAT_WE_DO.map((item, i) => (
              <Reveal key={item.num} delay={i * 80}>
                <div className="card" style={{ padding:"20px 22px", display:"flex", gap:16, alignItems:"flex-start" }}>
                  <div style={{ width:44, height:44, flexShrink:0, background:"linear-gradient(135deg,#00d4ff,#0055ff)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:13 }}>{item.num}</div>
                  <div>
                    <h4 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14.5, marginBottom:5 }}>{item.title}</h4>
                    <p style={{ color:"#5a6e85", fontSize:13, lineHeight:1.7 }}>{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

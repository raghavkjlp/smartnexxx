import { useState, useEffect } from "react";
import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";
import { TESTIMONIALS } from "../../data/constants";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="snx-section" style={{ background:"rgba(255,255,255,0.015)", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth:760, margin:"0 auto", textAlign:"center" }}>
        <Reveal>
          <Tag>Testimonials</Tag>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(26px,3.5vw,44px)", letterSpacing:"-0.8px", marginBottom:44, marginTop:8 }}>
            What Our Clients Say
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="card" style={{ padding:"clamp(28px,5vw,44px)" }}>
            <div style={{ fontSize:48, color:"rgba(0,212,255,0.13)", lineHeight:1, marginBottom:8, fontFamily:"Georgia,serif", userSelect:"none" }}>"</div>
            <p style={{ fontSize:"clamp(15px,2vw,17px)", lineHeight:1.85, color:"#b0bfd0", fontStyle:"italic", minHeight:80, marginBottom:24 }}>{TESTIMONIALS[active].text}</p>
            <div style={{ display:"flex", alignItems:"center", gap:13, justifyContent:"center" }}>
              <img src={TESTIMONIALS[active].avatar} alt="" style={{ width:46, height:46, borderRadius:"50%", border:"2px solid rgba(0,212,255,0.35)" }} />
              <div style={{ textAlign:"left" }}>
                <div style={{ fontWeight:600, fontSize:14 }}>{TESTIMONIALS[active].name}</div>
                <div style={{ color:"#3d5068", fontSize:12 }}>{TESTIMONIALS[active].role}</div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, justifyContent:"center", marginTop:22 }}>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActive(i)} style={{ width:i===active?24:8, height:8, borderRadius:4, background:i===active?"#00d4ff":"rgba(255,255,255,0.12)", border:"none", cursor:"pointer", transition:"all 0.3s" }} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

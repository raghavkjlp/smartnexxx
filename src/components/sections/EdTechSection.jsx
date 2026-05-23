import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";
import { EDTECH_PROBLEMS, EDTECH_SOLUTIONS } from "../../data/constants";

export default function EdTechSection() {
  return (
    <section id="ed-tech" className="snx-section">
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <Tag>Education Technology</Tag>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,52px)", letterSpacing:"-1px", marginTop:8 }}>
              Our Role in <span style={{ color:"#00d4ff" }}>Ed-Tech</span>
            </h2>
            <p style={{ color:"#5a6e85", fontSize:15, marginTop:12, maxWidth:500, margin:"12px auto 0", lineHeight:1.78 }}>
              We offer a balance of academics, cognitive skills, career clarity, and innovation exposure that traditional ecosystems lack.
            </p>
          </div>
        </Reveal>

        <div className="snx-grid-edtech">
          {/* Problems */}
          <Reveal>
            <div className="card" style={{ padding:"28px 22px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:12, color:"#00d4ff", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:20 }}>What We Solve</div>
              {EDTECH_PROBLEMS.map(p => (
                <div key={p} style={{ display:"flex", alignItems:"center", gap:11, marginBottom:13 }}>
                  <div style={{ width:8, height:8, background:"rgba(255,90,90,0.75)", borderRadius:"50%", flexShrink:0, boxShadow:"0 0 8px rgba(255,90,90,0.4)" }} />
                  <span style={{ color:"#8a9ab5", fontSize:14 }}>{p}</span>
                </div>
              ))}
              <div style={{ marginTop:20, padding:"14px", background:"rgba(0,212,255,0.04)", borderRadius:11, border:"1px solid rgba(0,212,255,0.1)" }}>
                <p style={{ color:"#5a6e85", fontSize:12, lineHeight:1.75, fontStyle:"italic" }}>"We offer a balance of academics, cognitive skills, career clarity, and innovation exposure that traditional ecosystems lack."</p>
              </div>
            </div>
          </Reveal>

          {/* Solutions grid */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            {EDTECH_SOLUTIONS.map((s, i) => (
              <Reveal key={s.num} delay={i * 90}>
                <div className="card" style={{ padding:"24px 20px" }}>
                  <div style={{ width:32, height:32, borderRadius:9, background:"linear-gradient(135deg,#00d4ff,#0055ff)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:12, marginBottom:13 }}>{s.num}</div>
                  <h4 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, marginBottom:8, lineHeight:1.4 }}>{s.title}</h4>
                  <p style={{ color:"#5a6e85", fontSize:12.5, lineHeight:1.7 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

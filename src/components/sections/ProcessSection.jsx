import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";

const STEPS = [
  { num:"01", icon:"🔍", title:"Discover & Diagnose", desc:"We deep-dive into your domain, data, and goals. No generic frameworks — we map the exact problem worth solving." },
  { num:"02", icon:"🏗️", title:"Design the Solution",  desc:"Our architects design a modular AI blueprint — from model selection to integration layer and data pipelines." },
  { num:"03", icon:"⚙️", title:"Build & Iterate",      desc:"Agile sprints, continuous model evaluation, and real user feedback loops until the product truly performs." },
  { num:"04", icon:"🚀", title:"Deploy & Scale",       desc:"Smooth launch onto your infrastructure with full monitoring, support, and scale-up planning from day one." },
];

export default function ProcessSection() {
  return (
    <section className="snx-section" style={{ position:"relative", overflow:"hidden" }}>
      <style>{`
        .snx-step-card { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:20px; padding:32px 24px; transition:all 0.35s; position:relative; overflow:hidden; }
        .snx-step-card:hover { background:rgba(0,212,255,0.04); border-color:rgba(0,212,255,0.22); transform:translateY(-6px); box-shadow:0 20px 48px rgba(0,212,255,0.08); }
        .snx-step-num { position:absolute; top:16px; right:20px; font-family:'Syne',sans-serif; font-weight:900; font-size:52px; color:rgba(0,212,255,0.06); line-height:1; pointer-events:none; transition:color 0.35s; }
        .snx-step-card:hover .snx-step-num { color:rgba(0,212,255,0.12); }
        /* Hide connector line on mobile */
        .snx-process-connector { display:block; }
        @media(max-width:960px){ .snx-process-connector { display:none !important; } }
      `}</style>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:800, height:400, background:"radial-gradient(ellipse,rgba(0,85,255,0.06),transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", position:"relative" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <Tag>How We Work</Tag>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,50px)", letterSpacing:"-1px", marginTop:8 }}>
              From Idea to <span style={{ color:"#00d4ff" }}>Impact</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ position:"relative" }}>
          <div className="snx-process-connector" style={{ position:"absolute", top:46, left:"12%", right:"12%", height:1, background:"linear-gradient(90deg,transparent,rgba(0,212,255,0.22),rgba(0,212,255,0.22),transparent)", zIndex:0 }} />
          <div className="snx-process-grid" style={{ position:"relative", zIndex:1 }}>
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 100}>
                <div className="snx-step-card">
                  <div className="snx-step-num">{s.num}</div>
                  <div style={{ width:50, height:50, borderRadius:14, background:"linear-gradient(135deg,rgba(0,212,255,0.12),rgba(0,85,255,0.12))", border:"1px solid rgba(0,212,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:18 }}>{s.icon}</div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:9, color:"#fff" }}>{s.title}</h3>
                  <p style={{ color:"#5a6e85", fontSize:13.5, lineHeight:1.75 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

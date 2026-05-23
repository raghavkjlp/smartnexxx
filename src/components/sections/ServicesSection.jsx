import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";

const SERVICES = [
  { icon:"🤖", title:"Enterprise AI",           desc:"End-to-end intelligent automation for enterprise workflows — from data ingestion to decision-making at scale.",                              tags:["LLMs","Automation","NLP"],    color:"#00d4ff" },
  { icon:"🎓", title:"Ed-Tech Platform",         desc:"Personalized learning ecosystems powered by adaptive AI — built for schools, universities, and corporates.",                              tags:["LMS","Adaptive","Analytics"], color:"#0077ff" },
  { icon:"🏥", title:"Healthcare AI",            desc:"Clinical decision support, diagnostic AI, and patient engagement tools that improve outcomes and reduce costs.",                           tags:["Diagnostics","EHR","Predict"], color:"#00c8ff" },
  { icon:"🎯", title:"Talent Intelligence",      desc:"Smart hiring, skills mapping, and workforce analytics that help organizations build future-ready teams.",                                 tags:["Recruitment","Skills","HR"],  color:"#3366ff" },
  { icon:"📊", title:"Business Analytics",       desc:"Real-time dashboards and predictive models that surface insights hidden in your operational data.",                                       tags:["BI","Predictive","KPIs"],     color:"#00e5ff" },
  { icon:"🔐", title:"Secure AI Infrastructure", desc:"On-premise and cloud AI deployments with enterprise-grade security, compliance, and data governance.",                                    tags:["Security","Compliance","Cloud"], color:"#0044cc" },
];

export default function ServicesSection() {
  return (
    <section id="services" className="snx-section" style={{ background:"#03060f", position:"relative", overflow:"hidden" }}>
      <style>{`
        .snx-svc-card { background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.06); border-radius:20px; padding:30px 24px; transition:all 0.35s; position:relative; overflow:hidden; }
        .snx-svc-card::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(0,212,255,0.04),transparent 60%); opacity:0; transition:opacity 0.35s; border-radius:20px; }
        .snx-svc-card:hover { transform:translateY(-7px); border-color:rgba(0,212,255,0.28); box-shadow:0 20px 56px rgba(0,212,255,0.1); }
        .snx-svc-card:hover::before { opacity:1; }
        .snx-svc-icon { width:52px; height:52px; border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:24px; margin-bottom:18px; transition:transform 0.3s; }
        .snx-svc-card:hover .snx-svc-icon { transform:scale(1.1) rotate(-4deg); }
      `}</style>
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(0,212,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.025) 1px,transparent 1px)", backgroundSize:"60px 60px", pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", position:"relative" }}>
        <Reveal>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <Tag>Our Services</Tag>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,50px)", letterSpacing:"-1px", marginTop:8 }}>
              What We <span style={{ color:"#00d4ff" }}>Build</span> For You
            </h2>
            <p style={{ color:"#5a6e85", fontSize:15, maxWidth:480, margin:"12px auto 0", lineHeight:1.8 }}>Domain-specific AI products designed for real-world impact — not just demos.</p>
          </div>
        </Reveal>
        <div className="snx-grid-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <div className="snx-svc-card">
                <div className="snx-svc-icon" style={{ background:`linear-gradient(135deg,${s.color}22,${s.color}11)`, border:`1px solid ${s.color}33` }}>{s.icon}</div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:9, color:"#fff" }}>{s.title}</h3>
                <p style={{ color:"#5a6e85", fontSize:13.5, lineHeight:1.75, marginBottom:16 }}>{s.desc}</p>
                <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                  {s.tags.map(t => <span key={t} style={{ fontSize:11, padding:"4px 10px", borderRadius:20, background:`${s.color}15`, border:`1px solid ${s.color}30`, color:s.color, fontWeight:600 }}>{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

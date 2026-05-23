import { useState, useEffect, useRef } from "react";
import { STATS } from "../../data/constants";

function StatItem({ value, label, index, isLast }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      textAlign:"center", padding:"32px 12px",
      borderRight: !isLast ? "1px solid rgba(255,255,255,0.05)" : "none",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.7s ease ${index*120}ms, transform 0.7s ease ${index*120}ms`,
    }}>
      <div style={{
        fontFamily:"'Syne',sans-serif", fontWeight:900, fontSize:"clamp(28px,5vw,50px)",
        background:"linear-gradient(135deg,#00d4ff,#4488ff)",
        WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1, marginBottom:8,
      }}>{value}</div>
      <div style={{ color:"#3d5068", fontSize:"clamp(10px,1.2vw,12px)", textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:500 }}>{label}</div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", borderBottom:"1px solid rgba(255,255,255,0.05)", background:"linear-gradient(90deg,rgba(0,85,255,0.04),rgba(0,212,255,0.03),rgba(0,85,255,0.04))", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:"-100%", width:"30%", height:"100%", background:"linear-gradient(90deg,transparent,rgba(0,212,255,0.04),transparent)", animation:"statscan 4s linear infinite" }} />
      <div className="snx-stats-grid" style={{ maxWidth:1200, margin:"0 auto" }}>
        {STATS.map((s, i) => <StatItem key={s.label} value={s.value} label={s.label} index={i} isLast={i === STATS.length - 1} />)}
      </div>
    </div>
  );
}

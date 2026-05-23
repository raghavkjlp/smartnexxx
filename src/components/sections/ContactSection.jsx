import { useState } from "react";
import Reveal from "../ui/Reveal";
import Tag    from "../ui/Tag";

const REGEX = {
  name:    /^[A-Za-z\s]{2,50}$/,
  email:   /^[^\s@]+@(gmail|yahoo|outlook|hotmail|smarternx)\.(com|in|org|net)$/i,
  company: /^[A-Za-z\s]{2,60}$/,
  message: /^.{10,}$/,
};
const ERR_MSG = {
  name:    "Only alphabets allowed (min 2 chars)",
  email:   "Enter valid email e.g. abc@gmail.com",
  company: "Only alphabets allowed (min 2 chars)",
  message: "At least 10 characters required",
};
const CONTACT_INFO = [
  ["📍","Website","www.SMARTERNX.com"],
  ["📧","Email","hello@smarternx.com"],
  ["📞","Phone","+1 (800) 555-0199"],
];

export default function ContactSection() {
  const [form,      setForm]      = useState({ name:"", email:"", company:"", message:"" });
  const [errors,    setErrors]    = useState({});
  const [touched,   setTouched]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (f, v) => {
    if (!v && f !== "company") return "This field is required";
    if (!v) return "";
    if (!REGEX[f].test(v)) return ERR_MSG[f];
    return "";
  };
  const onChange = (f, v) => { setForm(p=>({...p,[f]:v})); if (touched[f]) setErrors(p=>({...p,[f]:validate(f,v)})); };
  const onBlur   = (f)    => { setTouched(p=>({...p,[f]:true})); setErrors(p=>({...p,[f]:validate(f,form[f])})); };
  const onSubmit = ()     => {
    const fields=["name","email","company","message"], e={}, t={};
    fields.forEach(f=>{ t[f]=true; e[f]=validate(f,form[f]); });
    setTouched(t); setErrors(e);
    if (!fields.some(f=>e[f])) setSubmitted(true);
  };
  const iStyle = (f) => ({
    background:"rgba(255,255,255,0.04)",
    border:`1.5px solid ${errors[f]?"#ff4d4d":touched[f]&&!errors[f]&&form[f]?"#00d4ff":"rgba(255,255,255,0.1)"}`,
    borderRadius:10, padding:"13px 15px", color:"#fff",
    fontFamily:"'DM Sans',sans-serif", fontSize:14,
    width:"100%", outline:"none", transition:"border-color 0.2s",
  });

  return (
    <section id="contact" className="snx-section" style={{ background:"rgba(255,255,255,0.015)", borderTop:"1px solid rgba(255,255,255,0.05)" }}>
      <div className="snx-grid-contact" style={{ maxWidth:1200, margin:"0 auto" }}>

        {/* Info */}
        <Reveal>
          <Tag>Contact Us</Tag>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(22px,3vw,38px)", letterSpacing:"-0.5px", marginBottom:16, marginTop:8 }}>
            Let's Start a Conversation
          </h2>
          <p style={{ color:"#5a6e85", fontSize:14.5, lineHeight:1.82, marginBottom:32 }}>
            Whether you're exploring AI for the first time or scaling an existing program, our team is ready to help. We respond within 24 hours.
          </p>
          {CONTACT_INFO.map(([icon, label, val]) => (
            <div key={label} style={{ display:"flex", gap:13, marginBottom:18, alignItems:"center" }}>
              <div style={{ width:42, height:42, background:"rgba(0,212,255,0.07)", border:"1px solid rgba(0,212,255,0.14)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, flexShrink:0 }}>{icon}</div>
              <div>
                <div style={{ fontSize:10, color:"#3d5068", marginBottom:2, textTransform:"uppercase", letterSpacing:"0.06em" }}>{label}</div>
                <div style={{ fontSize:14, color:"#aab4c8" }}>{val}</div>
              </div>
            </div>
          ))}
        </Reveal>

        {/* Form */}
        <Reveal delay={130}>
          {submitted ? (
            <div style={{ background:"rgba(0,212,255,0.05)", border:"1px solid rgba(0,212,255,0.18)", borderRadius:20, padding:"50px 32px", textAlign:"center" }}>
              <div style={{ fontSize:48, marginBottom:14 }}>✅</div>
              <h3 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:22, marginBottom:9 }}>Message Sent!</h3>
              <p style={{ color:"#5a6e85", fontSize:14 }}>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div style={{ background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:20, padding:"clamp(24px,4vw,34px)" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                {[{f:"name",placeholder:"Your Name *"},{f:"email",placeholder:"Email Address * (e.g. abc@gmail.com)"},{f:"company",placeholder:"Company (optional)"}].map(({f,placeholder})=>(
                  <div key={f} style={{ marginBottom:10 }}>
                    <input placeholder={placeholder} value={form[f]} onChange={e=>onChange(f,e.target.value)} onBlur={()=>onBlur(f)} style={iStyle(f)} />
                    {errors[f]              && <div style={{ color:"#ff4d4d", fontSize:12, marginTop:4 }}>⚠ {errors[f]}</div>}
                    {touched[f]&&!errors[f]&&form[f] && <div style={{ color:"#00d4ff", fontSize:12, marginTop:4 }}>✓ Looks good!</div>}
                  </div>
                ))}
                <div style={{ marginBottom:10 }}>
                  <textarea rows={5} placeholder="Tell us about your project... *" value={form.message} onChange={e=>onChange("message",e.target.value)} onBlur={()=>onBlur("message")} style={{...iStyle("message"),resize:"vertical"}} />
                  {errors.message              && <div style={{ color:"#ff4d4d", fontSize:12, marginTop:4 }}>⚠ {errors.message}</div>}
                  {touched.message&&!errors.message&&form.message && <div style={{ color:"#00d4ff", fontSize:12, marginTop:4 }}>✓ Perfect!</div>}
                </div>
                <button className="btn-primary" onClick={onSubmit} style={{ fontSize:15, padding:"14px", width:"100%", marginTop:4 }}>Send Message →</button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

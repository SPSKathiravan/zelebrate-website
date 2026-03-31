import { useState, useEffect } from "react";

const G = {
  purple: "#3B1F8C",
  purple2: "#4E2DA8",
  purple3: "#6A3FCC",
  purpleL: "#EDE8FA",
  gold: "#C8973A",
  gold2: "#E8BC5E",
  gold3: "#F5D98A",
  white: "#FFFFFF",
  ink: "#0F0520",
  muted: "#6B5B8A",
  cream: "#F7F4FD",
  blush: "#EDE6FA",
};

const SERVICES = [
  {
    id: "01",
    emoji: "🎪",
    title: "Stage Decoration",
    sub: "Grand Setups & Backdrops",
    body: "We sculpt spaces into breathtaking stages. Towering floral arches, dramatic LED walls, bespoke thematic installations — each setup is a one-of-a-kind masterpiece built around your story.",
    pills: ["Floral Arches", "LED Walls", "Balloon Sculpting", "Themed Backdrops", "Aisle Design"],
  },
  {
    id: "02",
    emoji: "🎁",
    title: "Gift Hampers",
    sub: "Curated Luxury Gifting",
    body: "Every hamper is a love letter. We handpick premium items, pair them with intention, and wrap them in packaging so beautiful guests won't want to open them.",
    pills: ["Wedding Favours", "Corporate Gifting", "Custom Curation", "Festival Specials", "Luxury Packaging"],
  },
  {
    id: "03",
    emoji: "🎬",
    title: "Event Videography",
    sub: "Cinematic Memory Keeping",
    body: "We don't film events — we craft cinema. 4K drone aerials, slo-mo moments, colour-graded films that feel like they belong on a screen. Your story, told beautifully.",
    pills: ["4K Cinematic", "Drone Aerials", "Same-Day Reels", "Highlight Films", "Candid Coverage"],
  },
];

const WHY = [
  { icon: "🎯", title: "Detail-Obsessed", body: "Every ribbon, frame, and hamper item treated as the most important thing in the room. Because to you — it is." },
  { icon: "💡", title: "Fresh Creative Vision", body: "No two events look alike. We bring bold ideas to every brief — your celebration will never feel copy-pasted." },
  { icon: "🤝", title: "Your Partner, Not a Vendor", body: "We walk with you from first call to last dance. Responsive, transparent, genuinely invested in your happiness." },
  { icon: "✨", title: "Quality Without Compromise", body: "Premium materials, trusted suppliers, zero shortcuts. If it doesn't meet our standard, it doesn't touch your event." },
  { icon: "⏱️", title: "On Time, Every Time", body: "Deadlines are sacred. Setup done before guests arrive. Films delivered on schedule. Always." },
  { icon: "❤️", title: "We Genuinely Care", body: "This isn't just business. We get emotional at weddings. We celebrate your wins. Your joy is our joy." },
];

const PROMISE = [
  { img: "/promise-01.png", title: "No Hidden Costs", body: "What we quote is what you pay. Full transparency from day one. No last-minute surprises." },
  { img: "/promise-02.png", title: "Always Reachable", body: "Direct line to your coordinator. No bots, no delays — real humans who care." },
  { img: "/promise-03.png", title: "Unlimited Plan Revisions", body: "Until you're 100% happy we keep refining. Your vision is the only brief that matters." },
  { img: "/promise-04.png", title: "First Event, Full Effort", body: "Being new means we have everything to prove. Expect us to go above and beyond every time." },
];

const PROCESS = [
  { n: "01", img: "/process-01.png", title: "Share Your Vision", desc: "Tell us your event, date, theme, and budget. We absorb every detail with care." },
  { n: "02", img: "/process-02.png", title: "We Craft the Plan", desc: "Full proposal with mood boards, timeline, and completely transparent pricing." },
  { n: "03", img: "/process-03.png", title: "We Handle Setup", desc: "Our crew arrives early. You arrive to a finished, breathtaking masterpiece." },
  { n: "04", img: "/process-04.png", title: "You Celebrate", desc: "Be fully present. We manage every detail from behind the scenes." },
];

const serviceLinks = ["Stage Decoration", "Gift Hampers", "Event Videography", "Floral Arches", "LED Wall Setup", "Balloon Sculpting"];

const contactItems = [
  { label: "Location", val: "Udupi, Karnataka, India", link: "" },
  { label: "Email", val: "info@zelebratemoments.in", link: "" },
  { label: "Phone", val: "+91 63664 17621", link: "" },
  { label: "Instagram", val: "@zelebratemoments", link: "https://www.instagram.com/zelebratemoments" },
];

function InstagramIcon({ size = 16, color = "rgba(255,255,255,.6)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

export default function Zelebrate() {
  const [activeSvc, setActiveSvc] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [visible, setVisible] = useState(new Set<string>());

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 60);
    const onMouse = (e: MouseEvent) =>
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting && e.target.id)
            setVisible((p) => new Set([...p, e.target.id]));
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll("[data-v]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const v = (id: string) => visible.has(id);

  const gt: React.CSSProperties = {
    background: `linear-gradient(110deg,${G.gold} 0%,${G.gold2} 45%,${G.gold3} 70%,${G.gold} 100%)`,
    backgroundSize: "260% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "shimmer 4s linear infinite",
  };

  return (
    <div style={{ background: G.white, color: G.ink, fontFamily: "'Cormorant Garamond',Georgia,serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,600&family=Jost:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:linear-gradient(${G.purple},${G.gold});}
        @keyframes shimmer{to{background-position:260% center;}}
        @keyframes floatUp{from{opacity:0;transform:translateY(48px);}to{opacity:1;transform:translateY(0);}}
        @keyframes revealL{from{opacity:0;transform:translateX(-44px);}to{opacity:1;transform:translateX(0);}}
        @keyframes revealR{from{opacity:0;transform:translateX(44px);}to{opacity:1;transform:translateX(0);}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-16px);}to{opacity:1;transform:translateY(0);}}
        @keyframes orbit{to{transform:rotate(360deg);}}
        @keyframes orbitR{to{transform:rotate(-360deg);}}
        @keyframes ping{0%,100%{transform:scale(1);opacity:1;}60%{transform:scale(2);opacity:0;}}
        @keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}
        @keyframes sweepIn{from{transform:translateX(-100%);}to{transform:translateX(300%);}}
        @keyframes btnSlideUp{from{opacity:0;transform:translateY(40px);}to{opacity:1;transform:translateY(0);}}
        @keyframes ftRiseLeft{from{opacity:0;transform:translateX(-60px);}to{opacity:1;transform:translateX(0);}}
        @keyframes ftRiseRight{from{opacity:0;transform:translateX(60px);}to{opacity:1;transform:translateX(0);}}
        @keyframes ftRiseUp{from{opacity:0;transform:translateY(50px);}to{opacity:1;transform:translateY(0);}}
        @keyframes ftLineGrow{from{transform:scaleX(0);}to{transform:scaleX(1);}}
        @keyframes ftFloatOrb{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-18px) scale(1.04);}}
        @keyframes ftSpinRing{to{transform:translate(-50%,-50%) rotate(360deg);}}
        @keyframes ftSpinRingR{to{transform:translate(-50%,-50%) rotate(-360deg);}}
        @keyframes ftCounter{from{opacity:0;transform:scale(.7);}to{opacity:1;transform:scale(1);}}
        .ft-rise-left{animation:ftRiseLeft .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-rise-right{animation:ftRiseRight .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-rise-up{animation:ftRiseUp .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-line-grow{animation:ftLineGrow 1.2s cubic-bezier(.22,1,.36,1) both;transform-origin:left;}
        .in-floatUp{animation:floatUp .85s cubic-bezier(.22,1,.36,1) both;}
        .in-revealL{animation:revealL .85s cubic-bezier(.22,1,.36,1) both;}
        .in-revealR{animation:revealR .85s cubic-bezier(.22,1,.36,1) both;}
        .hidden{opacity:0;}
        .btn-p{display:inline-flex;align-items:center;gap:10px;padding:17px 46px;border-radius:6px;cursor:pointer;font-family:'Jost',sans-serif;font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;text-decoration:none;background:linear-gradient(135deg,${G.purple},${G.purple2},${G.purple3});color:white;border:none;position:relative;overflow:hidden;box-shadow:0 10px 40px rgba(59,31,140,.4);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;}
        .btn-p:hover{transform:translateY(-5px);box-shadow:0 22px 55px rgba(59,31,140,.5);}
        .btn-g{display:inline-flex;align-items:center;gap:10px;padding:17px 46px;border-radius:6px;cursor:pointer;font-family:'Jost',sans-serif;font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;text-decoration:none;background:linear-gradient(135deg,${G.gold},${G.gold2},${G.gold3});color:white;border:none;position:relative;overflow:hidden;box-shadow:0 10px 40px rgba(200,151,58,.35);transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s;animation:shimmer 3s linear infinite;}
        .btn-g:hover{transform:translateY(-5px);box-shadow:0 22px 55px rgba(200,151,58,.5);}
        .btn-outline{display:inline-flex;align-items:center;gap:10px;padding:16px 46px;border-radius:6px;cursor:pointer;font-family:'Jost',sans-serif;font-size:12px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;text-decoration:none;background:transparent;color:white;border:2px solid rgba(255,255,255,.7);position:relative;overflow:hidden;transition:all .35s cubic-bezier(.22,1,.36,1);}
        .btn-outline span{position:relative;z-index:1;}
        .btn-outline::before{content:'';position:absolute;inset:0;background:rgba(255,255,255,.15);transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.22,1,.36,1);}
        .btn-outline:hover{color:white;transform:translateY(-4px);}
        .btn-outline:hover::before{transform:scaleX(1);}
        .nav-link{font-family:'Jost',sans-serif;font-size:11px;font-weight:500;letter-spacing:1.8px;text-transform:uppercase;color:${G.muted};text-decoration:none;position:relative;padding:4px 0;transition:color .25s;}
        .nav-link::after{content:'';position:absolute;bottom:0;left:0;height:1.5px;width:0;background:linear-gradient(90deg,${G.purple},${G.gold});transition:width .3s;border-radius:2px;}
        .nav-link:hover{color:${G.purple};}
        .nav-link:hover::after{width:100%;}
        .stab{padding:24px 28px;border-radius:14px;cursor:pointer;border:1.5px solid transparent;background:white;transition:all .4s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden;}
        .stab:hover{border-color:rgba(59,31,140,.2);transform:translateX(5px);box-shadow:0 8px 28px rgba(59,31,140,.08);}
        .stab.on{background:linear-gradient(135deg,${G.purpleL},${G.blush});border-color:${G.purple};transform:translateX(10px);box-shadow:0 16px 48px rgba(59,31,140,.15);}
        .stab.on::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,${G.purple},${G.gold});border-radius:0 3px 3px 0;}
        .pill{display:inline-block;padding:7px 18px;border-radius:5px;background:${G.purpleL};border:1px solid rgba(59,31,140,.18);color:${G.purple};font-family:'Jost',sans-serif;font-size:11px;font-weight:500;margin:4px;letter-spacing:.5px;transition:all .3s cubic-bezier(.22,1,.36,1);}
        .pill:hover{background:${G.purple};color:white;transform:translateY(-3px);box-shadow:0 8px 24px rgba(59,31,140,.28);}
        .why-card{padding:36px 30px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:all .4s cubic-bezier(.22,1,.36,1);cursor:default;position:relative;overflow:hidden;}
        .why-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,${G.gold},${G.purple3});transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.22,1,.36,1);}
        .why-card:hover{background:rgba(255,255,255,.12);border-color:rgba(200,151,58,.3);transform:translateY(-8px);box-shadow:0 24px 60px rgba(0,0,0,.2);}
        .why-card:hover::before{transform:scaleX(1);}
        .promise-row{display:flex;gap:20px;padding:26px 28px;border-radius:16px;background:white;border:1.5px solid rgba(59,31,140,.07);box-shadow:0 4px 20px rgba(59,31,140,.04);transition:all .4s cubic-bezier(.22,1,.36,1);cursor:default;align-items:flex-start;}
        .promise-row:hover{border-color:${G.purple};transform:translateX(10px);box-shadow:0 16px 48px rgba(59,31,140,.12);}
        .step-card{padding:44px 28px;border-radius:20px;text-align:center;background:white;border:1.5px solid rgba(59,31,140,.07);box-shadow:0 4px 24px rgba(59,31,140,.04);transition:all .45s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden;cursor:default;}
        .step-card:hover{transform:translateY(-14px);box-shadow:0 32px 80px rgba(59,31,140,.16);border-color:${G.purple};}
        .step-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${G.purple},${G.gold});transform:scaleX(0);transform-origin:center;transition:transform .4s cubic-bezier(.22,1,.36,1);}
        .step-card:hover::after{transform:scaleX(1);}
        .stag{display:inline-flex;align-items:center;gap:8px;padding:9px 22px;border-radius:6px;background:${G.purpleL};border:1px solid rgba(59,31,140,.18);font-family:'Jost',sans-serif;font-size:10px;font-weight:700;letter-spacing:3.5px;text-transform:uppercase;color:${G.purple};margin-bottom:22px;}
        .mqt{display:flex;width:max-content;animation:marquee 30s linear infinite;}
        .mqt:hover{animation-play-state:paused;}
        .gold-div{height:1px;background:linear-gradient(90deg,transparent,${G.gold},transparent);border:none;margin:0;}
        .ft-svc-link{font-family:'Jost',sans-serif;font-size:13px;color:rgba(255,255,255,.4);text-decoration:none;font-weight:300;display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:10px;position:relative;overflow:hidden;transition:all .4s cubic-bezier(.22,1,.36,1);border:1px solid transparent;}
        .ft-svc-link::before{content:'';position:absolute;inset:0;border-radius:10px;background:linear-gradient(135deg,rgba(200,151,58,.1),rgba(200,151,58,.03));opacity:0;transition:opacity .4s;}
        .ft-svc-link:hover,.ft-svc-link:active{color:white;padding-left:20px;border-color:rgba(200,151,58,.2);background:rgba(255,255,255,.04);}
        .ft-svc-link:hover::before,.ft-svc-link:active::before{opacity:1;}
        .ft-svc-link:hover .ft-svc-dot,.ft-svc-link:active .ft-svc-dot{background:#C8973A;transform:scale(1.6);box-shadow:0 0 8px rgba(200,151,58,.5);}
        .ft-svc-link:hover .ft-svc-arrow,.ft-svc-link:active .ft-svc-arrow{opacity:1;transform:translateX(0);}
        .ft-svc-link:hover .ft-svc-label-text,.ft-svc-link:active .ft-svc-label-text{background:linear-gradient(90deg,#F5D98A,#C8973A);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
        .ft-contact-row{display:flex;align-items:flex-start;gap:14px;padding:14px 16px;border-radius:12px;transition:all .4s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden;cursor:default;border:1px solid transparent;}
        .ft-contact-row::before{content:'';position:absolute;inset:0;border-radius:12px;background:linear-gradient(135deg,rgba(200,151,58,.1),rgba(106,63,204,.06));opacity:0;transition:opacity .4s;}
        .ft-contact-row:hover,.ft-contact-row:active{border-color:rgba(200,151,58,.18);transform:translateX(8px);}
        .ft-contact-row:hover::before,.ft-contact-row:active::before{opacity:1;}
        .ft-contact-row:hover .ft-contact-icon,.ft-contact-row:active .ft-contact-icon{background:linear-gradient(135deg,#C8973A,#F5D98A);border-color:transparent;transform:scale(1.1) rotate(-5deg);}
        .ft-contact-row:hover .ft-clabel,.ft-contact-row:active .ft-clabel{color:#C8973A;}
        .ft-contact-row:hover .ft-cval,.ft-contact-row:active .ft-cval{color:white;}
        .ft-btn-call{display:inline-flex;align-items:center;gap:8px;padding:14px 32px;border-radius:8px;background:white;color:#472683;font-family:'Jost',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;text-decoration:none;transition:all .4s cubic-bezier(.22,1,.36,1);box-shadow:0 8px 30px rgba(0,0,0,.2);}
        .ft-btn-call:hover{transform:translateY(-4px) scale(1.03);box-shadow:0 18px 50px rgba(0,0,0,.3);}
        .ft-btn-wa{display:inline-flex;align-items:center;gap:8px;padding:14px 32px;border-radius:8px;background:linear-gradient(135deg,#C8973A,#F5D98A);color:white;font-family:'Jost',sans-serif;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;text-decoration:none;transition:all .4s cubic-bezier(.22,1,.36,1);box-shadow:0 8px 30px rgba(200,151,58,.3);}
        .ft-btn-wa:hover{transform:translateY(-4px) scale(1.03);box-shadow:0 18px 50px rgba(200,151,58,.5);}
        .ft-ig-btn{display:inline-flex;align-items:center;gap:10px;padding:11px 20px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);text-decoration:none;transition:all .4s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden;}
        .ft-ig-btn:hover,.ft-ig-btn:active{border-color:rgba(200,151,58,.35);transform:translateY(-3px);box-shadow:0 12px 36px rgba(0,0,0,.25);}
        .ft-ig-btn:hover .ft-ig-text,.ft-ig-btn:active .ft-ig-text{color:white;}
        .ft-copy{transition:all .3s;cursor:default;}
        .ft-copy:hover{color:rgba(255,255,255,.35);}
      `}</style>

      {/* CURSOR */}
      <div
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9999,
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(59,31,140,.055) 0%,transparent 65%)",
          left: mouse.x * window.innerWidth - 180,
          top: mouse.y * window.innerHeight - 180,
          transition: "left .2s,top .2s",
        }}
      />

      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          height: 76,
          padding: "0 64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: navSolid ? "rgba(255,255,255,.97)" : "transparent",
          backdropFilter: navSolid ? "blur(28px)" : "none",
          borderBottom: navSolid ? "1px solid rgba(59,31,140,.08)" : "none",
          transition: "all .5s cubic-bezier(.22,1,.36,1)",
          animation: "slideDown .8s ease both",
        }}
      >
        <img src="/logo.png" alt="Zelebrate Moments" style={{ height: 58, width: "auto", objectFit: "contain" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          {[["Services", "#services"], ["Why Us", "#why"], ["Promise", "#promise"], ["Process", "#process"]].map(([label, href]) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
          <a href="#contact" className="btn-p" style={{ padding: "12px 28px", fontSize: 11 }}>Book Now</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}>
        <video
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
          autoPlay
          loop
          muted
          playsInline
          poster="/logo.png"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(6,2,18,.82) 0%, rgba(6,2,18,.45) 40%, rgba(6,2,18,.18) 100%)",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: 72,
            zIndex: 2,
            display: "flex",
            gap: 18,
            flexWrap: "wrap",
            animation: "btnSlideUp .9s .3s cubic-bezier(.22,1,.36,1) both",
          }}
        >
          <a href="#services" className="btn-p" style={{ fontSize: 13, padding: "18px 48px" }}>Explore Services →</a>
          <a href="#contact" className="btn-outline" style={{ fontSize: 13, padding: "17px 48px" }}>
            <span>Get a Free Quote</span>
          </a>
        </div>
      </section>

      {/* MARQUEE */}
      <hr className="gold-div" />
      <div style={{ padding: "18px 0", overflow: "hidden", background: G.purpleL }}>
        <div className="mqt">
          {[...Array(2)].map((_, rep) =>
            ["Stage Decoration", "◆", "Gift Hampers", "◆", "Event Videography", "◆", "Floral Arches", "◆", "Drone Coverage", "◆", "Cinematic Films", "◆", "Custom Hampers", "◆", "LED Walls", "◆"].map((t, i) => (
              <span
                key={`${rep}-${i}`}
                style={{
                  fontFamily: "'Jost',sans-serif",
                  fontSize: 11,
                  fontWeight: t === "◆" ? 700 : 400,
                  letterSpacing: t === "◆" ? 0 : 3,
                  textTransform: "uppercase",
                  color: t === "◆" ? G.gold : G.purple,
                  marginRight: 32,
                  flexShrink: 0,
                  opacity: t === "◆" ? 1 : 0.6,
                }}
              >
                {t}
              </span>
            ))
          )}
        </div>
      </div>
      <hr className="gold-div" />

      {/* SERVICES */}
      <section id="services" style={{ padding: "130px 64px", background: `linear-gradient(180deg,${G.white} 0%,${G.cream} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div
            id="svc-h"
            data-v
            className={`hidden ${v("svc-h") ? "in-floatUp" : ""}`}
            style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 36, marginBottom: 80 }}
          >
            <div>
              <div className="stag">✦ What We Do</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(40px,4.8vw,68px)", lineHeight: 1.06, fontWeight: 700 }}>
                Three Services,
                <br />
                <em style={{ ...gt, fontStyle: "italic" }}>Infinite Magic</em>
              </h2>
            </div>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, color: G.muted, maxWidth: 370, lineHeight: 1.85, fontWeight: 300 }}>
              Each service delivered with obsessive attention to detail. Click to explore what we can create for your event.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 28, alignItems: "start" }}>
            <div id="svc-tabs" data-v className={`hidden ${v("svc-tabs") ? "in-revealL" : ""}`} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {SERVICES.map((s, i) => (
                <div key={i} className={`stab ${activeSvc === i ? "on" : ""}`} onClick={() => setActiveSvc(i)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 26, transition: "transform .3s", transform: activeSvc === i ? "scale(1.25)" : "scale(1)", display: "block" }}>{s.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: activeSvc === i ? 700 : 600, color: activeSvc === i ? G.purple : G.muted, lineHeight: 1.2, transition: "color .3s" }}>{s.title}</div>
                      <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: G.muted, marginTop: 3, fontWeight: 300 }}>{s.sub}</div>
                    </div>
                    {activeSvc === i && <div style={{ width: 8, height: 8, borderRadius: "50%", background: `linear-gradient(${G.purple},${G.gold})`, flexShrink: 0 }} />}
                  </div>
                </div>
              ))}
            </div>

            <div
              id="svc-panel"
              data-v
              className={`hidden ${v("svc-panel") ? "in-revealR" : ""}`}
              style={{ padding: "60px 64px", background: `linear-gradient(145deg,${G.white} 0%,${G.purpleL} 100%)`, border: `1.5px solid rgba(59,31,140,.1)`, borderRadius: 20, position: "relative", overflow: "hidden", minHeight: 420, boxShadow: "0 24px 90px rgba(59,31,140,.09),0 4px 16px rgba(0,0,0,.03)" }}
            >
              <div key={activeSvc} style={{ animation: "floatUp .4s ease both", position: "relative", zIndex: 2 }}>
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: G.purple, marginBottom: 12, fontWeight: 700 }}>
                  Service {SERVICES[activeSvc].id}
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 56, lineHeight: 1.06, marginBottom: 10, fontWeight: 700, color: G.ink }}>
                  {SERVICES[activeSvc].title.split(" ")[0]}{" "}
                  <em style={{ ...gt, fontStyle: "italic" }}>{SERVICES[activeSvc].title.split(" ").slice(1).join(" ")}</em>
                </h3>
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: G.purple, marginBottom: 30, letterSpacing: 0.5 }}>
                  — {SERVICES[activeSvc].sub}
                </div>
                <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, lineHeight: 1.95, color: G.muted, fontWeight: 300, maxWidth: 530, marginBottom: 36 }}>
                  {SERVICES[activeSvc].body}
                </p>
                <div style={{ marginBottom: 42 }}>
                  {SERVICES[activeSvc].pills.map((p) => (
                    <span key={p} className="pill">{p}</span>
                  ))}
                </div>
                <a href="#contact" className="btn-p">Enquire About This →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" style={{ padding: "130px 64px", background: `linear-gradient(145deg,${G.purple} 0%,${G.purple2} 55%,${G.ink} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div id="why-h" data-v className={`hidden ${v("why-h") ? "in-floatUp" : ""}`} style={{ textAlign: "center", marginBottom: 80 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 28px", borderRadius: 40, background: `linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.06))`, border: "1px solid rgba(255,255,255,.2)", backdropFilter: "blur(10px)", boxShadow: `0 8px 28px rgba(0,0,0,.2)`, fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: "white", marginBottom: 22 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold, display: "inline-block", boxShadow: `0 0 8px ${G.gold}` }} />
              Why Choose Us
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold, display: "inline-block", boxShadow: `0 0 8px ${G.gold}` }} />
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(38px,4.8vw,66px)", lineHeight: 1.08, fontWeight: 700, color: "white" }}>
              Built With <em style={{ ...gt, fontStyle: "italic" }}>Passion &amp; Purpose</em>
            </h2>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, color: "rgba(255,255,255,.45)", maxWidth: 460, margin: "18px auto 0", lineHeight: 1.85, fontWeight: 300 }}>
              We started Zelebrate because we believe every celebration deserves to be extraordinary — no matter the size.
            </p>
          </div>
          <div id="why-grid" data-v className={`hidden ${v("why-grid") ? "in-floatUp" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {WHY.map((c, i) => (
              <div key={i} className="why-card">
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 22 }}>{c.icon}</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: "white", marginBottom: 12, lineHeight: 1.3 }}>{c.title}</div>
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: "rgba(255,255,255,.48)", lineHeight: 1.85, fontWeight: 300 }}>{c.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section id="promise" style={{ padding: "130px 64px", background: `linear-gradient(180deg,${G.cream} 0%,${G.white} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div id="prom-h" data-v className={`hidden ${v("prom-h") ? "in-floatUp" : ""}`} style={{ textAlign: "center", marginBottom: 80 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 28px", borderRadius: 40, background: `linear-gradient(135deg,${G.purple},${G.purple2})`, boxShadow: `0 8px 28px rgba(59,31,140,.25)`, fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: "white", marginBottom: 22 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold, display: "inline-block", boxShadow: `0 0 8px ${G.gold}` }} />
              Our Promise
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold, display: "inline-block", boxShadow: `0 0 8px ${G.gold}` }} />
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(38px,4.8vw,66px)", lineHeight: 1.08, fontWeight: 700 }}>
              What We <em style={{ ...gt, fontStyle: "italic" }}>Promise You</em>
            </h2>
          </div>
          <div id="prom-body" data-v className={`hidden ${v("prom-body") ? "in-floatUp" : ""}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div style={{ padding: "52px", borderRadius: 20, background: `linear-gradient(145deg,${G.white},${G.blush})`, border: `1.5px solid rgba(59,31,140,.1)`, boxShadow: "0 24px 80px rgba(59,31,140,.09)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -10, left: 24, fontFamily: "Georgia,serif", fontSize: 160, lineHeight: 1, color: "rgba(59,31,140,.06)", fontWeight: 700, userSelect: "none" }}>"</div>
              <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: G.purple, marginBottom: 28, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600, position: "relative" }}>Our Founding Commitment</div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 27, lineHeight: 1.6, fontWeight: 600, color: G.ink, marginBottom: 36, position: "relative" }}>
                "We will pour our hearts into every single celebration, treating your event as if it were our own — with love, creativity, and zero compromise."
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 28, borderTop: "1px solid rgba(59,31,140,.1)" }}>
                <img src="/logo.png" alt="Z" style={{ height: 40, width: "auto", objectFit: "contain" }} />
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 17, fontWeight: 700, color: G.ink }}>Zelebrate Moments</div>
                  <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: G.gold, letterSpacing: 1, marginTop: 2 }}>Founders · Udupi, Karnataka</div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {PROMISE.map((p, i) => (
                <div key={i} className="promise-row">
                  <div style={{ width: 54, height: 54, borderRadius: 14, background: `linear-gradient(135deg,${G.purpleL},${G.blush})`, border: "1px solid rgba(59,31,140,.15)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                    <img src={p.img} alt={p.title} style={{ width: 32, height: 32, objectFit: "contain" }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: G.ink, marginBottom: 6 }}>{p.title}</div>
                    <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: G.muted, lineHeight: 1.75, fontWeight: 300 }}>{p.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" style={{ padding: "130px 64px", background: `linear-gradient(180deg,${G.white} 0%,${G.cream} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div id="proc-h" data-v className={`hidden ${v("proc-h") ? "in-floatUp" : ""}`} style={{ textAlign: "center", marginBottom: 90 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 28px", borderRadius: 40, background: `linear-gradient(135deg,${G.gold},${G.gold2})`, boxShadow: `0 8px 28px rgba(200,151,58,.3)`, fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: "white", marginBottom: 22 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,.7)", display: "inline-block" }} />
              How It Works
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,.7)", display: "inline-block" }} />
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(38px,4.8vw,66px)", lineHeight: 1.08, fontWeight: 700 }}>
              Your Event, <em style={{ ...gt, fontStyle: "italic" }}>Our Process</em>
            </h2>
          </div>
          <div id="proc-steps" data-v className={`hidden ${v("proc-steps") ? "in-floatUp" : ""}`} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22, position: "relative" }}>
            <div style={{ position: "absolute", top: 64, left: "13%", right: "13%", height: 1.5, background: `linear-gradient(90deg,transparent,${G.purple},${G.gold},${G.purple},transparent)`, opacity: 0.2 }} />
            {PROCESS.map((step, i) => (
              <div key={i} className="step-card">
                <div style={{ width: 100, height: 100, borderRadius: "50%", margin: "0 auto 28px", background: `linear-gradient(145deg,${G.purpleL},${G.blush})`, border: "1.5px solid rgba(59,31,140,.18)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", boxShadow: "0 14px 44px rgba(59,31,140,.1)" }}>
                  <img src={step.img} alt={step.title} style={{ width: 52, height: 52, objectFit: "contain" }} />
                </div>
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, letterSpacing: 3.5, color: G.purple, marginBottom: 12, fontWeight: 700 }}>{step.n}</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, marginBottom: 14, lineHeight: 1.3, fontWeight: 700, color: G.ink }}>{step.title}</div>
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: G.muted, lineHeight: 1.8, fontWeight: 300 }}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{ padding: "150px 64px", textAlign: "center", position: "relative", overflow: "hidden", background: `linear-gradient(145deg,${G.white} 0%,${G.cream} 50%,${G.purpleL} 100%)` }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: "'Jost',sans-serif", fontSize: "clamp(280px,40vw,520px)", fontWeight: 900, lineHeight: 1, color: "rgba(59,31,140,.04)", userSelect: "none", pointerEvents: "none", letterSpacing: -20 }}>Z</div>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 640, height: 640, borderRadius: "50%", border: "1px dashed rgba(59,31,140,.08)", animation: "orbit 70s linear infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 480, height: 480, borderRadius: "50%", border: "1px solid rgba(200,151,58,.1)", animation: "orbitR 50s linear infinite", pointerEvents: "none" }} />
        <div id="cta-body" data-v className={`hidden ${v("cta-body") ? "in-floatUp" : ""}`} style={{ position: "relative", zIndex: 2, maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 28px", borderRadius: 40, background: `linear-gradient(135deg,${G.purple3},${G.purple})`, boxShadow: `0 8px 28px rgba(59,31,140,.3)`, fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: "white", margin: "0 auto 28px" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold3, display: "inline-block", boxShadow: `0 0 8px ${G.gold3}` }} />
            Let's Begin
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: G.gold3, display: "inline-block", boxShadow: `0 0 8px ${G.gold3}` }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(46px,5.8vw,80px)", lineHeight: 1.08, marginBottom: 26, fontWeight: 700, color: G.ink }}>
            Your Dream Event
            <br />
            <em style={{ ...gt, fontStyle: "italic" }}>Starts Here</em>
          </h2>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 16, color: G.muted, lineHeight: 1.9, fontWeight: 300, maxWidth: 520, margin: "0 auto 60px" }}>
            Every unforgettable celebration began with a single conversation. Let's have ours — no pressure, no strings.
          </p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
            <a href="tel:+916366417621" className="btn-p" style={{ padding: "19px 56px", fontSize: 14 }}>Call Us Now</a>
            <a href="https://wa.me/916366417621" target="_blank" rel="noreferrer" className="btn-g" style={{ padding: "19px 56px", fontSize: 14 }}>WhatsApp Us</a>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            {[
              {
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                ),
                t: "info@zelebratemoments.in",
                href: "mailto:info@zelebratemoments.in",
              },
              {
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                t: "Udupi, Karnataka",
                href: "https://maps.google.com/?q=Udupi,Karnataka,India",
              },
              {
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                ),
                t: "@zelebratemoments",
                href: "https://www.instagram.com/zelebratemoments",
              },
            ].map((c) => (
              <a
                key={c.t}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Jost',sans-serif", fontSize: 12, color: G.muted, padding: "11px 24px", border: "1px solid rgba(59,31,140,.13)", borderRadius: 6, background: G.white, letterSpacing: 0.3, transition: "all .3s", cursor: "pointer", boxShadow: "0 2px 12px rgba(59,31,140,.04)", textDecoration: "none" }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = G.purple; e.currentTarget.style.color = G.purple; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = "rgba(59,31,140,.13)"; e.currentTarget.style.color = G.muted; e.currentTarget.style.transform = ""; }}
              >
                <span style={{ display: "flex", alignItems: "center" }}>{c.icon}</span>
                <span>{c.t}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#2A1560", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "30%", right: "-8%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(200,151,58,.07) 0%,transparent 65%)", animation: "ftFloatOrb 8s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-6%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(106,63,204,.15) 0%,transparent 65%)", animation: "ftFloatOrb 11s ease-in-out infinite reverse", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "18%", left: "85%", width: 280, height: 280, borderRadius: "50%", border: "1px dashed rgba(200,151,58,.12)", transform: "translate(-50%,-50%)", animation: "ftSpinRing 40s linear infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "18%", left: "85%", width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(200,151,58,.08)", transform: "translate(-50%,-50%)", animation: "ftSpinRingR 28s linear infinite", pointerEvents: "none" }} />

        <div style={{ height: 3, background: "linear-gradient(90deg,transparent,#C8973A 30%,#F5D98A 50%,#C8973A 70%,transparent)", position: "relative", zIndex: 2 }} />

        {/* FOOTER CTA */}
        <div style={{ maxWidth: 1300, margin: "0 auto", padding: "52px 64px 0", position: "relative", zIndex: 2 }}>
          <div
            id="ft-cta"
            data-v
            className={`hidden ${v("ft-cta") ? "ft-rise-up" : ""}`}
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32, padding: "40px 52px", borderRadius: 22, background: "linear-gradient(135deg,rgba(200,151,58,.13) 0%,rgba(200,151,58,.04) 100%)", border: "1px solid rgba(200,151,58,.22)", position: "relative", overflow: "hidden" }}
          >
            <div style={{ position: "absolute", top: 0, left: "-100%", width: "60%", height: "100%", background: "linear-gradient(90deg,transparent,rgba(200,151,58,.09),transparent)", animation: "sweepIn 5s ease-in-out infinite", pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 700, color: "white", lineHeight: 1.2 }}>Ready to Make It Unforgettable?</div>
              <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: "rgba(255,255,255,.5)", marginTop: 6, fontWeight: 300 }}>Free consultation — no obligations, just a conversation.</div>
            </div>
            <div style={{ display: "flex", gap: 14, position: "relative", zIndex: 1, flexWrap: "wrap" }}>
              <a href="tel:+916366417621" className="ft-btn-call">Call Now</a>
              <a href="https://wa.me/916366417621" className="ft-btn-wa">WhatsApp</a>
            </div>
          </div>
        </div>

        {/* FOOTER MAIN */}
        <div style={{ maxWidth: 1300, margin: "0 auto", padding: "60px 64px 44px", position: "relative", zIndex: 2 }}>
          <div
            id="ft-line"
            data-v
            className={`hidden ${v("ft-line") ? "ft-line-grow" : ""}`}
            style={{ height: "1px", background: "linear-gradient(90deg,rgba(200,151,58,.6),rgba(200,151,58,.15),transparent)", marginBottom: 52 }}
          />

          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 52, marginBottom: 60, paddingBottom: 56, borderBottom: "1px solid rgba(255,255,255,.07)" }}>

            {/* BRAND COLUMN */}
            <div id="ft-brand" data-v className={`hidden ${v("ft-brand") ? "ft-rise-left" : ""}`}>
              <div style={{ marginBottom: 28 }}>
                <img
                  src="/logo.png"
                  alt="Zelebrate Moments"
                  style={{ height: 90, width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.95, display: "block", transition: "all .5s cubic-bezier(.22,1,.36,1)" }}
                  onMouseOver={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1.04)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.opacity = "0.95"; e.currentTarget.style.transform = "scale(1)"; }}
                />
              </div>
              <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: "rgba(255,255,255,.35)", lineHeight: 2, fontWeight: 300, maxWidth: 290, marginBottom: 32 }}>
                We turn ordinary moments into extraordinary memories. Stage décor, gift hampers &amp; cinematic videography — all under one roof in Udupi.
              </p>
              <a
                href="https://www.instagram.com/zelebratemoments"
                target="_blank"
                rel="noreferrer"
                className="ft-ig-btn"
              >
                <span style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center" }}>
                  <InstagramIcon size={18} color="#C8973A" />
                </span>
                <span
                  className="ft-ig-text"
                  style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, color: "rgba(255,255,255,.6)", fontWeight: 400, position: "relative", zIndex: 1, transition: "color .4s" }}
                >
                  @zelebratemoments
                </span>
              </a>
            </div>

            {/* SERVICES COLUMN */}
            <div id="ft-svc" data-v className={`hidden ${v("ft-svc") ? "ft-rise-up" : ""}`}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 20, height: 2, background: "#C8973A", borderRadius: 2 }} />
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: "#C8973A" }}>Services</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {serviceLinks.map((l, i) => (
                  <a
                    key={l}
                    href="#services"
                    className="ft-svc-link"
                    style={{ animationDelay: `${0.35 + i * 0.06}s` }}
                  >
                    <span
                      className="ft-svc-dot"
                      style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,.2)", flexShrink: 0, transition: "all .35s cubic-bezier(.22,1,.36,1)", display: "inline-block" }}
                    />
                    <span className="ft-svc-label-text" style={{ flex: 1, transition: "all .35s" }}>{l}</span>
                    <span
                      className="ft-svc-arrow"
                      style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: "#C8973A", opacity: 0, transform: "translateX(-8px)", transition: "all .35s cubic-bezier(.22,1,.36,1)" }}
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* CONTACT COLUMN */}
            <div id="ft-contact" data-v className={`hidden ${v("ft-contact") ? "ft-rise-right" : ""}`}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 20, height: 2, background: "#C8973A", borderRadius: 2 }} />
                <div style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: "#C8973A" }}>Contact</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {contactItems.map((item) => {
                  const icons: Record<string, string> = { Location: "📍", Email: "✉️", Phone: "📞", Instagram: "ig" };
                  const isIG = item.label === "Instagram";
                  return (
                    <div
                      key={item.label}
                      className="ft-contact-row"
                      style={{ cursor: item.link ? "pointer" : "default" }}
                      onClick={() => { if (item.link) window.open(item.link, "_blank"); }}
                    >
                      <div
                        className="ft-contact-icon"
                        style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .4s cubic-bezier(.22,1,.36,1)" }}
                      >
                        {isIG
                          ? <InstagramIcon size={15} color="rgba(255,255,255,.6)" />
                          : <span style={{ fontSize: 14 }}>{icons[item.label]}</span>
                        }
                      </div>
                      <div style={{ position: "relative", zIndex: 1 }}>
                        <div className="ft-clabel" style={{ fontFamily: "'Jost',sans-serif", fontSize: 9, color: "rgba(255,255,255,.22)", letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 3, fontWeight: 600, transition: "color .4s" }}>{item.label}</div>
                        <div className="ft-cval" style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: "rgba(255,255,255,.55)", fontWeight: 400, transition: "all .4s" }}>{item.val}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div
            id="ft-bottom"
            data-v
            className={`hidden ${v("ft-bottom") ? "ft-rise-up" : ""}`}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}
          >
            <div className="ft-copy" style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: "rgba(255,255,255,.16)", letterSpacing: 0.5 }}>
              © 2025 Zelebrate Moments · Udupi, Karnataka · All rights reserved
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C8973A", display: "inline-block", animation: "ping 2.2s ease-in-out infinite" }} />
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: "rgba(255,255,255,.2)", fontStyle: "italic" }}>Crafted with love · Udupi</span>
            </div>
          </div>
        </div>

        <div style={{ height: 3, background: "linear-gradient(90deg,transparent,#C8973A 30%,#F5D98A 50%,#C8973A 70%,transparent)", position: "relative", zIndex: 2 }} />
      </footer>
    </div>
  );
}
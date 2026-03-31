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
  { id: "01", title: "Stage Decoration", sub: "Grand Setups & Backdrops", body: "We sculpt spaces into breathtaking stages. Towering floral arches, dramatic LED walls, bespoke thematic installations — each setup is a one-of-a-kind masterpiece built around your story.", pills: ["Floral Arches", "LED Walls", "Balloon Sculpting", "Themed Backdrops", "Aisle Design"] },
  { id: "02", title: "Gift Hampers", sub: "Curated Luxury Gifting", body: "Every hamper is a love letter. We handpick premium items, pair them with intention, and wrap them in packaging so beautiful guests won't want to open them.", pills: ["Wedding Favours", "Corporate Gifting", "Custom Curation", "Festival Specials", "Luxury Packaging"] },
  { id: "03", title: "Event Videography", sub: "Cinematic Memory Keeping", body: "We don't film events — we craft cinema. 4K drone aerials, slo-mo moments, colour-graded films that feel like they belong on a screen. Your story, told beautifully.", pills: ["4K Cinematic", "Drone Aerials", "Same-Day Reels", "Highlight Films", "Candid Coverage"] },
];

const WHY = [
  { title: "Detail-Obsessed", body: "Every ribbon, frame, and hamper item treated as the most important thing in the room." },
  { title: "Fresh Creative Vision", body: "No two events look alike. We bring bold ideas to every brief." },
  { title: "Your Partner, Not a Vendor", body: "We walk with you from first call to last dance. Responsive, transparent, invested." },
  { title: "Quality Without Compromise", body: "Premium materials, trusted suppliers, zero shortcuts. Always." },
  { title: "On Time, Every Time", body: "Deadlines are sacred. Setup done before guests arrive. Always." },
  { title: "We Genuinely Care", body: "This isn't just business. We get emotional at weddings. Your joy is our joy." },
];

const PROMISE = [
  { img: "/promise-01.png", title: "No Hidden Costs", body: "What we quote is what you pay. Full transparency from day one." },
  { img: "/promise-02.png", title: "Always Reachable", body: "Direct line to your coordinator. No bots, no delays." },
  { img: "/promise-03.png", title: "Unlimited Revisions", body: "Until you're 100% happy we keep refining." },
  { img: "/promise-04.png", title: "First Event, Full Effort", body: "Being new means we have everything to prove." },
];

const PROCESS = [
  { n: "01", img: "/process-01.png", title: "Share Your Vision", desc: "Tell us your event, date, theme, and budget. We absorb every detail with care." },
  { n: "02", img: "/process-02.png", title: "We Craft the Plan", desc: "Full proposal with mood boards, timeline, and transparent pricing." },
  { n: "03", img: "/process-03.png", title: "We Handle Setup", desc: "Our crew arrives early. You arrive to a finished masterpiece." },
  { n: "04", img: "/process-04.png", title: "You Celebrate", desc: "Be fully present. We manage every detail behind the scenes." },
];

const serviceLinks = ["Stage Decoration", "Gift Hampers", "Event Videography", "Floral Arches", "LED Wall Setup", "Balloon Sculpting"];

const contactItems = [
  { label: "Location", val: "Udupi, Karnataka, India", link: "" },
  { label: "Email", val: "info@zelebratemoments.in", link: "" },
  { label: "Phone", val: "+91 63664 17621", link: "" },
  { label: "Instagram", val: "@zelebratemoments", link: "https://www.instagram.com/zelebratemoments" },
];

function IconPhone({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconWhatsApp({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconMail({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconMapPin({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconInstagram({ size = 18, color = "rgba(255,255,255,.6)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function IconArrowRight({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function Zelebrate() {
  const [activeSvc, setActiveSvc] = useState(0);
  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(new Set<string>());

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload"; link.as = "video"; link.href = "/hero-video.mp4"; link.type = "video/mp4";
    document.head.appendChild(link);
    try { fetch("/hero-video.mp4", { mode: "no-cors" }); } catch {}
    return () => { document.head.removeChild(link); };
  }, []);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting && e.target.id) setVisible((p) => new Set([...p, e.target.id])); }), { threshold: .06 });
    document.querySelectorAll("[data-v]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Bouquet cursor
  useEffect(() => {
    const cur = document.getElementById("zm-cursor");
    if (!cur || window.matchMedia("(pointer: coarse)").matches) return;
    cur.style.display = "block";
    const move = (e: MouseEvent) => {
      cur.style.left = e.clientX + "px";
      cur.style.top = e.clientY + "px";
    };
    const down = () => cur.classList.add("zm-clicking");
    const up = () => cur.classList.remove("zm-clicking");
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  const v = (id: string) => visible.has(id);

  const gt: React.CSSProperties = {
    background: `linear-gradient(110deg,${G.gold} 0%,${G.gold2} 45%,${G.gold3} 70%,${G.gold} 100%)`,
    backgroundSize: "260% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 4s linear infinite",
  };

  const contactIconMap: Record<string, { comp: React.FC<{size?:number;color?:string}>, color: string }> = {
    Location: { comp: IconMapPin, color: "rgba(255,255,255,.5)" },
    Email: { comp: IconMail, color: "rgba(255,255,255,.5)" },
    Phone: { comp: IconPhone, color: "rgba(255,255,255,.5)" },
    Instagram: { comp: IconInstagram, color: "rgba(255,255,255,.5)" },
  };

  return (
    <div style={{ background: G.white, color: G.ink, fontFamily: "'Cormorant Garamond',Georgia,serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,600&family=Jost:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;-webkit-tap-highlight-color:transparent;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:linear-gradient(${G.purple},${G.gold});}

        @media(pointer:fine){
          *{cursor:none !important;}
          #zm-cursor{position:fixed;pointer-events:none;z-index:99999;width:44px;height:44px;transform:translate(-50%,-50%);transition:transform .12s ease;user-select:none;display:none;}
          #zm-cursor.zm-clicking{transform:translate(-50%,-50%) scale(.75) rotate(-20deg);}
        }
        @media(pointer:coarse){#zm-cursor{display:none !important;}}

        @keyframes shimmer{to{background-position:260% center;}}
        @keyframes floatUp{from{opacity:0;transform:translateY(40px);}to{opacity:1;transform:translateY(0);}}
        @keyframes revealL{from{opacity:0;transform:translateX(-36px);}to{opacity:1;transform:translateX(0);}}
        @keyframes revealR{from{opacity:0;transform:translateX(36px);}to{opacity:1;transform:translateX(0);}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-16px);}to{opacity:1;transform:translateY(0);}}
        @keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}
        @keyframes sweepIn{from{transform:translateX(-100%);}to{transform:translateX(300%);}}
        @keyframes btnSlideUp{from{opacity:0;transform:translateY(36px);}to{opacity:1;transform:translateY(0);}}
        @keyframes ftRiseLeft{from{opacity:0;transform:translateX(-50px);}to{opacity:1;transform:translateX(0);}}
        @keyframes ftRiseRight{from{opacity:0;transform:translateX(50px);}to{opacity:1;transform:translateX(0);}}
        @keyframes ftRiseUp{from{opacity:0;transform:translateY(40px);}to{opacity:1;transform:translateY(0);}}
        @keyframes ftLineGrow{from{transform:scaleX(0);}to{transform:scaleX(1);}}
        @keyframes ftFloatOrb{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-16px) scale(1.03);}}
        @keyframes ftSpinRing{to{transform:translate(-50%,-50%) rotate(360deg);}}
        @keyframes ping{0%,100%{transform:scale(1);opacity:1;}60%{transform:scale(1.8);opacity:0;}}
        @keyframes menuFadeIn{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}
        @keyframes menuSlide{from{transform:translateX(100%);}to{transform:translateX(0);}}
        @keyframes overlayIn{from{opacity:0;}to{opacity:1;}}

        .ft-rise-left{animation:ftRiseLeft .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-rise-right{animation:ftRiseRight .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-rise-up{animation:ftRiseUp .9s cubic-bezier(.22,1,.36,1) both;}
        .ft-line-grow{animation:ftLineGrow 1.2s cubic-bezier(.22,1,.36,1) both;transform-origin:left;}
        .in-floatUp{animation:floatUp .85s cubic-bezier(.22,1,.36,1) both;}
        .in-revealL{animation:revealL .85s cubic-bezier(.22,1,.36,1) both;}
        .in-revealR{animation:revealR .85s cubic-bezier(.22,1,.36,1) both;}
        .anim-hidden{opacity:0;}

        .btn-p{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 36px;border-radius:8px;cursor:pointer;font-family:'Jost',sans-serif;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;text-decoration:none;background:linear-gradient(135deg,${G.purple},${G.purple2},${G.purple3});color:white;border:none;position:relative;overflow:hidden;box-shadow:0 8px 32px rgba(59,31,140,.35);transition:transform .35s,box-shadow .35s;-webkit-user-select:none;user-select:none;}
        .btn-p:hover{transform:translateY(-4px);box-shadow:0 18px 48px rgba(59,31,140,.45);}
        .btn-p:active{transform:scale(.97);}

        .btn-g{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 36px;border-radius:8px;cursor:pointer;font-family:'Jost',sans-serif;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;text-decoration:none;background:linear-gradient(135deg,${G.gold},${G.gold2},${G.gold3});color:white;border:none;position:relative;overflow:hidden;box-shadow:0 8px 32px rgba(200,151,58,.3);transition:transform .35s,box-shadow .35s;-webkit-user-select:none;user-select:none;}
        .btn-g:hover{transform:translateY(-4px);box-shadow:0 18px 48px rgba(200,151,58,.45);}
        .btn-g:active{transform:scale(.97);}

        .btn-outline{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 36px;border-radius:8px;cursor:pointer;font-family:'Jost',sans-serif;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;text-decoration:none;background:transparent;color:white;border:1.5px solid rgba(255,255,255,.6);position:relative;overflow:hidden;transition:all .35s;-webkit-user-select:none;user-select:none;}
        .btn-outline span{position:relative;z-index:1;}
        .btn-outline::before{content:'';position:absolute;inset:0;background:rgba(255,255,255,.12);transform:scaleX(0);transform-origin:left;transition:transform .4s;}
        .btn-outline:hover{color:white;transform:translateY(-3px);}
        .btn-outline:hover::before{transform:scaleX(1);}
        .btn-outline:active{transform:scale(.97);}

        .nav-link{font-family:'Jost',sans-serif;font-size:11px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:${G.muted};text-decoration:none;position:relative;padding:6px 0;transition:color .25s;}
        .nav-link::after{content:'';position:absolute;bottom:0;left:0;height:1.5px;width:0;background:linear-gradient(90deg,${G.purple},${G.gold});transition:width .3s;border-radius:2px;}
        .nav-link:hover{color:${G.purple};}
        .nav-link:hover::after{width:100%;}

        .stab{padding:16px 18px;border-radius:12px;cursor:pointer;border:1.5px solid transparent;background:white;transition:all .35s;position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;}
        .stab:hover{border-color:rgba(59,31,140,.15);box-shadow:0 6px 20px rgba(59,31,140,.06);}
        .stab.on{background:linear-gradient(135deg,${G.purpleL},${G.blush});border-color:${G.purple};box-shadow:0 12px 36px rgba(59,31,140,.12);}
        .stab.on::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,${G.purple},${G.gold});border-radius:0 3px 3px 0;}

        .pill{display:inline-block;padding:6px 14px;border-radius:5px;background:${G.purpleL};border:1px solid rgba(59,31,140,.15);color:${G.purple};font-family:'Jost',sans-serif;font-size:10px;font-weight:500;margin:3px;letter-spacing:.3px;transition:all .3s;}
        .pill:hover{background:${G.purple};color:white;transform:translateY(-2px);box-shadow:0 6px 18px rgba(59,31,140,.25);}

        .why-card{padding:28px 22px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:all .4s;cursor:default;position:relative;overflow:hidden;}
        .why-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,${G.gold},${G.purple3});transform:scaleX(0);transform-origin:left;transition:transform .4s;}
        .why-card:hover{background:rgba(255,255,255,.12);border-color:rgba(200,151,58,.25);transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,.18);}
        .why-card:hover::before{transform:scaleX(1);}
        .why-num{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font-family:'Jost',sans-serif;font-size:13px;font-weight:700;color:rgba(255,255,255,.4);margin-bottom:18px;flex-shrink:0;}

        .promise-row{display:flex;gap:16px;padding:20px 22px;border-radius:14px;background:white;border:1.5px solid rgba(59,31,140,.06);box-shadow:0 3px 16px rgba(59,31,140,.03);transition:all .4s;cursor:default;align-items:flex-start;}
        .promise-row:hover{border-color:${G.purple};box-shadow:0 14px 40px rgba(59,31,140,.1);}

        .step-card{padding:32px 22px;border-radius:18px;text-align:center;background:white;border:1.5px solid rgba(59,31,140,.06);box-shadow:0 3px 18px rgba(59,31,140,.03);transition:all .45s;position:relative;overflow:hidden;cursor:default;}
        .step-card:hover{transform:translateY(-10px);box-shadow:0 26px 64px rgba(59,31,140,.14);border-color:${G.purple};}
        .step-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${G.purple},${G.gold});transform:scaleX(0);transform-origin:center;transition:transform .4s;}
        .step-card:hover::after{transform:scaleX(1);}

        .stag{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border-radius:6px;background:${G.purpleL};border:1px solid rgba(59,31,140,.15);font-family:'Jost',sans-serif;font-size:9px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${G.purple};margin-bottom:18px;}
        .mqt{display:flex;width:max-content;animation:marquee 28s linear infinite;}
        .gold-div{height:1px;background:linear-gradient(90deg,transparent,${G.gold},transparent);border:none;margin:0;}

        .ft-svc-link{font-family:'Jost',sans-serif;font-size:13px;color:rgba(255,255,255,.4);text-decoration:none;font-weight:400;display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;position:relative;overflow:hidden;transition:all .4s;border:1px solid transparent;}
        .ft-svc-link::before{content:'';position:absolute;inset:0;border-radius:12px;background:linear-gradient(135deg,rgba(200,151,58,.1),rgba(200,151,58,.03));opacity:0;transition:opacity .4s;}
        .ft-svc-link:hover,.ft-svc-link:active{color:white;padding-left:20px;border-color:rgba(200,151,58,.2);background:rgba(255,255,255,.04);}
        .ft-svc-link:hover::before,.ft-svc-link:active::before{opacity:1;}
        .ft-svc-link:hover .ft-svc-dot,.ft-svc-link:active .ft-svc-dot{background:#C8973A;transform:scale(1.5);box-shadow:0 0 6px rgba(200,151,58,.5);}
        .ft-svc-link:hover .ft-svc-arrow,.ft-svc-link:active .ft-svc-arrow{opacity:1;transform:translateX(0);}
        .ft-svc-link:hover .ft-svc-label-text,.ft-svc-link:active .ft-svc-label-text{color:#F5D98A;}

        .ft-contact-row{display:flex;align-items:center;gap:16px;padding:16px 18px;border-radius:14px;transition:all .4s;position:relative;overflow:hidden;cursor:default;border:1px solid transparent;}
        .ft-contact-row::before{content:'';position:absolute;inset:0;border-radius:14px;background:linear-gradient(135deg,rgba(200,151,58,.1),rgba(106,63,204,.06));opacity:0;transition:opacity .4s;}
        .ft-contact-row:hover,.ft-contact-row:active{border-color:rgba(200,151,58,.15);transform:translateX(6px);}
        .ft-contact-row:hover::before,.ft-contact-row:active::before{opacity:1;}
        .ft-contact-row:hover .ft-contact-icon,.ft-contact-row:active .ft-contact-icon{background:linear-gradient(135deg,#C8973A,#F5D98A);border-color:transparent;transform:scale(1.1) rotate(-4deg);}
        .ft-contact-row:hover .ft-contact-icon svg,.ft-contact-row:active .ft-contact-icon svg{stroke:white !important;}
        .ft-contact-row:hover .ft-clabel,.ft-contact-row:active .ft-clabel{color:#C8973A;}
        .ft-contact-row:hover .ft-cval,.ft-contact-row:active .ft-cval{color:white;}

        .ft-contact-icon{width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .4s;}

        .ft-btn-call{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 32px;border-radius:10px;background:white;color:#472683;font-family:'Jost',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;transition:all .4s;box-shadow:0 6px 24px rgba(0,0,0,.18);}
        .ft-btn-call:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 14px 40px rgba(0,0,0,.28);}
        .ft-btn-call:active{transform:scale(.97);}

        .ft-btn-wa{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 32px;border-radius:10px;background:linear-gradient(135deg,#C8973A,#F5D98A);color:white;font-family:'Jost',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;transition:all .4s;box-shadow:0 6px 24px rgba(200,151,58,.25);}
        .ft-btn-wa:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 14px 40px rgba(200,151,58,.45);}
        .ft-btn-wa:active{transform:scale(.97);}

        .ft-ig-btn{display:inline-flex;align-items:center;gap:12px;padding:12px 22px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);text-decoration:none;transition:all .4s;position:relative;overflow:hidden;}
        .ft-ig-btn:hover,.ft-ig-btn:active{border-color:rgba(200,151,58,.3);transform:translateY(-2px);box-shadow:0 10px 30px rgba(0,0,0,.22);}
        .ft-ig-btn:hover .ft-ig-text,.ft-ig-btn:active .ft-ig-text{color:white;}

        .hamburger{display:none;flex-direction:column;justify-content:center;align-items:center;width:44px;height:44px;gap:5px;cursor:pointer;background:none;border:none;padding:8px;border-radius:10px;transition:background .2s;-webkit-tap-highlight-color:transparent;}
        .hamburger:hover,.hamburger:active{background:rgba(59,31,140,.06);}
        .hamburger span{display:block;width:22px;height:2px;background:${G.ink};border-radius:2px;transition:all .35s;}
        .hamburger.open span:nth-child(1){transform:translateY(7px) rotate(45deg);background:white;}
        .hamburger.open span:nth-child(2){opacity:0;transform:scaleX(0);}
        .hamburger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg);background:white;}

        .mobile-overlay{position:fixed;inset:0;z-index:998;background:rgba(6,2,18,.6);animation:overlayIn .3s ease both;}
        .mobile-menu{position:fixed;top:0;right:0;bottom:0;z-index:999;width:min(320px,85vw);background:linear-gradient(160deg,${G.purple} 0%,${G.ink} 100%);padding:90px 32px 40px;display:flex;flex-direction:column;gap:8px;animation:menuSlide .4s cubic-bezier(.22,1,.36,1) both;overflow-y:auto;}
        .mobile-menu a{display:flex;align-items:center;gap:14px;padding:16px 20px;border-radius:12px;font-family:'Jost',sans-serif;font-size:13px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,.7);text-decoration:none;transition:all .3s;border:1px solid transparent;}
        .mobile-menu a:hover,.mobile-menu a:active{color:white;background:rgba(255,255,255,.08);border-color:rgba(200,151,58,.2);}
        .mobile-menu .mm-dot{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.2);flex-shrink:0;transition:all .3s;}
        .mobile-menu a:hover .mm-dot,.mobile-menu a:active .mm-dot{background:${G.gold};box-shadow:0 0 8px ${G.gold};}

        .svc-grid{display:grid;grid-template-columns:280px 1fr;gap:24px;align-items:start;}
        .svc-tabs-desktop{display:flex;flex-direction:column;gap:8px;}
        .svc-tabs-mobile{display:none;}
        .why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;}
        .prom-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;}
        .proc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;position:relative;}
        .proc-line{display:block;}
        .ft-cols{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:40px;}
        .ft-cta-flex{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:24px;}
        .ft-cta-btns{display:flex;gap:14px;flex-wrap:wrap;}
        .ft-bottom-flex{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;}
        .hero-btns{position:absolute;bottom:32px;left:48px;right:48px;z-index:2;display:flex;gap:14px;flex-wrap:wrap;animation:btnSlideUp .9s .35s cubic-bezier(.22,1,.36,1) both;}
        .hero-text{position:absolute;bottom:140px;left:20px;right:20px;z-index:2;text-align:center;}
        .cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;}
        .cta-links{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;}
        .br-mobile{display:none;}
        .mobile-sticky{display:none;}

        @media(max-width:1024px){
          .svc-grid{grid-template-columns:1fr;}
          .why-grid{grid-template-columns:repeat(2,1fr);}
          .prom-grid{grid-template-columns:1fr;gap:32px;}
          .proc-grid{grid-template-columns:repeat(2,1fr);}
          .ft-cols{grid-template-columns:1fr 1fr;gap:32px;}
        }

        @media(max-width:640px){
          .hamburger{display:flex !important;}
          .desktop-nav{display:none !important;}
          .svc-tabs-desktop{display:none !important;}
          .svc-tabs-mobile{display:flex !important;flex-direction:row;gap:8px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none;-ms-overflow-style:none;}
          .svc-tabs-mobile::-webkit-scrollbar{display:none;}
          .svc-tabs-mobile .stab{min-width:155px;flex-shrink:0;}
          .why-grid{grid-template-columns:1fr;}
          .prom-grid{grid-template-columns:1fr;}
          .proc-grid{grid-template-columns:1fr;gap:14px;}
          .proc-line{display:none !important;}
          .ft-cols{grid-template-columns:1fr;gap:28px;}
          .ft-cta-flex{flex-direction:column;text-align:center;padding:28px 22px !important;}
          .ft-cta-btns{flex-direction:column;align-items:stretch;}
          .ft-cta-btns a{justify-content:center;}
          .ft-bottom-flex{flex-direction:column;align-items:center;text-align:center;gap:20px;}
          .ft-bottom-logo-wrap{display:flex;justify-content:center !important;width:100%;}
          .br-mobile{display:block;}
          .hero-btns{left:16px;right:16px;bottom:20px;flex-direction:column;}
          .hero-btns a{width:100%;justify-content:center;text-align:center;}
          .hero-text{bottom:120px;}
          .cta-btns{flex-direction:column;align-items:stretch;}
          .cta-btns a{justify-content:center;}
          .cta-links{flex-direction:column;align-items:stretch;}
          .cta-links a{justify-content:center;}
          .mobile-sticky{display:flex !important;}
          .section-pad{padding:60px 20px !important;}
          .section-pad-lg{padding:80px 20px !important;}
          .svc-panel{padding:28px 20px !important;min-height:auto !important;}
          .why-card{padding:22px 18px;}
          .promise-row{padding:16px 16px;gap:12px;}
          .step-card{padding:26px 18px;}
          .ft-brand-logo{height:65px !important;}
          .ft-contact-icon{width:40px !important;height:40px !important;border-radius:10px !important;}
          .ft-bottom-logo{height:100px !important;}
          body{padding-bottom:68px;}
          .ft-bottom-text{text-align:center !important;}
          .ft-bottom-copyright{text-align:center !important;}
        }
      `}</style>

      {/* Bouquet cursor element — uses /bouquet.png from public folder */}
      <div id="zm-cursor" style={{ position:"fixed",pointerEvents:"none",zIndex:99999,width:44,height:44,transform:"translate(-50%,-50%)",userSelect:"none",display:"none",top:0,left:0 }}>
        <img src="/bouquet.png" alt="" style={{ width:44,height:44,objectFit:"contain" }} />
      </div>

      {/* NAVBAR */}
      <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:500,height:64,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",background:navSolid?"rgba(255,255,255,.97)":"transparent",backdropFilter:navSolid?"blur(24px)":"none",borderBottom:navSolid?"1px solid rgba(59,31,140,.08)":"none",transition:"all .4s",animation:"slideDown .7s ease both" }}>
        <img src="/logo.png" alt="Zelebrate Moments" style={{ height:48,width:"auto",objectFit:"contain" }} />
        <div className="desktop-nav" style={{ display:"flex",alignItems:"center",gap:32 }}>
          {[["Services","#services"],["Why Us","#why"],["Promise","#promise"],["Process","#process"]].map(([l,h]) => <a key={l} href={h} className="nav-link">{l}</a>)}
          <a href="#contact" className="btn-p" style={{ padding:"10px 24px",fontSize:10 }}>Book Now</a>
        </div>
        <button className={`hamburger ${menuOpen?"open":""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" style={menuOpen?{background:"transparent",zIndex:1000}:{}}><span /><span /><span /></button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (<>
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu">
          <div style={{ marginBottom:24 }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:700,color:"white" }}>Menu</div>
            <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:"rgba(255,255,255,.35)",letterSpacing:2,textTransform:"uppercase",marginTop:4 }}>Zelebrate Moments</div>
          </div>
          {[["Services","#services"],["Why Us","#why"],["Our Promise","#promise"],["How It Works","#process"],["Contact","#contact"]].map(([l,h],i) => (
            <a key={l} href={h} onClick={() => setMenuOpen(false)} style={{ animation:`menuFadeIn .4s ${.1+i*.06}s cubic-bezier(.22,1,.36,1) both` }}><span className="mm-dot" />{l}</a>
          ))}
          <div style={{ marginTop:20,display:"flex",flexDirection:"column",gap:10 }}>
            <a href="tel:+916366417621" onClick={() => setMenuOpen(false)} className="btn-p" style={{ width:"100%",justifyContent:"center",padding:"15px 24px",gap:10 }}><IconPhone size={16} color="white" />Call Now</a>
            <a href="https://wa.me/916366417621" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="btn-g" style={{ width:"100%",justifyContent:"center",padding:"15px 24px",gap:10 }}><IconWhatsApp size={16} color="white" />WhatsApp</a>
          </div>
        </div>
      </>)}

      {/* HERO */}
      <section style={{ position:"relative",width:"100%",height:"100vh",minHeight:600,overflow:"hidden",background:"#060212" }}>
        <video style={{ position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",zIndex:0 }} autoPlay loop muted playsInline preload="auto"><source src="/hero-video.mp4" type="video/mp4" /></video>
        <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(6,2,18,.88) 0%,rgba(6,2,18,.5) 40%,rgba(6,2,18,.2) 100%)",zIndex:1 }} />
        <div className="hero-text">
          <h1 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(32px,8vw,64px)",lineHeight:1.08,fontWeight:700,color:"white",marginBottom:12,animation:"btnSlideUp .9s .1s cubic-bezier(.22,1,.36,1) both" }}>Making Moments<br /><em style={{ ...gt,fontStyle:"italic" }}>Unforgettable</em></h1>
          <p style={{ fontFamily:"'Jost',sans-serif",fontSize:"clamp(12px,2.5vw,15px)",color:"rgba(255,255,255,.5)",fontWeight:300,animation:"btnSlideUp .9s .2s cubic-bezier(.22,1,.36,1) both" }}>Stage Decor &middot; Gift Hampers &middot; Cinematic Videography</p>
        </div>
        <div className="hero-btns">
          <a href="#services" className="btn-p" style={{ fontSize:12,padding:"16px 40px" }}>Explore Services &rarr;</a>
          <a href="#contact" className="btn-outline" style={{ fontSize:12,padding:"15px 40px" }}><span>Get a Free Quote</span></a>
        </div>
      </section>

      <hr className="gold-div" />
      <div style={{ padding:"14px 0",overflow:"hidden",background:G.purpleL }}>
        <div className="mqt">{[...Array(2)].map((_,rep) => ["Stage Decoration","\u2022","Gift Hampers","\u2022","Event Videography","\u2022","Floral Arches","\u2022","Cinematic Films","\u2022","Custom Hampers","\u2022","LED Walls","\u2022"].map((t,i) => <span key={`${rep}-${i}`} style={{ fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:t==="\u2022"?700:400,letterSpacing:t==="\u2022"?0:2.5,textTransform:"uppercase",color:t==="\u2022"?G.gold:G.purple,marginRight:28,flexShrink:0,opacity:t==="\u2022"?1:.55 }}>{t}</span>))}</div>
      </div>
      <hr className="gold-div" />

      {/* SERVICES */}
      <section id="services" className="section-pad-lg" style={{ padding:"110px 40px",background:`linear-gradient(180deg,${G.white} 0%,${G.cream} 100%)`,position:"relative",overflow:"hidden" }}>
        <div style={{ maxWidth:1300,margin:"0 auto" }}>
          <div id="svc-h" data-v className={`anim-hidden ${v("svc-h")?"in-floatUp":""}`} style={{ marginBottom:48 }}>
            <div className="stag">What We Do</div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(32px,7vw,62px)",lineHeight:1.08,fontWeight:700 }}>Three Services,<br /><em style={{ ...gt,fontStyle:"italic" }}>Infinite Magic</em></h2>
            <p style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:G.muted,maxWidth:360,lineHeight:1.8,fontWeight:300,marginTop:14 }}>Each service delivered with obsessive attention to detail. Tap to explore.</p>
          </div>
          <div id="svc-tabs-m" data-v className={`anim-hidden ${v("svc-tabs-m")?"in-floatUp":""} svc-tabs-mobile`} style={{ marginBottom:20 }}>
            {SERVICES.map((s,i) => (<div key={i} className={`stab ${activeSvc===i?"on":""}`} onClick={() => setActiveSvc(i)}><div style={{ display:"flex",alignItems:"center",gap:10 }}><div><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,fontWeight:activeSvc===i?700:600,color:activeSvc===i?G.purple:G.muted,lineHeight:1.2 }}>{s.title}</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.muted,fontWeight:300 }}>{s.sub}</div></div></div></div>))}
          </div>
          <div className="svc-grid">
            <div id="svc-tabs" data-v className={`anim-hidden ${v("svc-tabs")?"in-revealL":""} svc-tabs-desktop`}>
              {SERVICES.map((s,i) => (<div key={i} className={`stab ${activeSvc===i?"on":""}`} onClick={() => setActiveSvc(i)}><div style={{ display:"flex",alignItems:"center",gap:12 }}><div style={{ width:36,height:36,borderRadius:10,background:activeSvc===i?`linear-gradient(135deg,${G.purple},${G.purple2})`:G.purpleL,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Jost',sans-serif",fontSize:13,fontWeight:700,color:activeSvc===i?"white":G.purple,flexShrink:0,transition:"all .3s" }}>{s.id}</div><div style={{ flex:1 }}><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:activeSvc===i?700:600,color:activeSvc===i?G.purple:G.muted,lineHeight:1.2 }}>{s.title}</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.muted,marginTop:2,fontWeight:300 }}>{s.sub}</div></div>{activeSvc===i&&<div style={{ width:7,height:7,borderRadius:"50%",background:`linear-gradient(${G.purple},${G.gold})`,flexShrink:0 }} />}</div></div>))}
            </div>
            <div id="svc-panel" data-v className={`anim-hidden ${v("svc-panel")?"in-revealR":""} svc-panel`} style={{ padding:"48px 44px",background:`linear-gradient(145deg,${G.white} 0%,${G.purpleL} 100%)`,border:"1.5px solid rgba(59,31,140,.1)",borderRadius:18,position:"relative",overflow:"hidden",minHeight:400,boxShadow:"0 20px 72px rgba(59,31,140,.08)" }}>
              <div key={activeSvc} style={{ animation:"floatUp .35s ease both",position:"relative",zIndex:2 }}>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:3.5,textTransform:"uppercase",color:G.purple,marginBottom:10,fontWeight:700 }}>Service {SERVICES[activeSvc].id}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(32px,5vw,50px)",lineHeight:1.08,marginBottom:8,fontWeight:700,color:G.ink }}>{SERVICES[activeSvc].title.split(" ")[0]} <em style={{ ...gt,fontStyle:"italic" }}>{SERVICES[activeSvc].title.split(" ").slice(1).join(" ")}</em></h3>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.purple,marginBottom:24,letterSpacing:.5 }}>&mdash; {SERVICES[activeSvc].sub}</div>
                <p style={{ fontFamily:"'Jost',sans-serif",fontSize:14,lineHeight:1.85,color:G.muted,fontWeight:300,maxWidth:500,marginBottom:28 }}>{SERVICES[activeSvc].body}</p>
                <div style={{ marginBottom:32 }}>{SERVICES[activeSvc].pills.map((p) => (<span key={p} className="pill">{p}</span>))}</div>
                <a href="#contact" className="btn-p" style={{ fontSize:11,padding:"14px 32px" }}>Enquire About This &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="section-pad-lg" style={{ padding:"110px 40px",background:`linear-gradient(145deg,${G.purple} 0%,${G.purple2} 55%,${G.ink} 100%)`,position:"relative",overflow:"hidden" }}>
        <div style={{ maxWidth:1300,margin:"0 auto",position:"relative",zIndex:2 }}>
          <div id="why-h" data-v className={`anim-hidden ${v("why-h")?"in-floatUp":""}`} style={{ textAlign:"center",marginBottom:56 }}>
            <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"9px 22px",borderRadius:40,background:"linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.05))",border:"1px solid rgba(255,255,255,.18)",fontFamily:"'Jost',sans-serif",fontSize:9,fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:"white",marginBottom:20 }}><span style={{ width:5,height:5,borderRadius:"50%",background:G.gold,boxShadow:`0 0 6px ${G.gold}` }} /> Why Choose Us<span style={{ width:5,height:5,borderRadius:"50%",background:G.gold,boxShadow:`0 0 6px ${G.gold}` }} /></div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(30px,7vw,60px)",lineHeight:1.08,fontWeight:700,color:"white" }}>Built With <em style={{ ...gt,fontStyle:"italic" }}>Passion &amp; Purpose</em></h2>
          </div>
          <div id="why-grid" data-v className={`anim-hidden ${v("why-grid")?"in-floatUp":""} why-grid`}>{WHY.map((c,i) => (<div key={i} className="why-card"><div className="why-num">{String(i+1).padStart(2,"0")}</div><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:"white",marginBottom:10,lineHeight:1.3 }}>{c.title}</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:"rgba(255,255,255,.44)",lineHeight:1.8,fontWeight:300 }}>{c.body}</div></div>))}</div>
        </div>
      </section>

      {/* PROMISE */}
      <section id="promise" className="section-pad-lg" style={{ padding:"110px 40px",background:`linear-gradient(180deg,${G.cream} 0%,${G.white} 100%)`,position:"relative",overflow:"hidden" }}>
        <div style={{ maxWidth:1300,margin:"0 auto" }}>
          <div id="prom-h" data-v className={`anim-hidden ${v("prom-h")?"in-floatUp":""}`} style={{ textAlign:"center",marginBottom:56 }}>
            <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"9px 22px",borderRadius:40,background:`linear-gradient(135deg,${G.purple},${G.purple2})`,boxShadow:`0 6px 22px rgba(59,31,140,.22)`,fontFamily:"'Jost',sans-serif",fontSize:9,fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:"white",marginBottom:20 }}><span style={{ width:5,height:5,borderRadius:"50%",background:G.gold,boxShadow:`0 0 6px ${G.gold}` }} /> Our Promise<span style={{ width:5,height:5,borderRadius:"50%",background:G.gold,boxShadow:`0 0 6px ${G.gold}` }} /></div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(30px,7vw,60px)",lineHeight:1.08,fontWeight:700 }}>What We <em style={{ ...gt,fontStyle:"italic" }}>Promise You</em></h2>
          </div>
          <div id="prom-body" data-v className={`anim-hidden ${v("prom-body")?"in-floatUp":""} prom-grid`}>
            <div style={{ padding:"40px 32px",borderRadius:18,background:`linear-gradient(145deg,${G.white},${G.blush})`,border:"1.5px solid rgba(59,31,140,.1)",boxShadow:"0 20px 64px rgba(59,31,140,.08)",position:"relative",overflow:"hidden" }}>
              <div style={{ position:"absolute",top:-8,left:20,fontFamily:"Georgia,serif",fontSize:120,lineHeight:1,color:"rgba(59,31,140,.05)",fontWeight:700,userSelect:"none" }}>&ldquo;</div>
              <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.purple,marginBottom:22,letterSpacing:2.5,textTransform:"uppercase",fontWeight:600,position:"relative" }}>Our Founding Commitment</div>
              <p style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(20px,3.5vw,26px)",lineHeight:1.55,fontWeight:600,color:G.ink,marginBottom:28,position:"relative" }}>&ldquo;We will pour our hearts into every single celebration, treating your event as if it were our own — with love, creativity, and zero compromise.&rdquo;</p>
              <div style={{ display:"flex",alignItems:"center",gap:14,paddingTop:22,borderTop:"1px solid rgba(59,31,140,.1)" }}><img src="/logo.png" alt="Z" style={{ height:36,width:"auto",objectFit:"contain" }} /><div><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:16,fontWeight:700,color:G.ink }}>Zelebrate Moments</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.gold,letterSpacing:1,marginTop:2 }}>Founders &middot; Udupi, Karnataka</div></div></div>
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:14 }}>{PROMISE.map((p,i) => (<div key={i} className="promise-row"><div style={{ width:48,height:48,borderRadius:12,background:`linear-gradient(135deg,${G.purpleL},${G.blush})`,border:"1px solid rgba(59,31,140,.12)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",flexShrink:0 }}><img src={p.img} alt={p.title} style={{ width:28,height:28,objectFit:"contain" }} /></div><div><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,fontWeight:700,color:G.ink,marginBottom:4 }}>{p.title}</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.muted,lineHeight:1.7,fontWeight:300 }}>{p.body}</div></div></div>))}</div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section-pad-lg" style={{ padding:"110px 40px",background:`linear-gradient(180deg,${G.white} 0%,${G.cream} 100%)`,position:"relative",overflow:"hidden" }}>
        <div style={{ maxWidth:1300,margin:"0 auto" }}>
          <div id="proc-h" data-v className={`anim-hidden ${v("proc-h")?"in-floatUp":""}`} style={{ textAlign:"center",marginBottom:64 }}>
            <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"9px 22px",borderRadius:40,background:`linear-gradient(135deg,${G.gold},${G.gold2})`,boxShadow:`0 6px 22px rgba(200,151,58,.28)`,fontFamily:"'Jost',sans-serif",fontSize:9,fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:"white",marginBottom:20 }}><span style={{ width:5,height:5,borderRadius:"50%",background:"rgba(255,255,255,.7)" }} /> How It Works<span style={{ width:5,height:5,borderRadius:"50%",background:"rgba(255,255,255,.7)" }} /></div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(30px,7vw,60px)",lineHeight:1.08,fontWeight:700 }}>Your Event, <em style={{ ...gt,fontStyle:"italic" }}>Our Process</em></h2>
          </div>
          <div id="proc-steps" data-v className={`anim-hidden ${v("proc-steps")?"in-floatUp":""} proc-grid`}>
            <div className="proc-line" style={{ position:"absolute",top:58,left:"13%",right:"13%",height:1.5,background:`linear-gradient(90deg,transparent,${G.purple},${G.gold},${G.purple},transparent)`,opacity:.15 }} />
            {PROCESS.map((s,i) => (<div key={i} className="step-card"><div style={{ width:88,height:88,borderRadius:"50%",margin:"0 auto 22px",background:`linear-gradient(145deg,${G.purpleL},${G.blush})`,border:"1.5px solid rgba(59,31,140,.15)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",boxShadow:"0 12px 36px rgba(59,31,140,.08)" }}><img src={s.img} alt={s.title} style={{ width:44,height:44,objectFit:"contain" }} /></div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:3,color:G.purple,marginBottom:10,fontWeight:700 }}>{s.n}</div><div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,marginBottom:12,lineHeight:1.3,fontWeight:700,color:G.ink }}>{s.title}</div><div style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.muted,lineHeight:1.75,fontWeight:300 }}>{s.desc}</div></div>))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="section-pad-lg" style={{ padding:"110px 40px",textAlign:"center",position:"relative",overflow:"hidden",background:`linear-gradient(145deg,${G.white} 0%,${G.cream} 50%,${G.purpleL} 100%)` }}>
        <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontFamily:"'Jost',sans-serif",fontSize:"clamp(200px,45vw,480px)",fontWeight:900,lineHeight:1,color:"rgba(59,31,140,.035)",userSelect:"none",pointerEvents:"none",letterSpacing:-16 }}>Z</div>
        <div id="cta-body" data-v className={`anim-hidden ${v("cta-body")?"in-floatUp":""}`} style={{ position:"relative",zIndex:2,maxWidth:720,margin:"0 auto" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"9px 22px",borderRadius:40,background:`linear-gradient(135deg,${G.purple3},${G.purple})`,boxShadow:`0 6px 22px rgba(59,31,140,.28)`,fontFamily:"'Jost',sans-serif",fontSize:9,fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:"white",margin:"0 auto 24px" }}><span style={{ width:5,height:5,borderRadius:"50%",background:G.gold3,boxShadow:`0 0 6px ${G.gold3}` }} /> Let&apos;s Begin<span style={{ width:5,height:5,borderRadius:"50%",background:G.gold3,boxShadow:`0 0 6px ${G.gold3}` }} /></div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(34px,8vw,72px)",lineHeight:1.08,marginBottom:22,fontWeight:700,color:G.ink }}>Your Dream Event<br /><em style={{ ...gt,fontStyle:"italic" }}>Starts Here</em></h2>
          <p style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:G.muted,lineHeight:1.85,fontWeight:300,maxWidth:480,margin:"0 auto 44px" }}>Every unforgettable celebration began with a single conversation. Let&apos;s have ours — no pressure, no strings.</p>
          <div className="cta-btns" style={{ marginBottom:44 }}>
            <a href="tel:+916366417621" className="btn-p" style={{ padding:"17px 44px",fontSize:12,gap:10 }}><IconPhone size={16} color="white" />Call Us Now</a>
            <a href="https://wa.me/916366417621" target="_blank" rel="noreferrer" className="btn-g" style={{ padding:"17px 44px",fontSize:12,gap:10 }}><IconWhatsApp size={16} color="white" />WhatsApp Us</a>
          </div>
          <div className="cta-links">
            {[
              { t:"info@zelebratemoments.in",href:"mailto:info@zelebratemoments.in",Icon:IconMail },
              { t:"Udupi, Karnataka",href:"https://maps.google.com/?q=Udupi,Karnataka,India",Icon:IconMapPin },
              { t:"@zelebratemoments",href:"https://www.instagram.com/zelebratemoments",Icon:IconInstagram },
            ].map((c) => (
              <a key={c.t} href={c.href} target="_blank" rel="noreferrer" style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:"'Jost',sans-serif",fontSize:11,color:G.muted,padding:"12px 20px",border:"1px solid rgba(59,31,140,.12)",borderRadius:8,background:G.white,letterSpacing:.3,transition:"all .3s",boxShadow:"0 2px 10px rgba(59,31,140,.03)",textDecoration:"none" }}><c.Icon size={14} color={G.muted} />{c.t}</a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"#2A1560",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:"30%",right:"-8%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(200,151,58,.06) 0%,transparent 65%)",animation:"ftFloatOrb 8s ease-in-out infinite",pointerEvents:"none" }} />
        <div style={{ position:"absolute",bottom:"-10%",left:"-6%",width:320,height:320,borderRadius:"50%",background:"radial-gradient(circle,rgba(106,63,204,.12) 0%,transparent 65%)",animation:"ftFloatOrb 11s ease-in-out infinite reverse",pointerEvents:"none" }} />
        <div style={{ position:"absolute",top:"18%",left:"85%",width:220,height:220,borderRadius:"50%",border:"1px dashed rgba(200,151,58,.1)",transform:"translate(-50%,-50%)",animation:"ftSpinRing 40s linear infinite",pointerEvents:"none" }} />
        <div style={{ height:3,background:"linear-gradient(90deg,transparent,#C8973A 30%,#F5D98A 50%,#C8973A 70%,transparent)",position:"relative",zIndex:2 }} />

        <div className="section-pad" style={{ maxWidth:1300,margin:"0 auto",padding:"40px 20px 0",position:"relative",zIndex:2 }}>
          <div id="ft-cta" data-v className={`anim-hidden ${v("ft-cta")?"ft-rise-up":""} ft-cta-flex`} style={{ padding:"36px 40px",borderRadius:20,background:"linear-gradient(135deg,rgba(200,151,58,.14) 0%,rgba(200,151,58,.05) 100%)",border:"1px solid rgba(200,151,58,.25)",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:0,left:"-100%",width:"60%",height:"100%",background:"linear-gradient(90deg,transparent,rgba(200,151,58,.08),transparent)",animation:"sweepIn 5s ease-in-out infinite",pointerEvents:"none" }} />
            <div style={{ position:"relative",zIndex:1,flex:1 }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(24px,4.5vw,30px)",fontWeight:700,color:"white",lineHeight:1.2 }}>Ready to Make It Unforgettable?</div>
              <div style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:"rgba(255,255,255,.5)",marginTop:8,fontWeight:300 }}>Free consultation — no obligations.</div>
            </div>
            <div className="ft-cta-btns" style={{ position:"relative",zIndex:1 }}>
              <a href="tel:+916366417621" className="ft-btn-call"><IconPhone size={18} color="#472683" />Call Us Now</a>
              <a href="https://wa.me/916366417621" className="ft-btn-wa"><IconWhatsApp size={18} color="white" />WhatsApp Us</a>
            </div>
          </div>
        </div>

        <div className="section-pad" style={{ maxWidth:1300,margin:"0 auto",padding:"52px 20px 40px",position:"relative",zIndex:2 }}>
          <div id="ft-line" data-v className={`anim-hidden ${v("ft-line")?"ft-line-grow":""}`} style={{ height:"1px",background:"linear-gradient(90deg,rgba(200,151,58,.5),rgba(200,151,58,.12),transparent)",marginBottom:48 }} />

          <div className="ft-cols" style={{ marginBottom:52,paddingBottom:48,borderBottom:"1px solid rgba(255,255,255,.06)" }}>
            {/* BRAND */}
            <div id="ft-brand" data-v className={`anim-hidden ${v("ft-brand")?"ft-rise-left":""}`}>
              <div style={{ marginBottom:24 }}><img src="/logo.png" alt="Zelebrate Moments" className="ft-brand-logo" style={{ height:85,width:"auto",objectFit:"contain",filter:"brightness(0) invert(1)",opacity:.95,display:"block",transition:"all .4s" }} /></div>
              <p style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:"rgba(255,255,255,.32)",lineHeight:2,fontWeight:300,maxWidth:270,marginBottom:28 }}>We turn ordinary moments into extraordinary memories. Stage decor, gift hampers &amp; cinematic videography — all under one roof in Udupi.</p>
              <a href="https://www.instagram.com/zelebratemoments" target="_blank" rel="noreferrer" className="ft-ig-btn"><span style={{ position:"relative",zIndex:1,display:"flex",alignItems:"center" }}><IconInstagram size={18} color="#C8973A" /></span><span className="ft-ig-text" style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:"rgba(255,255,255,.5)",fontWeight:400,position:"relative",zIndex:1,transition:"color .4s" }}>@zelebratemoments</span></a>
            </div>

            {/* SERVICES */}
            <div id="ft-svc" data-v className={`anim-hidden ${v("ft-svc")?"ft-rise-up":""}`}>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:20 }}><div style={{ width:20,height:2,background:"#C8973A",borderRadius:2 }} /><div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:700,letterSpacing:3.5,textTransform:"uppercase",color:"#C8973A" }}>Services</div></div>
              <div style={{ display:"flex",flexDirection:"column",gap:3 }}>
                {serviceLinks.map((l) => (<a key={l} href="#services" className="ft-svc-link"><span className="ft-svc-dot" style={{ width:4,height:4,borderRadius:"50%",background:"rgba(255,255,255,.2)",flexShrink:0,transition:"all .35s",display:"inline-block" }} /><span className="ft-svc-label-text" style={{ flex:1,transition:"all .35s" }}>{l}</span><span className="ft-svc-arrow" style={{ opacity:0,transform:"translateX(-6px)",transition:"all .35s" }}><IconArrowRight size={14} color="#C8973A" /></span></a>))}
              </div>
            </div>

            {/* CONTACT */}
            <div id="ft-contact" data-v className={`anim-hidden ${v("ft-contact")?"ft-rise-right":""}`}>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:20 }}><div style={{ width:20,height:2,background:"#C8973A",borderRadius:2 }} /><div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:700,letterSpacing:3.5,textTransform:"uppercase",color:"#C8973A" }}>Contact</div></div>
              <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
                {contactItems.map((item) => {
                  const ic = contactIconMap[item.label];
                  const IconComp = ic.comp;
                  return (
                    <div key={item.label} className="ft-contact-row" style={{ cursor:item.link?"pointer":"default" }} onClick={() => { if(item.link) window.open(item.link,"_blank"); }}>
                      <div className="ft-contact-icon"><IconComp size={20} color={ic.color} /></div>
                      <div style={{ position:"relative",zIndex:1 }}>
                        <div className="ft-clabel" style={{ fontFamily:"'Jost',sans-serif",fontSize:9,color:"rgba(255,255,255,.22)",letterSpacing:2.5,textTransform:"uppercase",marginBottom:3,fontWeight:600,transition:"color .4s" }}>{item.label}</div>
                        <div className="ft-cval" style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:"rgba(255,255,255,.6)",fontWeight:400,transition:"all .4s" }}>{item.val}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FOOTER BOTTOM */}
          <div id="ft-bottom" data-v className={`anim-hidden ${v("ft-bottom")?"ft-rise-up":""} ft-bottom-flex`} style={{ paddingTop:20 }}>
            <div className="ft-bottom-logo-wrap" style={{ display:"flex",alignItems:"center",justifyContent:"flex-start" }}>
              <img
                src="/logo.png"
                alt="Zelebrate Moments"
                className="ft-bottom-logo"
                style={{ height:80,width:"auto",objectFit:"contain",filter:"brightness(0) invert(1)",opacity:.9 }}
              />
            </div>
            <div className="ft-bottom-text" style={{ display:"flex",alignItems:"center",gap:10 }}>
              <span style={{ width:6,height:6,borderRadius:"50%",background:"#C8973A",display:"inline-block",animation:"ping 2.2s ease-in-out infinite" }} />
              <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:"rgba(255,255,255,.28)",fontStyle:"italic" }}>Crafted with love in Udupi</span>
            </div>
            <div className="ft-bottom-copyright" style={{ fontFamily:"'Jost',sans-serif",fontSize:11,color:"rgba(255,255,255,.15)",letterSpacing:.5 }}>
              &copy; 2026 Zelebrate Moments. All Rights Reserved
            </div>
          </div>
        </div>

        <div style={{ height:3,background:"linear-gradient(90deg,transparent,#C8973A 30%,#F5D98A 50%,#C8973A 70%,transparent)",position:"relative",zIndex:2 }} />
      </footer>

      {/* Mobile sticky bar */}
      <div className="mobile-sticky" style={{ position:"fixed",bottom:0,left:0,right:0,zIndex:400,padding:"10px 12px",gap:8,background:"rgba(255,255,255,.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(59,31,140,.1)",boxShadow:"0 -4px 24px rgba(0,0,0,.08)" }}>
        <a href="tel:+916366417621" style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:7,padding:"13px 8px",borderRadius:10,background:`linear-gradient(135deg,${G.purple},${G.purple2})`,color:"white",fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:600,letterSpacing:1,textTransform:"uppercase",textDecoration:"none",boxShadow:"0 4px 16px rgba(59,31,140,.3)" }}><IconPhone size={16} color="white" />Call</a>
        <a href="https://wa.me/916366417621" target="_blank" rel="noreferrer" style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:7,padding:"13px 8px",borderRadius:10,background:"linear-gradient(135deg,#25D366,#128C7E)",color:"white",fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:600,letterSpacing:1,textTransform:"uppercase",textDecoration:"none",boxShadow:"0 4px 16px rgba(37,211,102,.3)" }}><IconWhatsApp size={16} color="white" />WhatsApp</a>
        <a href="#services" style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:7,padding:"13px 8px",borderRadius:10,background:`linear-gradient(135deg,${G.gold},${G.gold2})`,color:"white",fontFamily:"'Jost',sans-serif",fontSize:10,fontWeight:600,letterSpacing:1,textTransform:"uppercase",textDecoration:"none",boxShadow:"0 4px 16px rgba(200,151,58,.3)" }}><IconArrowRight size={16} color="white" />Services</a>
      </div>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";
import { 
  Atom, 
  Palette, 
  Database, 
  Zap, 
  Plug, 
  Settings, 
  Terminal, 
  CheckCircle,
  Mail,
  Phone,
  Linkedin,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Github,
  Award
} from "lucide-react";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const C = {
  bg:       "#020B18",
  bg2:      "#050F1E",
  bg3:      "#071526",
  card:     "#091830",
  card2:    "#0C1F3A",
  border:   "rgba(30,111,217,0.15)",
  blue1:    "#1351B4",
  blue2:    "#2D7EFF",
  blue3:    "#66AAFF",
  blue4:    "#A8CFFF",
  accent:   "#00C2FF",
  grad:     "linear-gradient(135deg, #1351B4 0%, #2D7EFF 50%, #66AAFF 100%)",
  gradAcc:  "linear-gradient(135deg, #00B4D8 0%, #0096C7 50%, #0077B6 100%)",
  white:    "#EEF4FF",
  muted:    "#6B90C4",
  dim:      "#2E5080",
};

// Use Urbanist globally as requested
const urbanist = "'Urbanist', sans-serif";

// ── DATA ──────────────────────────────────────────────────────────────────────
const skills = [
  { cat: "Core Frameworks",   items: ["ReactJS", "Next.js", "TypeScript", "JavaScript ES6+"], icon: <Atom size={20} /> },
  { cat: "Styling & UI",      items: ["Tailwind CSS", "SCSS", "Bootstrap", "Figma", "UI/UX"], icon: <Palette size={20} /> },
  { cat: "State & Data",      items: ["Redux", "Recoil", "Context API", "GraphQL", "REST APIs"], icon: <Database size={20} /> },
  { cat: "Real-time",         items: ["WebSockets", "SSE", "OneSignal Notifications"], icon: <Zap size={20} /> },
  { cat: "Integrations",      items: ["Supabase", "Razorpay", "Clerk", "Sentry", "Zestard"], icon: <Plug size={20} /> },
  { cat: "Tools & DevOps",    items: ["Git/GitHub", "Docker", "JIRA", "Webpack", "Babel"], icon: <Settings size={20} /> },
  { cat: "Backend Basics",    items: ["Node.js", "Express.js", "MySQL"], icon: <Terminal size={20} /> },
  { cat: "Testing & Quality", items: ["Jest", "Lighthouse", "React DevTools", "Unit Testing"], icon: <CheckCircle size={20} /> },
];

const experience = [
  {
    company: "Purview Technical Services",
    role: "Senior Frontend Developer",
    period: "Aug 2025 – Present",
    current: true,
    domain: "Media & Entertainment · Analytics · Travel",
    projects: [
      {
        name: "SkyC Media — Entertainment Streaming Platform",
        url: "https://skycmedia.com",
        accent: "#2D7EFF",
        tag: "LIVE",
        tech: ["ReactJS", "Next.js", "SSR", "Tailwind CSS", "Core Web Vitals", "Adaptive Streaming", "SEO"],
        summary: "Cinema-grade public entertainment portal engineered from scratch — delivering sub-2s load times, adaptive media playback, and 100% SEO-optimised discovery across all devices.",
        points: [
          "Architected the entire public portal with Next.js SSR + lazy loading, achieving sub-2s initial load across mobile and desktop",
          "Built dynamic hero banners, genre carousels, trending feeds & media detail pages using Tailwind CSS with fully responsive breakpoints",
          "Integrated adaptive media player with custom playback controls, quality switching, and subscription-tier content gating logic",
          "Implemented Open Graph, JSON-LD structured data, deep-linking & content-based routing for maximum organic discoverability",
          "Optimised Core Web Vitals (LCP, CLS, FID) via image lazy loading, code splitting, and font strategies for high Lighthouse scores",
        ],
      },
      {
        name: "SkyC Dashboard — Creator & Admin Command Centre",
        url: "https://dashboard.skycmedia.com",
        accent: "#00C2FF",
        tag: "LIVE",
        tech: ["ReactJS", "WebSockets", "RBAC", "recharts", "Chart.js", "Multipart Upload", "Scheduling"],
        summary: "Centralised multi-role admin hub enabling real-time content management, engagement analytics, and zero-latency WebSocket notifications for creators, moderators, and super-admins.",
        points: [
          "Architected RBAC system differentiating creator, moderator & super-admin views with granular permission-level rendering",
          "Built multipart upload workflows with real-time progress tracking, thumbnail generation triggers & timezone-aware scheduling",
          "Developed engagement visualisations — views, watch-time, revenue splits & subscriber growth trends via recharts/Chart.js",
          "Implemented WebSocket-based zero-latency notifications for content approval, flagging & system alert events",
          "Designed server-side paginated data tables with multi-column filtering, sorting & bulk-action toolbars",
        ],
      },
      {
        name: "Castlematic Analytics — Business Intelligence Platform",
        url: "https://analytics.castlematic.com/login",
        accent: "#66AAFF",
        tag: "LIVE",
        tech: ["ReactJS", "SSE", "recharts", "JWT Auth", "CSV/PDF Export", "Modular Widgets"],
        summary: "Enterprise BI platform with live KPI monitoring via Server-Sent Events, drag-and-drop widget workspaces, and advanced multi-dimensional filtering with export capabilities.",
        points: [
          "Built interactive dashboard with bar, line, funnel, heatmap & scatter charts — live data refresh via SSE",
          "Designed modular widget system — users can pin, resize & rearrange metric cards per role without code changes",
          "Implemented multi-select dimension filtering, custom date-range comparison selectors & CSV/PDF exportable reports",
          "Secured auth flows with JWT login, refresh token rotation & session timeout management across all user tiers",
        ],
      },
      {
        name: "Castlematic Trip — Collaborative Travel Planner",
        url: "https://trip.castlematic.com/login",
        accent: "#A8CFFF",
        tag: "LIVE",
        tech: ["ReactJS", "Maps API", "Real-time Sync", "Service Workers", "PWA", "Offline UI"],
        summary: "Real-time co-editing travel app with live cursor presence, interactive route maps, offline resilience via service workers, and multi-user budget management.",
        points: [
          "Built multi-step trip creation: destination autocomplete, accommodation management & currency-converting budget tracker",
          "Integrated interactive map views for visualising routes, stays & points of interest with React state-driven components",
          "Implemented real-time multi-user co-editing with conflict resolution & live cursor presence indicators",
          "Designed mobile-first offline-resilient UI using service workers & optimistic UI patterns for intermittent connectivity",
        ],
      },
    ],
  },
  {
    company: "Pay Square",
    role: "Frontend UI Developer",
    period: "Jan 2025 – May 2025",
    domain: "Petroleum & Retail Management",
    projects: [
      {
        name: "Invoice File & CStore Prime — Petroleum Retail Suite",
        url: null,
        accent: "#2D7EFF",
        tag: "DELIVERED",
        tech: ["ReactJS", "Redux", "Zestard", "OneSignal", "Tailwind CSS", "REST APIs"],
        summary: "End-to-end petroleum retail management portal covering multi-step invoice workflows, POS reporting, Z-link hardware config & real-time push alerts.",
        points: [
          "Developed multi-step invoice & reporting tool with real-time validation for POS entry & financial statement generation",
          "Built tank reading visualisations, monthly/quarterly POS statements & financial summaries for at-a-glance site management",
          "Designed scalable admin portal with RBAC, daily/monthly/yearly product reports & Z-link hardware configuration interfaces",
          "Integrated OneSignal push notifications & Redux global state across all portal modules",
        ],
      },
    ],
  },
  {
    company: "Stealth Startup",
    role: "Frontend Web Developer (Contract)",
    period: "Sept 2024 – Nov 2024",
    domain: "AI & Product Intelligence",
    projects: [
      {
        name: "AI-Powered Product Intelligence & Competitor Analysis",
        url: null,
        accent: "#2D7EFF",
        tag: "DELIVERED",
        tech: ["ReactJS", "Sentry", "Clerk", "JWT", "WCAG", "Data Encryption", "API Rate Limiting"],
        summary: "AI-driven competitive intelligence platform enabling businesses to compare products with advanced differentiator analysis, WCAG-compliant UX & enterprise security.",
        points: [
          "Built React web app for AI-powered product comparison with advanced differentiator analysis & decision-support algorithms",
          "Integrated Sentry for error tracking & Clerk for JWT-based user management with seamless secure auth flows",
          "Achieved WCAG compliance with fully accessible, cross-browser responsive design across staging & production",
          "Implemented data encryption, API rate limiting & firewall integration with continuous user-feedback iteration",
        ],
      },
    ],
  },
  {
    company: "Lawyerdesk Advocacy",
    role: "ReactJS Developer",
    period: "Nov 2023 – Aug 2024",
    domain: "Legal Tech · AI",
    projects: [
      {
        name: "ADVOCASE — AI-Driven Legal Platform Suite",
        url: "https://app.advocase.ai",
        accent: "#2D7EFF",
        tag: "LIVE",
        tech: ["ReactJS", "Supabase", "Razorpay", "Redux", "Recoil", "WebSockets", "POS", "Context API"],
        summary: "Comprehensive AI-powered legal platform spanning web app, admin panel, POS system & dynamic sites — modular ReactJS architecture serving thousands of legal professionals.",
        points: [
          "Built the full ADVOCASE suite: web app, admin panel, POS system, dynamic sites & email templates in ReactJS",
          "Integrated Supabase real-time DB syncing, JWT auth & Razorpay PCI-compliant payment processing for legal subscriptions",
          "Engineered WebSocket-powered admin panel with live case management, RBAC & reporting workflows",
          "Created scenario-driven email templates (case updates, payments, onboarding) using React Hooks & Context API",
          "Optimised frontend performance via Lighthouse audits & React DevTools profiling across full QA cycles",
        ],
      },
    ],
  },
  {
    company: "KC Overseas",
    role: "Junior Software Engineer",
    period: "Dec 2021 – Mar 2023",
    domain: "EdTech · FinTech",
    projects: [
      {
        name: "Education & Loans Platform — KC Overseas & Élan Loans",
        url: "https://www.studies-overseas.com",
        accent: "#2D7EFF",
        tag: "LIVE",
        tech: ["Next.js", "React", "Node.js", "Express.js", "MySQL", "SCSS", "Bootstrap", "Yup"],
        summary: "Student education portal & financial aid platform with OTP login, document management, SEO-optimised routing & secure server-side validation for international students.",
        points: [
          "Built dynamic SEO-friendly pages for student education platform (studies-overseas.com) with Next.js & SCSS",
          "Developed responsive loan application pages for Élan Loans with Bootstrap, delivering a seamless application UX",
          "Designed secure form submission with Node.js/MySQL backend & Yup validation ensuring robust data integrity",
          "Engineered OTP-based student profile system with document upload & course application workflows",
        ],
      },
    ],
  },
];

const portfolio = [
  { name: "SkyC Media", url: "https://skycmedia.com/", tag: "Streaming", desc: "Entertainment streaming portal" },
  { name: "SkyC Dashboard", url: "https://dashboard.skycmedia.com/", tag: "Admin", desc: "Creator command centre" },
  { name: "Castlematic Analytics", url: "https://analytics.castlematic.com/login", tag: "BI", desc: "Business intelligence platform" },
  { name: "Castlematic Trip", url: "https://trip.castlematic.com/login", tag: "Travel", desc: "Collaborative travel planner" },
  { name: "Advocase App", url: "https://app.advocase.ai/userAuth/onboarding", tag: "Legal AI", desc: "AI-powered legal platform" },
  { name: "Lawyerdesk", url: "https://lawyerdesk.ai", tag: "Legal", desc: "Legal advocacy platform" },
  { name: "KC Overseas", url: "https://www.studies-overseas.com/", tag: "EdTech", desc: "Student education platform" },
  { name: "Elan Loans", url: "https://www.elanloans.com/", tag: "FinTech", desc: "Financial aid for students" },
  { name: "Advocase Website", url: "https://advocase.ai/", tag: "Website", desc: "Legal SaaS landing page" },
];

const TYPED_WORDS = [
  "Senior Frontend Developer",
  "ReactJS Architect",
  "Next.js Specialist",
  "TypeScript Expert",
  "UI/UX Enthusiast",
];

const TAG_COLORS = {
  Streaming: "#2D7EFF", Admin: "#00C2FF", BI: "#66AAFF",
  Travel: "#A8CFFF", "Legal AI": "#1E6FD9", Legal: "#2D7EFF",
  EdTech: "#4A90E2", FinTech: "#1565C0", Website: "#5BA4F5",
};

// ── HOOKS ─────────────────────────────────────────────────────────────────────
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ── SHARED COMPONENTS ─────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useFadeIn();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      background: "rgba(30,111,217,0.1)", border: "1px solid rgba(45,126,255,0.28)",
      borderRadius: 3, padding: "5px 16px", marginBottom: 14,
      color: C.blue3, fontSize: 10, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
    }}>
      <span style={{ width: 4, height: 4, borderRadius: "50%", background: C.accent, display: "inline-block", boxShadow: `0 0 8px ${C.accent}` }} />
      {children}
    </div>
  );
}

function SectionHeading({ label, title, center = true }) {
  return (
    <FadeIn style={{ textAlign: center ? "center" : "left", marginBottom: 56 }}>
      <SectionLabel>{label}</SectionLabel>
      <h2 style={{ color: C.white, fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 900, margin: 0, lineHeight: 1.15, letterSpacing: -0.5, fontFamily: urbanist }}>
        {title}
      </h2>
    </FadeIn>
  );
}

function Chip({ label, color = C.blue3 }) {
  return (
    <span style={{
      background: `${color}14`, color, border: `1px solid ${color}35`,
      padding: "3px 10px", borderRadius: 3, fontSize: 11, fontWeight: 600,
      fontFamily: urbanist
    }}>{label}</span>
  );
}

function LiveBadge({ tag }) {
  const live = tag === "LIVE";
  return (
    <span style={{
      background: live ? "rgba(0,194,255,0.1)" : "rgba(45,126,255,0.1)",
      color: live ? C.accent : C.blue3,
      border: `1px solid ${live ? C.accent : C.blue2}38`,
      padding: "2px 9px", borderRadius: 2, fontSize: 9, fontWeight: 900, letterSpacing: 2,
      display: "inline-flex", alignItems: "center", gap: 5,
      fontFamily: urbanist
    }}>
      {live && <span style={{ width: 5, height: 5, borderRadius: "50%", background: C.accent, boxShadow: `0 0 6px ${C.accent}`, animation: "pulse 2s infinite" }} />}
      {tag}
    </span>
  );
}

// ── NAV ───────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["About", "Skills", "Experience", "Portfolio", "Contact"];

function Nav() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase())).filter(Boolean);
      const cur = sections.find(s => {
        const r = s.getBoundingClientRect();
        return r.top <= 120 && r.bottom > 120;
      });
      if (cur) setActive(cur.id.charAt(0).toUpperCase() + cur.id.slice(1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? "rgba(2,11,24,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "none",
      transition: "all 0.3s ease",
      padding: "0 6vw", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
    }}>
      <div onClick={() => go("About")} style={{
        cursor: "pointer",
        background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        fontWeight: 900, fontSize: 24, letterSpacing: 0.5, fontFamily: urbanist,
        filter: "drop-shadow(0 0 14px rgba(45,126,255,0.45))",
      }}>SB.</div>

      <div style={{ display: "flex", gap: "1.8rem", alignItems: "center" }}>
        {NAV_LINKS.map(l => (
          <button key={l} onClick={() => go(l)} style={{
            background: "none", border: "none", cursor: "pointer",
            color: active === l ? C.white : C.muted,
            fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase",
            borderBottom: `2px solid ${active === l ? C.blue2 : "transparent"}`,
            paddingBottom: 3, transition: "all 0.2s", padding: "4px 0 3px",
            fontFamily: urbanist
          }}
            onMouseEnter={e => { if (active !== l) e.currentTarget.style.color = C.blue4; }}
            onMouseLeave={e => { if (active !== l) e.currentTarget.style.color = C.muted; }}>
            {l}
          </button>
        ))}
        <a href="mailto:shivanibalivada6@gmail.com" style={{
          background: C.grad, color: "#fff", padding: "8px 22px",
          borderRadius: 4, fontSize: 11, fontWeight: 800, textDecoration: "none",
          letterSpacing: 1.5, boxShadow: "0 4px 20px rgba(19,81,180,0.4)",
          transition: "transform 0.2s, box-shadow 0.2s",
          fontFamily: urbanist
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(19,81,180,0.6)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(19,81,180,0.4)"; }}>
          Hire Me
        </a>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  const [typed, setTyped] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPED_WORDS[wordIdx];
    const delay = deleting ? 38 : charIdx === word.length ? 1800 : 72;
    const t = setTimeout(() => {
      if (!deleting && charIdx < word.length) {
        setTyped(word.slice(0, charIdx + 1)); setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === word.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setTyped(word.slice(0, charIdx - 1)); setCharIdx(c => c - 1);
      } else {
        setDeleting(false); setWordIdx(i => (i + 1) % TYPED_WORDS.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [typed, wordIdx, charIdx, deleting]);

  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "80px 8vw 60px", background: C.bg, position: "relative", overflow: "hidden",
    }}>
      {/* BG orbs */}
      <div style={{ position: "absolute", top: "-8%", right: "-8%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(19,81,180,0.2) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "0", left: "-8%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,194,255,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
      {/* Dot grid */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.022, backgroundImage: "radial-gradient(rgba(45,126,255,1) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 860 }}>
        <div style={{ animation: "heroIn 1s ease forwards" }}>
          {/* Status */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(19,81,180,0.1)", border: "1px solid rgba(45,126,255,0.22)", borderRadius: 24, padding: "6px 22px", marginBottom: 34 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00FF88", display: "inline-block", boxShadow: "0 0 10px #00FF88", animation: "pulse 2s infinite" }} />
            <span style={{ color: C.blue4, fontSize: 12, fontWeight: 700, letterSpacing: 1.5, fontFamily: urbanist }}>Available for Senior Frontend Roles · Hyderabad</span>
          </div>

          <h1 style={{ color: C.white, fontSize: "clamp(46px,7vw,92px)", fontWeight: 900, lineHeight: 1.0, margin: "0 0 4px", fontFamily: urbanist, letterSpacing: -1 }}>Shivani</h1>
          <h1 style={{ fontSize: "clamp(46px,7vw,92px)", fontWeight: 900, lineHeight: 1.0, margin: "0 0 30px", fontFamily: urbanist, letterSpacing: -1, background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 0 36px rgba(45,126,255,0.3))" }}>Balivada</h1>

          <div style={{ fontFamily: urbanist, fontSize: "clamp(14px,1.8vw,20px)", color: C.muted, marginBottom: 30, height: 30, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: C.dim }}>{"<"}</span>
            <span style={{ color: C.blue3, fontWeight: 700 }}>{typed}</span>
            <span style={{ color: C.accent, animation: "blink 1s step-end infinite" }}>|</span>
            <span style={{ color: C.dim }}>{"/>"}</span>
          </div>

          <p style={{ color: C.muted, fontSize: "clamp(13px,1.3vw,16px)", lineHeight: 1.9, maxWidth: 580, marginBottom: 44, fontFamily: urbanist }}>
            4+ years architecting scalable, high-performance web applications across legal tech, petroleum retail, entertainment streaming & analytics. Deep expertise in ReactJS, Next.js & TypeScript.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 60 }}>
            <button onClick={() => document.getElementById("experience").scrollIntoView({ behavior: "smooth" })} style={{
              background: C.grad, color: "#fff", border: "none", cursor: "pointer",
              padding: "13px 30px", borderRadius: 5, fontSize: 13, fontWeight: 800, letterSpacing: 0.8,
              boxShadow: "0 8px 32px rgba(19,81,180,0.5)", transition: "transform 0.2s, box-shadow 0.2s",
              fontFamily: urbanist, display: "flex", alignItems: "center", gap: 8
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(19,81,180,0.65)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 32px rgba(19,81,180,0.5)"; }}>
              View My Work <ArrowRight size={16} />
            </button>
            <a href="https://linkedin.com/in/shivani-p-a68381121" target="_blank" rel="noreferrer" style={{
              color: C.blue3, border: `1px solid rgba(45,126,255,0.3)`,
              padding: "13px 30px", borderRadius: 5, fontSize: 13, fontWeight: 700,
              textDecoration: "none", transition: "all 0.2s", fontFamily: urbanist,
              display: "inline-flex", alignItems: "center", gap: 8
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.blue2; e.currentTarget.style.background = "rgba(45,126,255,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(45,126,255,0.3)"; e.currentTarget.style.background = "transparent"; }}>
              LinkedIn <Linkedin size={16} />
            </a>
            <a href="mailto:shivanibalivada6@gmail.com" style={{
              color: C.muted, border: `1px solid ${C.border}`,
              padding: "13px 30px", borderRadius: 5, fontSize: 13, fontWeight: 700,
              textDecoration: "none", transition: "all 0.2s", fontFamily: urbanist,
              display: "inline-flex", alignItems: "center", gap: 8
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.blue4; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.muted; }}>
              Email Me <Mail size={16} />
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {[["4+","Years Experience"],["9+","Live Products"],["5+","Industry Domains"],["∞","Lines Shipped"]].map(([n, l], i) => (
              <div key={l} style={{ paddingRight: 36, paddingLeft: i === 0 ? 0 : 36, borderLeft: i === 0 ? "none" : `1px solid ${C.border}` }}>
                <div style={{ background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: "clamp(26px,3vw,40px)", fontWeight: 900, lineHeight: 1, fontFamily: urbanist }}>{n}</div>
                <div style={{ color: C.dim, fontSize: 11, marginTop: 5, fontWeight: 600, fontFamily: urbanist }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" style={{ background: C.bg2, padding: "100px 8vw" }}>
      <SectionHeading label="Technical Expertise" title="Skills & Arsenal" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(255px,1fr))", gap: 16 }}>
        {skills.map((s, i) => (
          <FadeIn key={s.cat} delay={i * 0.06}>
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "22px 24px",
              transition: "transform 0.25s, border-color 0.25s, box-shadow 0.25s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-7px)"; e.currentTarget.style.borderColor = "rgba(45,126,255,0.4)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(19,81,180,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span style={{ color: C.accent }}>{s.icon}</span>
                <div style={{ color: C.blue3, fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", fontWeight: 800, fontFamily: urbanist }}>{s.cat}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {s.items.map(item => <Chip key={item} label={item} />)}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ── PROJECT CARD ──────────────────────────────────────────────────────────────
function ProjectCard({ project, delay = 0 }) {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div style={{
        background: C.card, borderRadius: 10,
        border: `1px solid ${C.border}`,
        borderLeft: `3px solid ${project.accent}`,
        padding: "24px", marginBottom: 14,
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(19,81,180,0.2)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
          <span style={{ color: C.white, fontSize: 15, fontWeight: 800, fontFamily: urbanist }}>{project.name}</span>
          <LiveBadge tag={project.tag} />
        </div>

        <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.78, margin: "0 0 14px", fontFamily: urbanist }}>{project.summary}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {project.tech.map(t => <Chip key={t} label={t} color={project.accent} />)}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" style={{
              background: "rgba(45,126,255,0.1)", color: project.accent,
              border: `1px solid ${project.accent}38`,
              padding: "6px 16px", borderRadius: 4, fontSize: 11, fontWeight: 800,
              textDecoration: "none", transition: "all 0.2s", fontFamily: urbanist,
              display: "inline-flex", alignItems: "center", gap: 6
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${project.accent}20`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(45,126,255,0.1)"; }}>
              View Live <ExternalLink size={12} />
            </a>
          )}
          <button onClick={() => setOpen(o => !o)} style={{
            background: "transparent", color: C.muted, border: `1px solid ${C.border}`,
            padding: "6px 14px", borderRadius: 4, cursor: "pointer", fontSize: 11, fontWeight: 700,
            transition: "all 0.2s", fontFamily: urbanist,
            display: "inline-flex", alignItems: "center", gap: 6
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.dim; e.currentTarget.style.color = C.blue4; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.muted; }}>
            {open ? "Hide Details" : "Show Details"}
            <ChevronDown size={14} style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
          </button>
        </div>

        {open && (
          <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 18, paddingTop: 18 }}>
            {project.points.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ color: project.accent, fontWeight: 700, flexShrink: 0, marginTop: 2, fontSize: 12 }}>▸</span>
                <span style={{ color: C.muted, fontSize: 13, lineHeight: 1.75, fontFamily: urbanist }}>{p}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </FadeIn>
  );
}

// ── EXPERIENCE ────────────────────────────────────────────────────────────────
function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="experience" style={{ background: C.bg, padding: "100px 8vw" }}>
      <SectionHeading label="Career Journey" title="Professional Experience" />
      <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", gap: 44, alignItems: "start" }}>

        {/* Sidebar */}
        <div style={{ position: "sticky", top: 80 }}>
          {experience.map((e, i) => (
            <div key={e.company} onClick={() => setActiveIdx(i)} style={{
              padding: "15px 20px", marginBottom: 5, cursor: "pointer",
              borderLeft: `3px solid ${activeIdx === i ? C.blue2 : C.border}`,
              background: activeIdx === i ? "rgba(45,126,255,0.07)" : "transparent",
              borderRadius: "0 8px 8px 0", transition: "all 0.2s",
            }}
              onMouseEnter={e => { if (activeIdx !== i) { e.currentTarget.style.background = "rgba(45,126,255,0.04)"; e.currentTarget.style.borderLeftColor = C.dim; } }}
              onMouseLeave={e => { if (activeIdx !== i) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderLeftColor = C.border; } }}>
              <div style={{ color: activeIdx === i ? C.white : C.muted, fontWeight: 800, fontSize: 13, marginBottom: 2, fontFamily: urbanist }}>{e.company}</div>
              <div style={{ color: activeIdx === i ? C.blue3 : C.dim, fontSize: 11, marginBottom: 2, fontFamily: urbanist }}>{e.role}</div>
              <div style={{ color: C.dim, fontSize: 11, fontFamily: urbanist }}>{e.period}</div>
              {e.current && <span style={{ display: "inline-block", marginTop: 6, background: "rgba(0,194,255,0.1)", color: C.accent, padding: "2px 8px", borderRadius: 8, fontSize: 9, fontWeight: 900, border: `1px solid ${C.accent}38`, letterSpacing: 1.5, fontFamily: urbanist }}>● CURRENT</span>}
            </div>
          ))}

          <div style={{ marginTop: 20, padding: "14px 20px", background: C.card2, borderRadius: 8, border: `1px solid ${C.border}` }}>
            <div style={{ color: C.dim, fontSize: 9, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6, fontFamily: urbanist }}>Domain</div>
            <div style={{ color: C.blue4, fontSize: 12, fontWeight: 600, lineHeight: 1.7, fontFamily: urbanist }}>{experience[activeIdx].domain}</div>
          </div>
        </div>

        {/* Content */}
        <div key={activeIdx}>
          <FadeIn>
            <div style={{ marginBottom: 28, paddingBottom: 22, borderBottom: `1px solid ${C.border}` }}>
              <h3 style={{ color: C.white, fontSize: "clamp(20px,2.5vw,28px)", fontWeight: 900, margin: "0 0 5px", fontFamily: urbanist }}>{experience[activeIdx].company}</h3>
              <div style={{ background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: 15, fontWeight: 700, marginBottom: 4, fontFamily: urbanist }}>{experience[activeIdx].role}</div>
              <div style={{ color: C.dim, fontSize: 13, fontFamily: urbanist }}>{experience[activeIdx].period}</div>
            </div>
          </FadeIn>
          {experience[activeIdx].projects.map((p, pi) => (
            <ProjectCard key={p.name} project={p} delay={pi * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PORTFOLIO ─────────────────────────────────────────────────────────────────
function Portfolio() {
  return (
    <section id="portfolio" style={{ background: C.bg2, padding: "100px 8vw" }}>
      <SectionHeading label="Live Work" title="Product Portfolio" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(225px,1fr))", gap: 16 }}>
        {portfolio.map((p, i) => {
          const tc = TAG_COLORS[p.tag] || C.blue2;
          return (
            <FadeIn key={p.name} delay={i * 0.06}>
              <a href={p.url} target="_blank" rel="noreferrer" style={{
                display: "block", textDecoration: "none",
                background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "22px",
                transition: "transform 0.25s, border-color 0.25s, box-shadow 0.25s",
                position: "relative", overflow: "hidden",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.borderColor = `${tc}50`; e.currentTarget.style.boxShadow = `0 22px 55px rgba(19,81,180,0.28)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${tc}90, transparent)` }} />
                <span style={{ background: `${tc}18`, color: tc, border: `1px solid ${tc}35`, padding: "3px 10px", borderRadius: 3, fontSize: 9, fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", display: "inline-block", marginBottom: 14, fontFamily: urbanist }}>{p.tag}</span>
                <div style={{ color: C.white, fontWeight: 800, fontSize: 14, marginBottom: 6, fontFamily: urbanist }}>{p.name}</div>
                <div style={{ color: C.dim, fontSize: 11, marginBottom: 12, fontFamily: urbanist }}>{p.desc}</div>
                <div style={{ color: C.blue3, fontSize: 11, display: "flex", alignItems: "center", gap: 4, fontFamily: urbanist }}>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{p.url.replace("https://", "").replace(/\/$/, "")}</span>
                  <ExternalLink size={12} style={{ flexShrink: 0 }} />
                </div>
              </a>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────────────────────
function Contact() {
  const contacts = [
    { label: "Email", value: "shivanibalivada6@gmail.com", href: "mailto:shivanibalivada6@gmail.com", icon: <Mail size={24} /> },
    { label: "Phone", value: "+91 8555 863085", href: "tel:+918555863085", icon: <Phone size={24} /> },
    { label: "LinkedIn", value: "linkedin.com/in/shivani-p", href: "https://linkedin.com/in/shivani-p-a68381121", icon: <Linkedin size={24} /> },
  ];

  return (
    <section id="contact" style={{ background: C.bg, padding: "100px 8vw", textAlign: "center" }}>
      <FadeIn>
        <SectionLabel>Get in Touch</SectionLabel>
        <h2 style={{ color: C.white, fontSize: "clamp(26px,3.5vw,48px)", fontWeight: 900, margin: "0 0 18px", lineHeight: 1.15, letterSpacing: -0.5, fontFamily: urbanist }}>
          Let's Build Something{" "}
          <span style={{ background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Remarkable</span>
        </h2>
        <p style={{ color: C.muted, fontSize: 16, maxWidth: 500, margin: "0 auto 52px", lineHeight: 1.85, fontFamily: urbanist }}>
          Open to senior frontend roles and exciting product opportunities. Hyderabad-based, remote-friendly, always building.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginBottom: 60 }}>
          {contacts.map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={{
              display: "block", textDecoration: "none",
              background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "24px 32px", textAlign: "left", minWidth: 200,
              transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.borderColor = "rgba(45,126,255,0.5)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(19,81,180,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ color: C.accent, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ color: C.blue3, fontSize: 10, fontWeight: 800, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 7, fontFamily: urbanist }}>{c.label}</div>
              <div style={{ color: C.white, fontSize: 13, fontWeight: 600, fontFamily: urbanist }}>{c.value}</div>
            </a>
          ))}
        </div>

        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 36 }}>
          <div style={{ background: C.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 900, fontSize: 20, fontFamily: urbanist, marginBottom: 10 }}>
            Shivani Balivada
          </div>
          <div style={{ color: C.dim, fontSize: 12, lineHeight: 1.9, fontFamily: urbanist }}>
            Senior Frontend Developer · ReactJS · Next.js · TypeScript<br />
            Hyderabad, Telangana · B.Tech CSE 2019 · Unmarried
          </div>
          <div style={{ marginTop: 18, color: C.dim, fontSize: 11, fontFamily: urbanist }}>© 2025 Shivani Balivada · Built with ReactJS & Vite</div>
        </div>
      </FadeIn>
    </section>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ fontFamily: urbanist }}>
      <Nav />
      <Hero />
      <Skills />
      <Experience />
      <Portfolio />
      <Contact />
    </div>
  );
}

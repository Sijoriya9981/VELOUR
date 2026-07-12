import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Menu,
  Check,
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  Baby,
  Activity,
  ArrowRight,
  ArrowUpRight,
  Send,
  Quote,
  Smile,
  Syringe,
} from "lucide-react";
import "./style.css";
/* ------------------------------------------------------------------ */
/*  IMAGES                                                              */
/* ------------------------------------------------------------------ */
const IMG = {
  hero: "https://plus.unsplash.com/premium_photo-1764702360407-283c0bbef15d?fm=jpg&q=80&w=2400&auto=format&fit=crop",
  about1:
    "https://images.unsplash.com/photo-1704455306251-b4634215d98f?fm=jpg&q=80&w=1600&auto=format&fit=crop",
  about2:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  general:
    "https://images.unsplash.com/photo-1642844819197-5f5f21b89ff8?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  cosmetic:
    "https://images.unsplash.com/photo-1666887360742-d9280ba23bd7?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  ortho:
    "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  rootcanal:
    "https://plus.unsplash.com/premium_photo-1661607351258-e2c82f84534d?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  pediatric:
    "https://plus.unsplash.com/premium_photo-1661582284124-4b7a832cc5e5?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  implants:
    "https://images.unsplash.com/photo-1770321119305-f191c09c5801?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  clinicRoom:
    "https://images.unsplash.com/photo-1704455306925-1401c3012117?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  sink: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?fm=jpg&q=80&w=1200&auto=format&fit=crop",
  doctor1:
    "https://images.unsplash.com/photo-1606811842243-af7e16970c1f?fm=jpg&q=80&w=800&auto=format&fit=crop",
  doctor2:
    "https://images.unsplash.com/photo-1588776814546-daab30f310ce?fm=jpg&q=80&w=800&auto=format&fit=crop",
  doctor3:
    "https://images.unsplash.com/photo-1609207825181-52d3214556dd?fm=jpg&q=80&w=800&auto=format&fit=crop",
};

const GALLERY = [
  { src: IMG.about1, caption: "Consultation Suite" },
  { src: IMG.general, caption: "Operatory 01" },
  { src: IMG.hero, caption: "Reception & Lounge" },
  { src: IMG.clinicRoom, caption: "Advanced Imaging Room" },
  { src: IMG.about2, caption: "Clinic Corridor" },
  { src: IMG.sink, caption: "Sterilization Bay" },
  { src: IMG.cosmetic, caption: "Smile Design Studio" },
  { src: IMG.implants, caption: "Surgical Suite" },
];

const SERVICES = [
  {
    icon: Smile,
    title: "General & Preventive Dentistry",
    desc: "Routine exams, cleanings and cavity care that keep small problems from becoming big ones.",
    img: IMG.general,
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry & Smile Design",
    desc: "Veneers, bonding and whitening, planned around your face and how you actually smile.",
    img: IMG.cosmetic,
  },
  {
    icon: Activity,
    title: "Orthodontics — Braces & Aligners",
    desc: "Metal, ceramic and clear-aligner systems for children, teens and adults alike.",
    img: IMG.ortho,
  },
  {
    icon: Syringe,
    title: "Root Canal Treatment",
    desc: "Single-sitting, microscope-assisted endodontics designed to be as comfortable as it sounds.",
    img: IMG.rootcanal,
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    desc: "A gentle, unhurried first-visit experience built specifically for children.",
    img: IMG.pediatric,
  },
  {
    icon: ShieldCheck,
    title: "Dental Implants & Full-Mouth Rehab",
    desc: "Titanium and zirconia implants placed with 3D-guided precision for a lasting bite.",
    img: IMG.implants,
  },
];

const REVIEWS = [
  {
    name: "Ananya Sharma",
    role: "Root Canal Patient",
    rating: 5,
    text: "I'd put off a root canal for two years out of fear. The team walked me through every step and it was over before I knew it — genuinely painless.",
  },
  {
    name: "Rohit Verma",
    role: "Invisalign Patient",
    rating: 5,
    text: "Eighteen months of clear aligners and the check-ins were always on time, always unhurried. My bite has never felt this even.",
  },
  {
    name: "Priya Nair",
    role: "Parent of a 6-year-old",
    rating: 5,
    text: "My daughter used to cry at the mention of a dentist. She now asks when her next 'tooth check' is. That alone tells you everything.",
  },
  {
    name: "Karan Mehta",
    role: "Implant Patient",
    rating: 5,
    text: "Lost a molar in an accident and was dreading the process. The 3D scan meant I knew exactly what to expect before we even began.",
  },
  {
    name: "Simran Kaur",
    role: "Smile Design Patient",
    rating: 5,
    text: "They designed my veneers around photos of my own smile from years ago. It doesn't look 'done' — it looks like me, just restored.",
  },
];

const FAQS = [
  {
    q: "How do I book an appointment?",
    a: "Call the clinic directly, message us on WhatsApp, or use the contact form below with your preferred date and time — our front desk confirms every request within a few hours.",
  },
  {
    q: "Is dental treatment at your clinic painful?",
    a: "Most procedures, including root canals, are completed with modern local anaesthesia and are far more comfortable than their reputation suggests. We also offer sedation options for anxious patients.",
  },
  {
    q: "Do you treat dental emergencies?",
    a: "Yes. Call our emergency line and we hold same-day slots for broken teeth, severe pain, swelling and post-accident trauma.",
  },
  {
    q: "At what age should my child have their first dental visit?",
    a: "The general guideline is by their first birthday or within six months of the first tooth appearing — early visits are short, gentle and mostly about building comfort.",
  },
  {
    q: "What sterilization protocols do you follow?",
    a: "Every instrument is autoclaved between patients, single-use items are never reused, and our sterilization bay is inspected weekly against international infection-control standards.",
  },
  {
    q: "Do you offer payment plans or insurance support?",
    a: "We accept most major insurance providers and offer structured EMI plans for implants, orthodontics and full-mouth rehabilitation — ask our desk for the current options.",
  },
];

const PHONE_DISPLAY = "+91 98765 43210";
const PHONE_TEL = "tel:+919876543210";
const WHATSAPP_LINK =
  "https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20book%20a%20dental%20appointment.";
const ADDRESS = "12 MG Road, Near Rajwada, Indore, Madhya Pradesh 452001";
const MAP_EMBED =
  "https://www.google.com/maps?q=Rajwada,Indore,Madhya+Pradesh&output=embed";

/* ------------------------------------------------------------------ */
/*  HOOKS                                                               */
/* ------------------------------------------------------------------ */
function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.unobserve(el);
      }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView];
}

function useCountUp(end, inView, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * end));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);
  return value;
}

/* ------------------------------------------------------------------ */
/*  SMALL COMPONENTS                                                    */
/* ------------------------------------------------------------------ */
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function ArcDivider({ bg = "#F5F7F6", flip = false }) {
  return (
    <div
      className="arc-divider"
      style={{ transform: flip ? "scaleY(-1)" : "none" }}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "70px", display: "block" }}
      >
        <path
          d="M0,40 C 360,110 1080,-30 1440,40 L1440,100 L0,100 Z"
          fill={bg}
        />
      </svg>
    </div>
  );
}

function StatCounter({ end, suffix = "", label }) {
  const [ref, inView] = useInView();
  const val = useCountUp(end, inView);
  return (
    <div ref={ref} className="stat-item">
      <div className="stat-number">
        {val.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                 */
/* ------------------------------------------------------------------ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Gallery", "#gallery"],
    ["Reviews", "#reviews"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="nav-inner">
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
        >
          <span className="brand-mark">A</span>
          <span className="brand-text">
            <strong>AAKAR</strong>
            <em>Dental Multi-Speciality</em>
          </span>
        </a>

        <nav className="nav-links">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                go(href);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a href={PHONE_TEL} className="btn btn-ghost-nav">
            <Phone size={16} /> {PHONE_DISPLAY}
          </a>
        </div>

        <button
          className="nav-burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`nav-mobile ${open ? "nav-mobile--open" : ""}`}>
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              go(href);
            }}
          >
            {label}
          </a>
        ))}
        <a
          href={PHONE_TEL}
          className="btn btn-primary"
          style={{ marginTop: 8 }}
        >
          <Phone size={16} /> Call {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                                */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section id="home" className="hero">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${IMG.hero})` }}
      />
      <div className="hero-scrim" />
      <div className="hero-content">
        <Reveal>
          <span className="eyebrow eyebrow--light">
            <Sparkles size={14} /> 8 Specialities · One Address
          </span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="hero-title">
            Smiles, <em>engineered</em>
            <br />
            with precision.
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="hero-sub">
            Indore's multi-speciality dental clinic for everything from a
            routine cleaning to full-mouth rehabilitation — under one calm,
            unhurried roof.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="hero-actions">
            <a href={PHONE_TEL} className="btn btn-primary btn-lg">
              <Phone size={18} /> Book Appointment
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-lg"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>

      <div className="hero-stats">
        <StatCounter end={15} suffix="+" label="Years of Care" />
        <StatCounter end={24000} suffix="+" label="Smiles Treated" />
        <StatCounter end={8} label="Dental Specialities" />
        <StatCounter end={98} suffix="%" label="Patient Satisfaction" />
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                               */
/* ------------------------------------------------------------------ */
function About() {
  return (
    <section id="about" className="section section--dark">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-img-wrap">
            <img src={IMG.about1} alt="Consultation suite at Aakar Dental" />
          </div>
          <div className="about-img-wrap about-img-wrap--small">
            <img src={IMG.about2} alt="Clinic corridor at Aakar Dental" />
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <span className="eyebrow">About The Clinic</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              Fifteen years of treating
              <br />
              teeth like they matter.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="section-lead">
              Aakar Dental Multi-Speciality Clinic brings general dentistry,
              orthodontics, endodontics, implantology and pediatric care into a
              single building — so a full family's dental history lives in one
              chart, not five. Every room is sterilized between patients to
              international protocol, and every treatment plan is explained
              before it's ever started.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="feature-list">
              <div className="feature-item">
                <ShieldCheck size={20} />
                <div>
                  <strong>Hospital-grade sterilization</strong>
                  <span>
                    Autoclaved instruments, single-use consumables, zero
                    exceptions.
                  </span>
                </div>
              </div>
              <div className="feature-item">
                <Award size={20} />
                <div>
                  <strong>Specialist-led, not generalist-guessed</strong>
                  <span>
                    Each department is run by a dentist trained specifically in
                    it.
                  </span>
                </div>
              </div>
              <div className="feature-item">
                <Users size={20} />
                <div>
                  <strong>One record, every speciality</strong>
                  <span>
                    Your history follows you from cleaning to surgery,
                    seamlessly.
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div className="doctor-strip">
              <img src={IMG.doctor1} alt="Senior dentist" />
              <img src={IMG.doctor2} alt="Dental surgeon" />
              <img src={IMG.doctor3} alt="Orthodontist" />
              <span>12 specialists on our clinical panel</span>
            </div>
          </Reveal>
        </div>
      </div>
      <ArcDivider bg="#F5F7F6" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SERVICES                                                            */
/* ------------------------------------------------------------------ */
function ServiceCard({ s, i }) {
  const [hover, setHover] = useState(false);
  const Icon = s.icon;
  return (
    <Reveal delay={i * 90} className="service-card-wrap">
      <div
        className="service-card"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className="service-card-img"
          style={{ backgroundImage: `url(${s.img})`, opacity: hover ? 1 : 0 }}
        />
        <div
          className="service-card-scrim"
          style={{ opacity: hover ? 1 : 0 }}
        />
        <div className="service-card-body">
          <div className="service-icon">
            <Icon size={22} />
          </div>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <span className="service-link">
            Learn more <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Reveal>
  );
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">What We Treat</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              Eight specialities.
              <br />
              One appointment book.
            </h2>
          </Reveal>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <ServiceCard s={s} i={i} key={s.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  GALLERY                                                             */
/* ------------------------------------------------------------------ */
function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (active === null) return;
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % GALLERY.length);
      if (e.key === "ArrowLeft")
        setActive((a) => (a - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="gallery" className="section section--dark">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Inside The Clinic</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              A clinic built to feel
              <br />
              nothing like one.
            </h2>
          </Reveal>
        </div>

        <div className="gallery-grid">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.src + i}
              delay={(i % 4) * 80}
              className={`gallery-item gi-${i % 6}`}
            >
              <button className="gallery-btn" onClick={() => setActive(i)}>
                <img src={g.src} alt={g.caption} loading="lazy" />
                <span className="gallery-caption">{g.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <ArcDivider bg="#F5F7F6" flip />

      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)}>
            <X size={24} />
          </button>
          <button
            className="lightbox-nav lightbox-nav--left"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a - 1 + GALLERY.length) % GALLERY.length);
            }}
          >
            <ChevronLeft size={26} />
          </button>
          <img
            src={GALLERY[active].src}
            alt={GALLERY[active].caption}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-nav lightbox-nav--right"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a + 1) % GALLERY.length);
            }}
          >
            <ChevronRight size={26} />
          </button>
          <span className="lightbox-caption">{GALLERY[active].caption}</span>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  REVIEWS                                                             */
/* ------------------------------------------------------------------ */
function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 5000);
    return () => clearInterval(id);
  }, [paused]);

  const r = REVIEWS[i];

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Patient Stories</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              Twenty-four thousand smiles.
              <br />A few of their stories.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div
            className="review-card"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Quote className="review-quote-icon" size={36} />
            <div className="review-stars">
              {Array.from({ length: r.rating }).map((_, k) => (
                <Star key={k} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="review-text">{r.text}</p>
            <div className="review-author">
              <span className="review-avatar">
                {r.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
              </div>
            </div>

            <div className="review-controls">
              <button
                onClick={() =>
                  setI((v) => (v - 1 + REVIEWS.length) % REVIEWS.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <div className="review-dots">
                {REVIEWS.map((_, d) => (
                  <span
                    key={d}
                    className={d === i ? "dot dot--active" : "dot"}
                    onClick={() => setI(d)}
                  />
                ))}
              </div>
              <button onClick={() => setI((v) => (v + 1) % REVIEWS.length)}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                 */
/* ------------------------------------------------------------------ */
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section section--dark">
      <div className="container faq-grid">
        <div>
          <Reveal>
            <span className="eyebrow">Good To Know</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              Frequently asked
              <br />
              before the first visit.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="section-lead">
              Can't find your question here? Message us on WhatsApp and our
              front desk will answer within the hour.
            </p>
          </Reveal>
        </div>

        <div className="faq-list">
          {FAQS.map((f, idx) => (
            <Reveal delay={idx * 60} key={f.q}>
              <div
                className={`faq-item ${open === idx ? "faq-item--open" : ""}`}
              >
                <button
                  className="faq-q"
                  onClick={() => setOpen(open === idx ? -1 : idx)}
                >
                  {f.q}
                  <ChevronDown size={18} className="faq-chevron" />
                </button>
                <div className="faq-a-wrap">
                  <p className="faq-a">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <ArcDivider bg="#F5F7F6" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  INSTANT CONTACT — WHATSAPP + CALL                                   */
/* ------------------------------------------------------------------ */
function InstantContact() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Talk To Us Now</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-title">
              No forms. No hold music.
              <br />
              Just a real reply.
            </h2>
          </Reveal>
        </div>

        <div className="instant-grid">
          <Reveal id="whatsapp" className="instant-card instant-card--whatsapp">
            <MessageCircle size={30} />
            <h3>WhatsApp Us</h3>
            <p>
              Send symptoms, X-rays or a quick question — we typically reply
              within minutes during clinic hours.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Start Chat <ArrowRight size={16} />
            </a>
          </Reveal>

          <Reveal
            delay={120}
            id="call"
            className="instant-card instant-card--call"
          >
            <Phone size={30} />
            <h3>Call The Clinic</h3>
            <p>
              Speak directly with our front desk to book, reschedule, or flag a
              dental emergency.
            </p>
            <a href={PHONE_TEL} className="btn btn-outline">
              {PHONE_DISPLAY} <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  MAP                                                                 */
/* ------------------------------------------------------------------ */
function MapSection() {
  return (
    <section id="map" className="section section--dark">
      <div className="container map-grid">
        <Reveal className="map-info">
          <span className="eyebrow">Find Us</span>
          <h2 className="section-title">
            Right off Rajwada,
            <br />
            easy to reach, easier to park.
          </h2>
          <div className="map-detail">
            <MapPin size={18} />
            <span>{ADDRESS}</span>
          </div>
          <div className="map-detail">
            <Clock size={18} />
            <span>Mon – Sat, 9:00 AM – 8:00 PM · Sun by appointment</span>
          </div>
          <div className="map-detail">
            <Phone size={18} />
            <span>{PHONE_DISPLAY}</span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Rajwada+Indore"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
            style={{ marginTop: 20 }}
          >
            Get Directions <ArrowUpRight size={16} />
          </a>
        </Reveal>
        <Reveal delay={150} className="map-frame">
          <iframe
            title="Clinic location map"
            src={MAP_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
      <ArcDivider bg="#F5F7F6" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT FORM                                                        */
/* ------------------------------------------------------------------ */
function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "General Checkup",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Please share your name.";
    if (!/^[0-9+\s-]{7,15}$/.test(form.phone.trim()))
      errs.phone = "Enter a valid phone number.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: "", phone: "", service: "General Checkup", message: "" });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <Reveal>
          <span className="eyebrow">Book A Visit</span>
          <h2 className="section-title">
            Tell us what's bothering you.
            <br />
            We'll take it from there.
          </h2>
          <p className="section-lead">
            Fill this in and our front desk will call within the same working
            day to confirm your slot with the right specialist.
          </p>
        </Reveal>

        <Reveal delay={150} className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <Check size={28} />
              <h3>Request received</h3>
              <p>
                Thank you — our team will call you shortly to confirm your
                appointment.
              </p>
              <button
                className="btn btn-outline"
                onClick={() => setSent(false)}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="form-row">
                <label>
                  Full name
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <span className="form-error">{errors.name}</span>
                  )}
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+91 90000 00000"
                  />
                  {errors.phone && (
                    <span className="form-error">{errors.phone}</span>
                  )}
                </label>
              </div>

              <label>
                Speciality required
                <select
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                >
                  {[
                    "General Checkup",
                    "Cosmetic Dentistry",
                    "Orthodontics",
                    "Root Canal",
                    "Dental Implants",
                    "Pediatric Dentistry",
                  ].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Message <span className="optional">(optional)</span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Briefly describe your concern or preferred time"
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: "100%", justifyContent: "center" }}
              >
                <Send size={17} /> Request Appointment
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER + FLOATING BUTTONS                                           */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand--footer">
            <span className="brand-mark">A</span>
            <span className="brand-text">
              <strong>AAKAR</strong>
              <em>Dental Multi-Speciality</em>
            </span>
          </div>
          <p>
            Eight specialities, one calm clinic, right in the heart of Indore.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
        </div>

        <div>
          <h4>Contact</h4>
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            WhatsApp Us
          </a>
          <span>{ADDRESS}</span>
        </div>

        <div>
          <h4>Hours</h4>
          <span>Mon – Sat · 9:00 AM – 8:00 PM</span>
          <span>Sunday · By appointment</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Aakar Dental Multi-Speciality Clinic. All
          rights reserved.
        </span>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  return (
    <div className="floating-btns">
      <a
        href={PHONE_TEL}
        className="fab fab--call"
        aria-label="Call the clinic"
      >
        <span className="fab-pulse" />
        <Phone size={22} />
      </a>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="fab fab--whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <span className="fab-pulse fab-pulse--wa" />
        <MessageCircle size={24} />
      </a>
    </div>
  );
}

export default function Dentist() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="dental-site">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <FAQ />
      <InstantContact />
      <MapSection />
      <ContactForm />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

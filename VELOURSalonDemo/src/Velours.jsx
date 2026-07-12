import React, { useState, useEffect, useRef, useCallback } from "react";
import "../src/styles.css";
/* =========================================================================
   VELOUR — Salon & Spa
   A single-file React website: Home, About, Services, Gallery, Google Map,
   WhatsApp Button, Call Button, Contact Form, Reviews, FAQ.
   ========================================================================= */

const PHONE_DISPLAY = "+91 98765 43210";
const PHONE_TEL = "+919876543210";
const WHATSAPP_NUMBER = "919876543210";
const EMAIL = "hello@veloursalon.in";
const ADDRESS = "12 Sapphire Arcade, Vijay Nagar, Indore, MP 452010";

const IMG = {
  hero: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=2000&q=80",
  about:
    "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&w=1400&q=80",
  hair: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=1200&q=80",
  color:
    "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80",
  bridal:
    "https://images.unsplash.com/photo-1675034743339-0b0747047727?auto=format&fit=crop&w=1200&q=80",
  facial:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80",
  nails:
    "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80",
  spa: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
  g1: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  g2: "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&w=1200&q=80",
  g3: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
  g4: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=80",
  g5: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
  g6: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=1200&q=80",
  g7: "https://images.unsplash.com/photo-1675034743339-0b0747047727?auto=format&fit=crop&w=1200&q=80",
  g8: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80",
};

/* ---------------------------- useInView hook ---------------------------- */
function useInView(threshold = 0.18) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ------------------------------ Gold Divider ----------------------------- */
function GoldDivider({ align = "left", width = 90 }) {
  const [ref, inView] = useInView(0.4);
  return (
    <svg
      ref={ref}
      className="gold-divider"
      style={{ alignSelf: align === "center" ? "center" : "flex-start" }}
      width={width}
      height="10"
      viewBox={`0 0 ${width} 10`}
    >
      <path
        d={`M2 5 Q ${width / 2} -3, ${width - 2} 5`}
        stroke="var(--gold)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        style={{
          strokeDasharray: width + 20,
          strokeDashoffset: inView ? 0 : width + 20,
          transition: "stroke-dashoffset 1.1s cubic-bezier(.16,.84,.44,1)",
        }}
      />
    </svg>
  );
}

/* ------------------------------- Reveal wrap ------------------------------ */
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView(0.15);
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------- Icons --------------------------------- */
const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 32 32" width="26" height="26" {...props}>
    <path
      fill="currentColor"
      d="M16.04 3C9.4 3 4 8.37 4 14.98c0 2.2.6 4.27 1.63 6.06L4 29l8.2-2.16a12.9 12.9 0 0 0 3.84.58h.01c6.63 0 12.03-5.37 12.03-11.98C28.08 8.37 22.68 3 16.04 3Zm0 21.9c-1.24 0-2.46-.32-3.53-.94l-.25-.15-4.87 1.28 1.3-4.75-.17-.26a9.9 9.9 0 0 1-1.53-5.1c0-5.47 4.47-9.92 9.98-9.92 5.5 0 9.97 4.45 9.97 9.92s-4.47 9.92-9.9 9.92Zm5.46-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.24-.46-2.36-1.46-.87-.77-1.46-1.73-1.63-2.03-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
    />
  </svg>
);
const CallIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...props}>
    <path
      fill="currentColor"
      d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
    />
  </svg>
);
const StarIcon = ({ filled = true }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" style={{ marginRight: 2 }}>
    <path
      fill={filled ? "var(--gold)" : "rgba(201,162,76,0.25)"}
      d="M10 1.5l2.6 5.4 5.9.7-4.4 4.1 1.2 5.9L10 14.9l-5.3 2.7 1.2-5.9-4.4-4.1 5.9-.7L10 1.5Z"
    />
  </svg>
);
const ChevronIcon = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    style={{
      transform: open ? "rotate(45deg)" : "rotate(0deg)",
      transition: "transform .35s cubic-bezier(.16,.84,.44,1)",
    }}
  >
    <path fill="currentColor" d="M11 5h2v14h-2z" />
    <path fill="currentColor" d="M5 11h14v2H5z" />
  </svg>
);
const ArrowIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...props}>
    <path
      fill="currentColor"
      d="M5 12h13M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ================================ NAVBAR ================================ */
function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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
    ["Visit", "#map"],
    ["Contact", "#contact"],
  ];

  const go = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
      <div className="nav-inner">
        <a href="#home" className="brand" onClick={(e) => go(e, "#home")}>
          VELOUR
        </a>
        <nav className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={(e) => go(e, href)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="btn btn-gold nav-cta"
          onClick={(e) => go(e, "#contact")}
        >
          Book Now
        </a>
        <button
          className={`burger ${menuOpen ? "burger-open" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={(e) => go(e, href)}>
            {label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-gold"
          onClick={(e) => go(e, "#contact")}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}

/* ================================ HERO =================================== */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  const glowRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  const onMove = (e) => {
    const el = heroRef.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    const r = el.getBoundingClientRect();
    glow.style.left = `${e.clientX - r.left}px`;
    glow.style.top = `${e.clientY - r.top}px`;
    glow.style.opacity = 1;
  };
  const onLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = 0;
  };

  const words = "Where Beauty Meets Craft.".split(" ");

  return (
    <section
      id="home"
      className="hero"
      ref={heroRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="hero-glow" ref={glowRef} />
      <div className={`hero-bg ${loaded ? "hero-bg-in" : ""}`}>
        <img src={IMG.hero} alt="Velour salon interior" />
        <div className="hero-scrim" />
      </div>

      <div className="hero-content">
        <p className={`eyebrow ${loaded ? "fade-up in" : "fade-up"}`}>
          Velour Salon &amp; Spa · Indore
        </p>
        <h1 className="hero-title">
          {words.map((w, i) => (
            <span className="word-wrap" key={i}>
              <span
                className={`word ${loaded ? "word-in" : ""}`}
                style={{ transitionDelay: `${220 + i * 110}ms` }}
              >
                {w}
              </span>
            </span>
          ))}
        </h1>
        <p
          className={`hero-sub fade-up ${loaded ? "in" : ""}`}
          style={{ transitionDelay: "620ms" }}
        >
          An atelier for hair, skin and self. Precision styling, quiet luxury
          and rituals designed around you.
        </p>
        <div
          className={`hero-cta fade-up ${loaded ? "in" : ""}`}
          style={{ transitionDelay: "760ms" }}
        >
          <a
            href="#contact"
            className="btn btn-gold"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book an Appointment
          </a>
          <a
            href="#services"
            className="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Services <ArrowIcon />
          </a>
        </div>
      </div>

      <div className="scroll-cue">
        <span>Scroll</span>
        <div className="scroll-line">
          <div className="scroll-dot" />
        </div>
      </div>
    </section>
  );
}

/* ================================ ABOUT =================================== */
function About() {
  const stats = [
    { n: 14, suffix: "+", label: "Years of Craft" },
    { n: 8200, suffix: "+", label: "Clients Styled" },
    { n: 22, suffix: "", label: "Master Stylists" },
    { n: 4.9, suffix: "", label: "Average Rating", decimal: true },
  ];
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <Reveal className="about-image-wrap">
          <img
            src={IMG.about}
            alt="Velour studio interior"
            className="about-image"
          />
          <div className="about-image-frame" />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">Our Story</p>
          <h2 className="h2">Fourteen years of quiet mastery.</h2>
          <GoldDivider />
          <p className="body-text">
            Velour opened in 2011 with a simple belief: beauty work is craft,
            not trend. Every stylist here trains for years before touching a
            client chair — in colour theory, in cut architecture, in the quieter
            skill of listening to what someone actually wants.
          </p>
          <p className="body-text">
            We work with a small number of clients each day, by design. No
            rushed appointments, no upselling — just unhurried rituals, premium
            products, and a studio built to feel like an exhale.
          </p>
          <StatsRow stats={stats} />
        </Reveal>
      </div>
    </section>
  );
}

function useCountUp(target, active, decimal) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf;
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);
  return decimal ? val.toFixed(1) : Math.round(val).toLocaleString();
}

function StatItem({ s, active }) {
  const val = useCountUp(s.n, active, s.decimal);
  return (
    <div className="stat">
      <div className="stat-num">
        {val}
        {s.suffix}
      </div>
      <div className="stat-label">{s.label}</div>
    </div>
  );
}

function StatsRow({ stats }) {
  const [ref, inView] = useInView(0.4);
  return (
    <div className="stats-row" ref={ref}>
      {stats.map((s) => (
        <StatItem s={s} active={inView} key={s.label} />
      ))}
    </div>
  );
}

/* =============================== SERVICES ================================ */
function Services() {
  const items = [
    {
      img: IMG.hair,
      title: "Hair Styling & Cutting",
      desc: "Precision cuts, blow-dry artistry, texture work.",
      price: "From ₹899",
    },
    {
      img: IMG.color,
      title: "Colour & Balayage",
      desc: "Dimensional colour, glossing, corrective work.",
      price: "From ₹2,499",
    },
    {
      img: IMG.bridal,
      title: "Bridal & Makeup",
      desc: "Trial to wedding-day artistry, on-site available.",
      price: "From ₹7,999",
    },
    {
      img: IMG.facial,
      title: "Facial & Skin Therapy",
      desc: "Deep-cleanse to radiance and anti-ageing rituals.",
      price: "From ₹1,499",
    },
    {
      img: IMG.nails,
      title: "Nail Studio",
      desc: "Manicure, pedicure, gel extensions and nail art.",
      price: "From ₹699",
    },
    {
      img: IMG.spa,
      title: "Spa & Body Rituals",
      desc: "Massage therapy, body polish, calm treatments.",
      price: "From ₹2,199",
    },
  ];
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">What We Do</p>
          <h2 className="h2">Services, done properly.</h2>
          <GoldDivider align="center" />
        </Reveal>
        <div className="services-grid">
          {items.map((it, i) => (
            <Reveal delay={i * 90} key={it.title}>
              <article className="service-card">
                <div className="service-img-wrap">
                  <img src={it.img} alt={it.title} loading="lazy" />
                  <div className="service-overlay" />
                </div>
                <div className="service-body">
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                  <div className="service-foot">
                    <span className="service-price">{it.price}</span>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector("#contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Book <ArrowIcon />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== GALLERY ================================= */
function Gallery() {
  const trackRef = useRef(null);
  const items = [
    { img: IMG.g1, cap: "The Studio" },
    { img: IMG.g2, cap: "Precision Cutting" },
    { img: IMG.g3, cap: "Colour Bar" },
    { img: IMG.g4, cap: "The Finish" },
    { img: IMG.g5, cap: "Detail Work" },
    { img: IMG.g6, cap: "The Chair" },
    { img: IMG.g7, cap: "Bridal Morning" },
    { img: IMG.g8, cap: "Golden Hour" },
  ];
  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <Reveal className="section-head section-head-row">
          <div>
            <p className="eyebrow">Inside Velour</p>
            <h2 className="h2">A studio built for stillness.</h2>
            <GoldDivider />
          </div>
          <div className="gallery-arrows">
            <button onClick={() => scrollBy(-1)} aria-label="Scroll left">
              <ArrowIcon style={{ transform: "rotate(180deg)" }} />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="Scroll right">
              <ArrowIcon />
            </button>
          </div>
        </Reveal>
      </div>
      <div className="gallery-track" ref={trackRef}>
        {items.map((it, i) => (
          <div className="gallery-item" key={i}>
            <img src={it.img} alt={it.cap} loading="lazy" />
            <div className="gallery-cap">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <p>{it.cap}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =============================== REVIEWS ================================= */
function Reviews() {
  const data = [
    {
      name: "Ananya Rathore",
      role: "Colour & Cut",
      quote:
        "The most unhurried salon experience I've had in Indore. My colourist actually listened before touching a single strand.",
    },
    {
      name: "Priya Malhotra",
      role: "Bridal Package",
      quote:
        "Booked the bridal package for my wedding — three trials, zero stress, and I felt completely like myself on the day.",
    },
    {
      name: "Kabir Seth",
      role: "Hair Styling",
      quote:
        "Finally a place that treats men's grooming with the same care as everything else. Consistent, precise, no small talk pressure.",
    },
    {
      name: "Ritika Chandani",
      role: "Facial Therapy",
      quote:
        "My skin has genuinely changed after four sessions. The therapists explain exactly what they're doing and why.",
    },
    {
      name: "Devika Oberoi",
      role: "Spa & Nails",
      quote:
        "It's the small things — warm towels, no rushing, the studio actually smells calm. Worth every rupee.",
    },
  ];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % data.length), 5000);
    return () => clearInterval(t);
  }, [paused, data.length]);

  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Client Words</p>
          <h2 className="h2">Loved, one appointment at a time.</h2>
          <GoldDivider align="center" />
        </Reveal>

        <div
          className="testimonial-wrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {data.map((d, i) => (
            <div
              key={d.name}
              className={`testimonial ${i === idx ? "testimonial-active" : ""}`}
            >
              <div className="stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} />
                ))}
              </div>
              <p className="testimonial-quote">"{d.quote}"</p>
              <p className="testimonial-name">{d.name}</p>
              <p className="testimonial-role">{d.role}</p>
            </div>
          ))}
          <div className="testimonial-dots">
            {data.map((_, i) => (
              <button
                key={i}
                className={i === idx ? "dot dot-active" : "dot"}
                onClick={() => setIdx(i)}
                aria-label={`Show review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================== FAQ =================================== */
function FAQ() {
  const items = [
    {
      q: "How do I book an appointment?",
      a: "Use the contact form below, message us on WhatsApp, or simply call the studio. We'll confirm your slot within a few hours.",
    },
    {
      q: "Do you accept walk-ins?",
      a: "We prioritise booked appointments to keep each visit unhurried, but we're happy to fit walk-ins in when a chair is free — call ahead and we'll check.",
    },
    {
      q: "What products do you use?",
      a: "We work with premium, salon-professional haircare, colour and skincare lines, chosen for results rather than brand names. Ask your stylist for specifics.",
    },
    {
      q: "What is your cancellation policy?",
      a: "We ask for at least 4 hours' notice so we can offer the slot to someone else. Late cancellations for bridal packages have a separate policy — we'll explain at booking.",
    },
    {
      q: "Do you offer home service?",
      a: "Bridal and event styling can be arranged on-site for an additional fee, depending on your location within Indore. Ask us when you enquire.",
    },
    {
      q: "What payment methods do you accept?",
      a: "Cash, all major cards, and UPI are accepted at the studio.",
    },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section faq">
      <div className="container faq-grid">
        <Reveal>
          <p className="eyebrow">Good to Know</p>
          <h2 className="h2">Frequently asked.</h2>
          <GoldDivider />
          <p className="body-text">
            Can't find your answer here? Reach out directly — we reply fast over
            WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="faq-list">
            {items.map((it, i) => (
              <div className="faq-item" key={it.q}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{it.q}</span>
                  <ChevronIcon open={open === i} />
                </button>
                <div className={`faq-a-wrap ${open === i ? "faq-a-open" : ""}`}>
                  <p className="faq-a">{it.a}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================ GOOGLE MAP ============================== */
function MapSection() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    "Vijay Nagar, Indore, Madhya Pradesh",
  )}&output=embed`;
  return (
    <section id="map" className="section map-section">
      <div className="container map-grid">
        <Reveal className="map-info">
          <p className="eyebrow">Visit the Studio</p>
          <h2 className="h2">Find us in Vijay Nagar.</h2>
          <GoldDivider />
          <ul className="info-list">
            <li>
              <strong>Address</strong>
              <span>{ADDRESS}</span>
            </li>
            <li>
              <strong>Hours</strong>
              <span>Mon–Sat, 10:00 AM – 8:00 PM</span>
              <span>Sunday, 11:00 AM – 6:00 PM</span>
            </li>
            <li>
              <strong>Phone</strong>
              <span>{PHONE_DISPLAY}</span>
            </li>
            <li>
              <strong>Email</strong>
              <span>{EMAIL}</span>
            </li>
          </ul>
          <a
            className="btn btn-gold"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </Reveal>
        <Reveal delay={120} className="map-embed-wrap">
          <iframe
            title="Velour Salon location"
            src={mapSrc}
            className="map-embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* =============================== CONTACT FORM ============================= */
function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Hair Styling & Cutting",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (!/^[0-9+\s-]{7,15}$/.test(form.phone.trim()))
      err.phone = "Enter a valid phone number.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Enter a valid email.";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <div className="check-circle">✓</div>
        <h3>Thank you, {form.name.split(" ")[0]}.</h3>
        <p>
          Your request has been noted. Our front desk will confirm your
          appointment over phone or WhatsApp shortly.
        </p>
        <button className="btn btn-ghost" onClick={() => setSubmitted(false)}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label>Full name</label>
          <input
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label>Phone number</label>
          <input
            value={form.phone}
            onChange={update("phone")}
            placeholder="+91 90000 00000"
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label>Email (optional)</label>
          <input
            value={form.email}
            onChange={update("email")}
            placeholder="you@email.com"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="field">
          <label>Preferred date</label>
          <input type="date" value={form.date} onChange={update("date")} />
        </div>
      </div>
      <div className="field">
        <label>Service</label>
        <select value={form.service} onChange={update("service")}>
          <option>Hair Styling & Cutting</option>
          <option>Colour & Balayage</option>
          <option>Bridal & Makeup</option>
          <option>Facial & Skin Therapy</option>
          <option>Nail Studio</option>
          <option>Spa & Body Rituals</option>
        </select>
      </div>
      <div className="field">
        <label>Message (optional)</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Anything we should know?"
        />
      </div>
      <button className="btn btn-gold form-submit" type="submit">
        Request Appointment
      </button>
    </form>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Get In Touch</p>
          <h2 className="h2">Let's find your slot.</h2>
          <GoldDivider />
          <p className="body-text">
            Fill the form and our desk will confirm within a few hours — or
            reach us instantly on WhatsApp or by phone.
          </p>
          <div className="contact-quick">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="quick-btn"
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
            <a href={`tel:${PHONE_TEL}`} className="quick-btn">
              <CallIcon /> Call the Studio
            </a>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

/* ================================= FOOTER ================================= */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">VELOUR</div>
          <p className="footer-tag">Beauty, refined. Since 2011.</p>
        </div>
        <div>
          <h4>Studio</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
          <a href="#map">Visit</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h4>Contact</h4>
          <p>{ADDRESS}</p>
          <p>{PHONE_DISPLAY}</p>
          <p>{EMAIL}</p>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>
          © {new Date().getFullYear()} Velour Salon & Spa. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

/* ============================ FLOATING BUTTONS ============================ */
function FloatingButtons() {
  return (
    <div className="floating-stack">
      <a
        className="fab fab-call"
        href={`tel:${PHONE_TEL}`}
        aria-label="Call the salon"
        title="Call us"
      >
        <CallIcon />
      </a>
      <a
        className="fab fab-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          "Hi Velour! I'd like to book an appointment.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp us"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}

/* ================================== STYLES ================================= */

// ================================= MAIN APP =================================

export default function Velours() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="velour-root">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <FAQ />
      <MapSection />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

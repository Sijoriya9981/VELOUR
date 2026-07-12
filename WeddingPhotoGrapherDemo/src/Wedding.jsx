import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Calendar,
  Clock,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Film,
  Plane,
  BookOpen,
  Users,
  Award,
  Quote,
  Check,
  Heart,
  Aperture,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
/* ============================================================
   IMAGE HELPER — Unsplash CDN with a resilient fallback so the
   layout never breaks even if a specific photo id changes.
   ============================================================ */
const unsplash = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const withFallback = (seed) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = `https://picsum.photos/seed/${seed}/1600/2000`;
};

const IMAGES = {
  hero: "photo-1606800052052-a08af7148866",
  heroAlt: "photo-1465495976277-4387d4b0b4c6",
  aboutMain: "photo-1583939003579-730e3918a45a",
  aboutSmall: "photo-1519741497674-611481863552",
  svc1: "photo-1519225421980-715cb0215aed",
  svc2: "photo-1518199266791-5375a83190b7",
  svc3: "photo-1465495976277-4387d4b0b4c6",
  svc4: "photo-1511285560929-80b456fea0bc",
  svc5: "photo-1520854221256-17451cc331bf",
  svc6: "photo-1522673607200-164d1b6ce486",
  gal1: "photo-1606216794074-735e91aa2c92",
  gal2: "photo-1544078751-58fee2d8a03b",
  gal3: "photo-1487700160041-babef9c3cb55",
  gal4: "photo-1583939411023-030d5a3b7c65",
  gal5: "photo-1519167758481-83f550bb49b3",
  gal6: "photo-1550005809-91ad75fb315f",
  gal7: "photo-1470309864661-68328b2cd0a5",
  gal8: "photo-1537633552985-df8429e8048b",
  gal9: "photo-1594736797933-d0f06ba21b8d",
  gal10: "photo-1519225421980-715cb0215aed",
  gal11: "photo-1606800052052-a08af7148866",
  gal12: "photo-1522673607200-164d1b6ce486",
  process: "photo-1519167758481-83f550bb49b3",
  bookingSide: "photo-1550005809-91ad75fb315f",
  ct1: "photo-1494790108377-be9c29b29330",
  ct2: "photo-1500648767791-00dcc994a43e",
  ct3: "photo-1544005313-94ddf0286df2",
  ct4: "photo-1580489944761-15a19d654956",
  ct5: "photo-1552058544-f2b08422138a",
};

/* ============================================================
   SCROLL REVEAL HOOK
   ============================================================ */
function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15, ...options },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ============================================================
   DATA
   ============================================================ */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Camera,
    title: "Wedding Day Coverage",
    desc: "Full-day candid & traditional documentation, from getting-ready to the last dance floor.",
    img: IMAGES.svc1,
  },
  {
    icon: Heart,
    title: "Pre-Wedding & Engagement",
    desc: "A story-led shoot at a location that means something to the two of you, before the big day.",
    img: IMAGES.svc2,
  },
  {
    icon: Plane,
    title: "Destination Weddings",
    desc: "We travel anywhere your celebration takes us — styled and lit for the landscape.",
    img: IMAGES.svc3,
  },
  {
    icon: Film,
    title: "Cinematic Wedding Films",
    desc: "Short films and full-length documentaries, scored to the real sound of your day.",
    img: IMAGES.svc4,
  },
  {
    icon: Aperture,
    title: "Drone & Aerial Coverage",
    desc: "Sweeping aerial shots of venues, baraats, and outdoor ceremonies.",
    img: IMAGES.svc5,
  },
  {
    icon: BookOpen,
    title: "Albums & Fine Art Prints",
    desc: "Hand-bound albums and archival prints, designed and sequenced frame by frame.",
    img: IMAGES.svc6,
  },
];

const PROCESS = [
  {
    n: "01",
    title: "Consultation",
    desc: "A free call or coffee meeting to understand your story, your people, and your date.",
  },
  {
    n: "02",
    title: "Planning",
    desc: "Timeline, shot list, venue scouting and second-shooter coordination, sorted in advance.",
  },
  {
    n: "03",
    title: "Wedding Day",
    desc: "We shoot quietly and candidly, blending into the day rather than directing it.",
  },
  {
    n: "04",
    title: "Editing",
    desc: "A hand-graded, 4–6 week edit — every frame color-balanced and curated, never batch-filtered.",
  },
  {
    n: "05",
    title: "Delivery",
    desc: "An online gallery, a USB in a keepsake box, and album proofs ready for your approval.",
  },
];

const GALLERY_ITEMS = [
  { img: IMAGES.gal1, cat: "Candid", caption: "Riya & Kunal — Udaipur" },
  { img: IMAGES.gal2, cat: "Traditional", caption: "Mandap Details — Jaipur" },
  { img: IMAGES.gal3, cat: "Couple", caption: "Ananya & Dev — Goa" },
  {
    img: IMAGES.gal4,
    cat: "Destination",
    caption: "Sara & Ibrahim — Santorini",
  },
  { img: IMAGES.gal5, cat: "Candid", caption: "First Look — Mumbai" },
  { img: IMAGES.gal6, cat: "Traditional", caption: "Baraat — Delhi" },
  { img: IMAGES.gal7, cat: "Couple", caption: "Meher & Aarav — Alibaug" },
  { img: IMAGES.gal8, cat: "Destination", caption: "Tara & Noah — Bali" },
  { img: IMAGES.gal9, cat: "Candid", caption: "Reception Night — Pune" },
  { img: IMAGES.gal10, cat: "Couple", caption: "Simran & Rohan — Shimla" },
  { img: IMAGES.gal11, cat: "Traditional", caption: "Pheras — Lucknow" },
  { img: IMAGES.gal12, cat: "Destination", caption: "Layla & Zayn — Amalfi" },
];
const GALLERY_FILTERS = [
  "All",
  "Candid",
  "Couple",
  "Traditional",
  "Destination",
];

const TESTIMONIALS = [
  {
    name: "Riya & Kunal Mehta",
    place: "Udaipur, India",
    quote:
      "We didn't feel photographed, we felt witnessed. Every frame from our wedding still makes us cry a little — in the best way.",
    img: IMAGES.ct1,
  },
  {
    name: "Sara & Ibrahim Khan",
    place: "Santorini, Greece",
    quote:
      "Lumen & Vow flew out to Santorini and treated our small destination wedding like it was the only one that mattered.",
    img: IMAGES.ct2,
  },
  {
    name: "Ananya & Dev Rao",
    place: "Goa, India",
    quote:
      "The candid shots are unreal — nobody even noticed the camera. Our families still ask who took these photos.",
    img: IMAGES.ct3,
  },
  {
    name: "Tara & Noah Williams",
    place: "Bali, Indonesia",
    quote:
      "From the first call to the final album, everything felt personal, calm, and completely in safe hands.",
    img: IMAGES.ct4,
  },
  {
    name: "Simran & Rohan Kapoor",
    place: "Shimla, India",
    quote:
      "The cinematic film they made of our wedding is the single best gift we've given ourselves. Worth every rupee.",
    img: IMAGES.ct5,
  },
];

const FAQS = [
  {
    q: "How far in advance should we book you?",
    a: "We take on twenty weddings a year, so most couples reach out 8–14 months ahead, especially for peak season (October–February) and destination dates. If your date is sooner, still reach out — we occasionally have openings.",
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Always. We've shot weddings across India as well as in Bali, Santorini, Dubai and Italy. Travel and stay are quoted transparently and added to your package as a separate line item.",
  },
  {
    q: "What's included in your packages?",
    a: "Every package includes two photographers, a private online gallery, and full-resolution edited images. Films, drone coverage, albums and second-day (sangeet/reception) coverage can be added based on your needs.",
  },
  {
    q: "How long until we receive our photos?",
    a: "A curated sneak-peek gallery arrives within 72 hours. Your fully edited gallery is delivered in 4–6 weeks, and albums are designed and shipped within 8–10 weeks of your final approval.",
  },
  {
    q: "Do you offer both photography and videography?",
    a: "Yes — our in-house film team works alongside our photographers so both teams shoot the same moments without ever getting in each other's frame.",
  },
  {
    q: "What happens if it rains or the weather changes?",
    a: "We always scout an indoor backup and build weather buffers into the day's timeline. In our experience, a little unplanned rain often makes for the most memorable frames.",
  },
  {
    q: "What is the booking deposit and cancellation policy?",
    a: "A 25% deposit secures your date on our calendar. It's fully transferable to a new date with 60 days' notice, and our full policy is shared in your booking agreement before you pay anything.",
  },
];

const PACKAGES = [
  "Silver — Single Day",
  "Gold — Wedding + Reception",
  "Platinum — Full Celebration",
  "Custom / Not Sure Yet",
];
const EVENT_TYPES = [
  "Wedding Day",
  "Pre-Wedding / Engagement",
  "Destination Wedding",
  "Reception Only",
  "Other",
];

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
      <div className="nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-script">Lumen &amp; Vow</span>
          <span className="brand-sub">WEDDING PHOTOGRAPHY</span>
        </a>

        <nav className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a href="#booking" className="btn btn-gold btn-sm">
            Book Now
          </a>
        </div>

        <button
          className="nav-burger"
          aria-label="Open menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`nav-mobile ${open ? "nav-mobile-open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="#booking"
          className="btn btn-gold"
          onClick={() => setOpen(false)}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setOffset(window.scrollY);
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="hero">
      <div
        className="hero-media"
        style={{ transform: `translateY(${offset * 0.35}px) scale(1.15)` }}
      >
        <img
          src={unsplash(IMAGES.hero, 2000)}
          onError={withFallback("hero")}
          alt="Bride and groom at golden hour"
        />
      </div>
      <div className="hero-scrim" />

      <div className="hero-content">
        <Reveal className="eyebrow eyebrow-light">
          WEDDING PHOTOGRAPHY &amp; FILMS · SINCE 2014
        </Reveal>
        <Reveal as="h1" delay={100} className="hero-title">
          Every Vow Deserves
          <br />
          <em>a Beautiful Witness.</em>
        </Reveal>
        <Reveal delay={220} className="hero-sub">
          We're Lumen &amp; Vow — a husband-and-wife studio capturing candid
          emotion, golden light, and the quiet in-between moments of your
          wedding, across India and beyond.
        </Reveal>
        <Reveal delay={340} className="hero-actions">
          <a href="#booking" className="btn btn-gold">
            Book a Consultation <ArrowRight size={16} />
          </a>
          <a href="#gallery" className="btn btn-outline-light">
            View Our Work
          </a>
        </Reveal>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span>Scroll</span>
        <span className="scroll-cue-line" />
      </a>
    </section>
  );
}

/* ============================================================
   MARQUEE
   ============================================================ */
function Marquee() {
  const text =
    "500+ WEDDINGS   ·   40+ CITIES   ·   12 COUNTRIES   ·   EST. 2014   ·   4.9★ RATED   ·   ";
  return (
    <div className="marquee">
      <div className="marquee-track">
        <span>{text.repeat(3)}</span>
        <span aria-hidden="true">{text.repeat(3)}</span>
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function About() {
  const stats = [
    { n: "12+", l: "Years Shooting" },
    { n: "500+", l: "Weddings Told" },
    { n: "12", l: "Countries Traveled" },
    { n: "9", l: "Awards Won" },
  ];
  return (
    <section id="about" className="section about">
      <div className="about-grid">
        <Reveal className="about-media">
          <div className="about-img-main">
            <img
              src={unsplash(IMAGES.aboutMain, 1200)}
              onError={withFallback("about1")}
              alt="The founders of Lumen & Vow"
            />
          </div>
          <div className="about-img-small">
            <img
              src={unsplash(IMAGES.aboutSmall, 800)}
              onError={withFallback("about2")}
              alt="Wedding rings resting on flowers"
            />
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal className="eyebrow">OUR STORY</Reveal>
          <Reveal as="h2" delay={80} className="section-title">
            Two Photographers,
            <br />
            <em>One Vision.</em>
          </Reveal>
          <Reveal delay={160} className="about-text">
            <p>
              Lumen &amp; Vow began in 2014 when Aarav, a photojournalist, and
              Meher, a painter, shot a friend's wedding on a borrowed lens and
              realized documentary storytelling was where they belonged. What
              started as one wedding a season has grown into a studio trusted
              with over five hundred love stories.
            </p>
            <p>
              We don't direct your day — we disappear into it. No forced poses,
              no stopping the music for "the shot." Just quiet, patient
              observation, and a deep respect for the light you were already
              standing in.
            </p>
          </Reveal>
          <Reveal delay={240} className="about-stats">
            {stats.map((s) => (
              <div key={s.l} className="about-stat">
                <span className="about-stat-n">{s.n}</span>
                <span className="about-stat-l">{s.l}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICES
   ============================================================ */
function Services() {
  return (
    <section id="services" className="section services">
      <div className="section-head">
        <Reveal className="eyebrow">WHAT WE OFFER</Reveal>
        <Reveal as="h2" delay={80} className="section-title">
          Services Crafted <em>Around Your Day.</em>
        </Reveal>
      </div>

      <div className="services-grid">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={i * 70} className="service-card">
              <div className="service-img">
                <img
                  src={unsplash(s.img, 900)}
                  onError={withFallback(`svc-${i}`)}
                  alt={s.title}
                />
              </div>
              <div className="service-body">
                <div className="service-icon">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================
   PROCESS
   ============================================================ */
function Process() {
  return (
    <section className="section process">
      <div className="section-head">
        <Reveal className="eyebrow">HOW IT WORKS</Reveal>
        <Reveal as="h2" delay={80} className="section-title">
          From First Hello <em>to Final Album.</em>
        </Reveal>
      </div>
      <div className="process-list">
        {PROCESS.map((p, i) => (
          <Reveal key={p.n} delay={i * 90} className="process-row">
            <span className="process-n">{p.n}</span>
            <div className="process-copy">
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   GALLERY
   ============================================================ */
function Gallery() {
  const [filter, setFilter] = useState("All");
  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.cat === filter);

  return (
    <section id="gallery" className="section gallery">
      <div className="section-head">
        <Reveal className="eyebrow">RECENT WORK</Reveal>
        <Reveal as="h2" delay={80} className="section-title">
          Moments We've Been <em>Trusted With.</em>
        </Reveal>
      </div>

      <Reveal delay={140} className="gallery-filters">
        {GALLERY_FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-pill ${filter === f ? "filter-pill-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </Reveal>

      <div className="gallery-grid">
        {items.map((g, i) => (
          <Reveal
            key={g.caption}
            delay={(i % 6) * 60}
            className={`gallery-item ${i % 5 === 0 ? "gallery-item-tall" : ""}`}
          >
            <img
              src={unsplash(g.img, 900)}
              onError={withFallback(`gal-${i}`)}
              alt={g.caption}
            />
            <div className="gallery-overlay">
              <span className="gallery-cat">{g.cat}</span>
              <span className="gallery-caption">{g.caption}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   REVIEWS
   ============================================================ */
function Reviews() {
  const [i, setI] = useState(0);
  const len = TESTIMONIALS.length;
  const timer = useRef(null);

  const start = useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setI((p) => (p + 1) % len), 5500);
  }, [len]);

  useEffect(() => {
    start();
    return () => clearInterval(timer.current);
  }, [start]);

  const t = TESTIMONIALS[i];

  return (
    <section id="reviews" className="section reviews">
      <div className="section-head">
        <Reveal className="eyebrow eyebrow-light">KIND WORDS</Reveal>
        <Reveal
          as="h2"
          delay={80}
          className="section-title section-title-light"
        >
          Loved by Couples, <em>Trusted by Families.</em>
        </Reveal>
      </div>

      <Reveal
        delay={160}
        className="review-card"
        onMouseEnter={() => clearInterval(timer.current)}
        onMouseLeave={start}
      >
        <Quote className="review-quote-icon" size={36} strokeWidth={1} />
        <p className="review-text">{t.quote}</p>
        <div className="review-stars">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} size={16} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <div className="review-person">
          <img
            src={unsplash(t.img, 200)}
            onError={withFallback(`ct-${i}`)}
            alt={t.name}
          />
          <div>
            <span className="review-name">{t.name}</span>
            <span className="review-place">{t.place}</span>
          </div>
        </div>

        <div className="review-nav">
          <button
            aria-label="Previous review"
            onClick={() => setI((p) => (p - 1 + len) % len)}
          >
            <ChevronLeft size={18} />
          </button>
          <div className="review-dots">
            {TESTIMONIALS.map((_, idx) => (
              <span
                key={idx}
                className={idx === i ? "dot dot-active" : "dot"}
                onClick={() => setI(idx)}
              />
            ))}
          </div>
          <button
            aria-label="Next review"
            onClick={() => setI((p) => (p + 1) % len)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </Reveal>
    </section>
  );
}

/* ============================================================
   BOOKING APPOINTMENT
   ============================================================ */
function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    type: EVENT_TYPES[0],
    pkg: PACKAGES[0],
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1100);
  };

  return (
    <section id="booking" className="section booking">
      <div className="booking-grid">
        <Reveal className="booking-side">
          <img
            src={unsplash(IMAGES.bookingSide, 1000)}
            onError={withFallback("booking")}
            alt="Couple holding hands"
          />
          <div className="booking-side-card">
            <Clock size={18} />
            <div>
              <strong>24-hour reply</strong>
              <span>We confirm availability within a day</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="booking-form-wrap">
          <span className="eyebrow">RESERVE YOUR DATE</span>
          <h2 className="section-title">
            We Only Take 20 Weddings a Year —{" "}
            <em>Let's See If Your Date Is Open.</em>
          </h2>

          {sent ? (
            <div className="form-success">
              <Check size={28} />
              <h3>Request received.</h3>
              <p>
                Thank you, {form.name.split(" ")[0] || "there"} — we'll reply
                within 24 hours to confirm your date and next steps.
              </p>
              <button
                className="btn btn-outline-dark"
                onClick={() => {
                  setSent(false);
                  setForm({
                    name: "",
                    phone: "",
                    email: "",
                    date: "",
                    type: EVENT_TYPES[0],
                    pkg: PACKAGES[0],
                    message: "",
                  });
                }}
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form className="form-grid" onSubmit={submit}>
              <label className="field">
                <span>Full Name</span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Riya Mehta"
                />
              </label>
              <label className="field">
                <span>Phone</span>
                <input
                  required
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                />
              </label>
              <label className="field">
                <span>Wedding Date</span>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={update("date")}
                />
              </label>
              <label className="field">
                <span>Event Type</span>
                <select value={form.type} onChange={update("type")}>
                  {EVENT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Package</span>
                <select value={form.pkg} onChange={update("pkg")}>
                  {PACKAGES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="field field-full">
                <span>Tell us about your day</span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Venue, city, number of guests, anything you'd like us to know…"
                />
              </label>
              <button
                className="btn btn-gold field-full"
                type="submit"
                disabled={sending}
              >
                {sending ? "Sending…" : "Check Availability"}{" "}
                {!sending && <ArrowRight size={16} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT + MAP
   ============================================================ */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-head">
        <Reveal className="eyebrow">GET IN TOUCH</Reveal>
        <Reveal as="h2" delay={80} className="section-title">
          Let's Start With <em>a Conversation.</em>
        </Reveal>
      </div>

      <div className="contact-grid">
        <Reveal className="contact-form-card">
          {sent ? (
            <div className="form-success">
              <Check size={28} />
              <h3>Message sent.</h3>
              <p>
                Thanks for writing in — we'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="form-grid">
              <label className="field field-full">
                <span>Name</span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                />
              </label>
              <label className="field field-full">
                <span>Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                />
              </label>
              <label className="field field-full">
                <span>Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="How can we help?"
                />
              </label>
              <button className="btn btn-dark field-full" type="submit">
                Send Message <ArrowRight size={16} />
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={120} className="contact-info">
          <div className="contact-info-row">
            <MapPin size={18} />
            <div>
              <strong>Studio</strong>
              <span>14 Sunset Lane, Bandra West, Mumbai, India</span>
            </div>
          </div>
          <div className="contact-info-row">
            <Phone size={18} />
            <div>
              <strong>Call Us</strong>
              <span>+91 98765 43210</span>
            </div>
          </div>
          <div className="contact-info-row">
            <Mail size={18} />
            <div>
              <strong>Email</strong>
              <span>hello@lumenandvow.studio</span>
            </div>
          </div>
          <div className="contact-info-row">
            <Clock size={18} />
            <div>
              <strong>Studio Hours</strong>
              <span>Mon – Sat, 10am – 7pm IST</span>
            </div>
          </div>
          <div className="contact-socials">
            <a href="#" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebook size={18} />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube size={18} />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={180} className="map-wrap">
        <iframe
          title="Studio location on Google Maps"
          src="https://maps.google.com/maps?q=Bandra%20West%2C%20Mumbai%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Reveal>
    </section>
  );
}

/* ============================================================
   FAQ
   ============================================================ */
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section faq">
      <div className="section-head">
        <Reveal className="eyebrow">QUESTIONS</Reveal>
        <Reveal as="h2" delay={80} className="section-title">
          Frequently Asked <em>Questions.</em>
        </Reveal>
      </div>

      <div className="faq-list">
        {FAQS.map((f, i) => (
          <Reveal
            key={f.q}
            delay={i * 50}
            className={`faq-item ${open === i ? "faq-item-open" : ""}`}
          >
            <button
              className="faq-q"
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{f.q}</span>
              <ChevronDown size={18} className="faq-chevron" />
            </button>
            <div className="faq-a-wrap">
              <p className="faq-a">{f.a}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="brand-script brand-script-light">
            Lumen &amp; Vow
          </span>
          <p>
            Timeless love, captured in light. Based in Mumbai — shooting
            weddings everywhere.
          </p>
        </div>

        <div className="footer-col">
          <h5>Explore</h5>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <span>hello@lumenandvow.studio</span>
          <span>+91 98765 43210</span>
          <span>Bandra West, Mumbai</span>
        </div>

        <div className="footer-col">
          <h5>Follow</h5>
          <div className="contact-socials">
            <a href="#" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebook size={18} />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Lumen &amp; Vow Wedding Photography. All
          rights reserved.
        </span>
      </div>
    </footer>
  );
}

/* ============================================================
   FLOATING ACTION BUTTONS
   ============================================================ */
function FloatingButtons() {
  return (
    <div className="fab-stack">
      <a
        className="fab fab-call"
        href="tel:+919876543210"
        aria-label="Call the studio"
      >
        <Phone size={20} />
        <span className="fab-tooltip">Call Us</span>
      </a>
      <a
        className="fab fab-whatsapp"
        href="https://wa.me/919876543210?text=Hi%20Lumen%20%26%20Vow%2C%20I%27d%20love%20to%20know%20more%20about%20your%20wedding%20packages."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span className="fab-ring" />
        <MessageCircle size={22} />
        <span className="fab-tooltip">WhatsApp Us</span>
      </a>
    </div>
  );
}

/* ============================================================
   GLOBAL STYLES
   ============================================================ */

export default function Wedding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="lv-root">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Gallery />
      <Reviews />
      <Booking />
      <Contact />
      <FAQ />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

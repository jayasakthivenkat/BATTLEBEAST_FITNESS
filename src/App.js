import { useState, useEffect, useRef } from "react";
import "./App.css";

/* ──────────────── SVG ICON LIBRARY ──────────────── */
const DumbbellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M6.5 6.5h11M6.5 17.5h11M12 3v18M3 8.5v7c0 .8.7 1.5 1.5 1.5H6v-10H4.5A1.5 1.5 0 0 0 3 8.5zM18 6.5v10h1.5c.8 0 1.5-.7 1.5-1.5v-7c0-.8-.7-1.5-1.5-1.5H18z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 11 2 2 4-4" />
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <circle cx="12" cy="8" r="7" />
    <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12" />
  </svg>
);

const TargetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const StarIcon = ({ filled = true }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const FlameIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ──────────────── ANIMATED COUNTER ──────────────── */
function useCountUp(target, duration = 2000, isActive = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, isActive]);
  return count;
}

/* ──────────────── MODULE-LEVEL DATA (never re-created) ──────────────── */
const REVIEWS = [
  { name: "Amit Sharma", rating: 5, review: "Best gym in Coimbatore! Clean equipment, supportive trainers, and great atmosphere. Highly recommended!", role: "Member since 2023" },
  { name: "Sarah Johnson", rating: 5, review: "Transformed my fitness journey here. The trainers are professional and the facility is world-class.", role: "Member since 2022" },
  { name: "Ravi Patel", rating: 4, review: "Great experience. Very affordable pricing and excellent trainer guidance. Worth every penny!", role: "Member since 2024" },
  { name: "Emma Wilson", rating: 5, review: "Amazing community here. The gym is well-maintained and the staff is very helpful and motivating.", role: "Member since 2023" },
];

const TRAINERS = [
  { name: "Raj Kumar", specialty: "Strength Training & Powerlifting", experience: "8+ Years", image: "/image4.jpg" },
  { name: "Priya Singh", specialty: "Cardio, HIIT & Fat Loss", experience: "6+ Years", image: "/image5.jpg" },
  { name: "Arun Patel", specialty: "Bodybuilding & Personal Training", experience: "10+ Years", image: "/image7.jpg" },
];

const PACKAGES = [
  {
    name: "1 Month Kickstart",
    price: "2,500",
    validity: "30 Days",
    features: ["Full gym floor access", "Basic locker room", "2 Free trainer assessments", "Cardio & free weights area"],
  },
  {
    name: "3 Months Beast Mode",
    price: "6,500",
    validity: "90 Days",
    featured: true,
    features: ["Full gym floor access", "Unlimited group classes", "Personalized diet charts", "Weekly body composition checks", "Premium locker & recovery lounge"],
  },
  {
    name: "1 Year Alpha",
    price: "20,000",
    validity: "365 Days",
    features: ["Full gym floor access", "Unlimited group classes", "12 Personal training credits", "Monthly diagnostic testing", "Free health drinks weekly", "Premium locker & recovery lounge"],
  },
];

const SCHEDULE = {
  Monday: [
    { name: "Strength Building", time: "06:00 AM – 07:00 AM", trainer: "Raj Kumar", type: "strength" },
    { name: "Fat Loss Cardio", time: "08:00 AM – 09:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Personal Coaching", time: "05:00 PM – 06:00 PM", trainer: "Arun Patel", type: "personal" },
    { name: "Group Crossfit Challenge", time: "07:00 PM – 08:00 PM", trainer: "Raj Kumar", type: "strength" },
  ],
  Tuesday: [
    { name: "HIIT Blast", time: "07:00 AM – 08:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Powerlifting Essentials", time: "09:00 AM – 10:00 AM", trainer: "Arun Patel", type: "strength" },
    { name: "Yoga & Flexibility", time: "06:00 PM – 07:00 PM", trainer: "Priya Singh", type: "cardio" },
    { name: "Bodyweight Circuit", time: "08:00 PM – 09:00 PM", trainer: "Raj Kumar", type: "personal" },
  ],
  Wednesday: [
    { name: "Hypertrophy & Lift", time: "06:00 AM – 07:00 AM", trainer: "Raj Kumar", type: "strength" },
    { name: "Endurance Rowing", time: "08:00 AM – 09:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Core Blast", time: "05:00 PM – 06:00 PM", trainer: "Arun Patel", type: "cardio" },
    { name: "Crossfit WOD", time: "07:00 PM – 08:00 PM", trainer: "Raj Kumar", type: "strength" },
  ],
  Thursday: [
    { name: "Cardio Kickboxing", time: "07:00 AM – 08:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Olympic Weightlifting", time: "09:00 AM – 10:00 AM", trainer: "Arun Patel", type: "strength" },
    { name: "Mobility & Recovery", time: "06:00 PM – 07:00 PM", trainer: "Priya Singh", type: "personal" },
    { name: "Athletic Conditioning", time: "08:00 PM – 09:00 PM", trainer: "Raj Kumar", type: "strength" },
  ],
  Friday: [
    { name: "Full Body Strength", time: "06:00 AM – 07:00 AM", trainer: "Raj Kumar", type: "strength" },
    { name: "Tabata HIIT", time: "08:00 AM – 09:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Power Clean Masterclass", time: "05:00 PM – 06:00 PM", trainer: "Arun Patel", type: "strength" },
    { name: "Bootcamp Drill", time: "07:00 PM – 08:00 PM", trainer: "Raj Kumar", type: "cardio" },
  ],
  Saturday: [
    { name: "Strongman Routine", time: "08:00 AM – 09:30 AM", trainer: "Arun Patel", type: "strength" },
    { name: "Zumba Workout", time: "10:00 AM – 11:00 AM", trainer: "Priya Singh", type: "cardio" },
    { name: "Open Gym & Assessment", time: "04:00 PM – 06:00 PM", trainer: "All Trainers", type: "personal" },
  ],
};

const FEATURES = [
  { Icon: DumbbellIcon, title: "Professional Equipment", desc: "Advanced biomechanical machinery, Olympic plates, and elite recovery tools for peak performance." },
  { Icon: ShieldCheckIcon, title: "Premium Facility", desc: "Clean, spacious, climate-controlled with sanitized zones and fully equipped lockers." },
  { Icon: AwardIcon, title: "Certified Coaches", desc: "Certified trainers who construct personalized regimes, supervise form, and monitor goals." },
  { Icon: TargetIcon, title: "Real Results", desc: "Structured, progressive templates built for strength, fat loss, and longevity." },
];

/* ──────────────── MAIN APP ──────────────── */
function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  // Calculator State
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("fat-loss");
  const [activity, setActivity] = useState("moderate");
  const [calcResult, setCalcResult] = useState(null);

  const statsRef = useRef(null);

  // Animated counters
  const membersCount = useCountUp(500, 2200, statsVisible);
  const classesCount = useCountUp(40, 1800, statsVisible);
  const trainersCount = useCountUp(10, 1600, statsVisible);
  const yearsCount = useCountUp(5, 1400, statsVisible);

  /* ── Scroll Effects ── */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Intersection Observer for Scroll Reveals ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const els = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger-item, .reveal-up"
    );
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  /* ── Stats Counter Observer ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.4 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  /* ── Testimonial auto-scroll ── */
  useEffect(() => {
    const interval = setInterval(() =>
      setCurrentReview((prev) => (prev + 1) % REVIEWS.length), 7000
    );
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) { alert("Please fill in all fields"); return; }
    try {
      const res = await fetch("http://127.0.0.1:8000/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      alert(data.message || "Submitted successfully!");
    } catch {
      // Fallback
    }
    setName(""); setEmail(""); setSubmitted(true);
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) { alert("Please enter valid values."); return; }

    const bmi = (w / ((h / 100) ** 2)).toFixed(1);
    const bmr = Math.round(10 * w + 6.25 * h - 5 * 25 + 5);
    const multipliers = { sedentary: 1.2, moderate: 1.55, active: 1.725 };
    const tdee = Math.round(bmr * (multipliers[activity] || 1.55));

    const goals = {
      "fat-loss": {
        cals: tdee - 500,
        rec: "Cardio & Fat Loss Programs — high-intensity conditioning with calorie-deficit nutrition.",
        plan: "3 Months Beast Mode (Ideal for sustainable fat-loss results)",
      },
      bulking: {
        cals: tdee + 400,
        rec: "Strength & Hypertrophy — heavy compound lifts and clean caloric surplus diet.",
        plan: "1 Year Alpha Transformation (Best for building serious muscle)",
      },
      fitness: {
        cals: tdee,
        rec: "Strength & Endurance — functional movements, strength circuits, and conditioning.",
        plan: "3 Months Beast Mode (Excellent for building a fitness foundation)",
      },
    };

    const bmiCategories = [
      [18.5, "Underweight"],
      [25, "Normal Weight"],
      [30, "Overweight"],
      [Infinity, "Obese"],
    ];
    const bmiCategory = bmiCategories.find(([threshold]) => bmi < threshold)[1];
    const { cals, rec, plan } = goals[goal];

    setCalcResult({ bmi, bmiCategory, bmr, tdee, recommendedCalories: cals, recommendation: rec, planRec: plan });
  };


  return (
    <div className="app">
      {/* ── Ambient Blobs ── */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* ── Particle dots decoration ── */}
      <div className="particle-field" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{ "--i": i }} />
        ))}
      </div>

      {/* ══════════════ HEADER ══════════════ */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div
          className="brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ cursor: "pointer" }}
        >
          <span className="brand-fire">⚡</span>
          <span>BATTLE BEAST</span>&nbsp;FITNESS
        </div>

        <nav className="nav-links">
          {[
            ["Our Studio", "location"],
            ["Why Us", "features"],
            ["Plans", "packages"],
            ["Schedule", "schedule-section"],
            ["Calculator", "calculator-section"],
            ["Trainers", "trainers"],
          ].map(([label, id]) => (
            <button key={id} type="button" className="nav-item" onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
          <button
            type="button"
            className="nav-cta-btn"
            onClick={() => scrollToSection("form")}
          >
            Join Now
          </button>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu">
          <MenuIcon />
        </button>
      </header>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileOpen(false)}>
          <button className="mobile-close-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <XIcon />
          </button>
          {[["Our Studio", "location"], ["Why Us", "features"], ["Plans", "packages"], ["Schedule", "schedule-section"], ["Calculator", "calculator-section"], ["Trainers", "trainers"]].map(([label, id]) => (
            <button key={id} className="mobile-nav-link" onClick={() => scrollToSection(id)}>{label}</button>
          ))}
          <button className="nav-cta-btn" onClick={() => scrollToSection("form")}>Join Now ⚡</button>
        </div>
      )}

      {/* ══════════════ HERO SECTION ══════════════ */}
      <section className="hero-section" id="hero">
        <div className="hero-bg-container">
          <div className="hero-bg" style={{ backgroundImage: "url(/images.jpg)" }} />
          <div className="hero-overlay" />
        </div>

        {/* Animated scan lines */}
        <div className="hero-scanlines" aria-hidden="true" />

        <div className="hero-content-wrapper">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <ZapIcon />
            <span>ELITE FITNESS · COIMBATORE</span>
            <span className="eyebrow-line" />
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line animate-slide-in-left">FORGE YOUR</span>
            <br />
            <span className="hero-title-line text-gradient animate-slide-in-right" style={{ animationDelay: "0.15s" }}>
              BEST BODY
            </span>
          </h1>

          <p className="hero-desc animate-fade-up" style={{ animationDelay: "0.35s" }}>
            Sculpt muscle, burn fat, and build performance-driven confidence with elite coaching and
            premium athletic facilities in Coimbatore.
          </p>

          <div className="hero-ctas animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <button className="hero-btn-primary" onClick={() => scrollToSection("packages")}>
              Explore Plans &nbsp;<ArrowRightIcon />
            </button>
            <button className="hero-btn-secondary" onClick={() => scrollToSection("calculator-section")}>
              Calculate My Goal
            </button>
          </div>

          {/* Quick trust badges */}
          <div className="hero-trust-badges animate-fade-up" style={{ animationDelay: "0.7s" }}>
            <div className="trust-badge"><CheckIcon /><span>No Hidden Fees</span></div>
            <div className="trust-badge-divider" />
            <div className="trust-badge"><CheckIcon /><span>Certified Trainers</span></div>
            <div className="trust-badge-divider" />
            <div className="trust-badge"><CheckIcon /><span>Flexible Plans</span></div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll-indicator" onClick={() => scrollToSection("stats-section")} aria-label="Scroll down">
          <div className="mouse-icon"><div className="mouse-wheel" /></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ══════════════ STATS BAR ══════════════ */}
      <section className="stats-section" id="stats-section" ref={statsRef}>
        <div className="stats-grid">
          {[
            { value: membersCount, suffix: "+", label: "Active Members", icon: <UsersIcon /> },
            { value: classesCount, suffix: "+", label: "Daily Classes", icon: <ZapIcon /> },
            { value: trainersCount, suffix: "+", label: "Elite Trainers", icon: <AwardIcon /> },
            { value: yearsCount, suffix: "+", label: "Years of Excellence", icon: <FlameIcon /> },
          ].map(({ value, suffix, label, icon }) => (
            <div key={label} className="stat-item">
              <div className="stat-icon">{icon}</div>
              <div className="stat-num-wrapper">
                {value.toLocaleString()}
                <span className="stat-plus">{suffix}</span>
              </div>
              <p className="stat-label">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ LOCATION & STUDIO ══════════════ */}
      <section id="location" className="section">
        <div className="section-header reveal">
          <span className="eyebrow">Our Studio</span>
          <h2>Premium Fitness Hub in Coimbatore</h2>
          <p>Located in Kunniyamuthur with premium equipment, expert trainers, and a highly motivating atmosphere.</p>
        </div>

        <div className="about-section-container">
          <div className="about-media reveal-left">
            <div className="about-img-wrapper-1">
              <img src="/image8.jpg" alt="Gym Equipment" className="about-img" />
            </div>
            <div className="about-img-wrapper-2">
              <img src="/image2.jpg" alt="Training Area" className="about-img" />
            </div>
            <div className="about-badge">
              <div className="about-badge-icon">🏆</div>
              <div className="about-badge-text">
                <h4>5+ Years</h4>
                <p>Transforming Lives</p>
              </div>
            </div>
          </div>

          <div className="about-content-text reveal-right">
            <span className="about-subtitle">Battle Beast Fitness Studio</span>
            <h3>Elite Conditioning Hub Built for Champions</h3>
            <p className="about-paragraph">
              We are a performance-driven fitness studio built for individuals who demand measurable progress,
              expert guidance, and a community culture that pushes you to exceed your limits every single day.
            </p>
            <p className="about-paragraph">
              Our facility operates with strict hygiene standards, air conditioning throughout, and expert
              coaches available on the floor at all times.
            </p>
            <div className="about-features">
              {["Air-Conditioned Facility", "Olympic Free Weights", "High-Tech Cardio Zone", "Recovery Lounge", "Expert Nutrition Guidance", "Sanitized Locker Rooms"].map((f) => (
                <div key={f} className="about-feat-item">
                  <span className="about-feat-icon"><CheckIcon /></span>
                  {f}
                </div>
              ))}
            </div>
            <a
              href="https://maps.app.goo.gl/aqSgRk7rVyyYvj4A8"
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn"
            >
              <MapPinIcon /> View on Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════ WHY CHOOSE US ══════════════ */}
      <section id="features" className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="section-header reveal">
          <span className="eyebrow">Why Choose Us</span>
          <h2>The Battle Beast Difference</h2>
          <p>Experience the gold standard in premium fitness and strength conditioning.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map(({ Icon: FeatureIcon, title, desc }, i) => (
            <div
              key={title}
              className="feature-card reveal-stagger-item"
              style={{ "--stagger": i }}
            >
              <div className="feature-icon-wrapper">
                <FeatureIcon />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ SERVICES ══════════════ */}
      <section className="section">
        <div className="section-header reveal">
          <span className="eyebrow">What We Offer</span>
          <h2>Our Elite Training Programs</h2>
          <p>Constructed specifically for structural strength, high energy output, and custom athletic development.</p>
        </div>

        <div className="programs-grid">
          {[
            { img: "/image8.jpg", emoji: "🏋️", title: "Weight Training", desc: "Targeted hypertrophy routines, posture corrections, and structural progression." },
            { img: "/image2.jpg", emoji: "🔥", title: "Cardio Conditioning", desc: "High-octane drills, VO2 max testing, and stamina improvements using modern equipment." },
            { img: "/images.jpg", emoji: "👤", title: "Personal Coaching", desc: "1-on-1 instruction, form auditing, progress mapping, and accountability checklists." },
          ].map(({ img, emoji, title, desc }, i) => (
            <div key={title} className="program-card reveal-scale" style={{ "--stagger": i }}>
              <div className="program-img-wrapper">
                <img src={img} alt={title} className="program-img" />
              </div>
              <div className="program-card-overlay" />
              <div className="program-content">
                <div className="program-icon-box">{emoji}</div>
                <h3>{title}</h3>
                <p className="program-desc">{desc}</p>
                <button className="program-link" onClick={() => scrollToSection("form")}>
                  Book Session <ArrowRightIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ SCHEDULE ══════════════ */}
      <section id="schedule-section" className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="section-header reveal">
          <span className="eyebrow">Class Timetable</span>
          <h2>Weekly Class Schedule</h2>
          <p>Plan your week, show up, and push boundaries. Select a day to view class details.</p>
        </div>

        <div className="schedule-container reveal-scale">
          <div className="schedule-tabs-container">
            {Object.keys(SCHEDULE).map((day) => (
              <button
                key={day}
                className={`schedule-tab ${selectedDay === day ? "active" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="schedule-grid-wrapper">
            {SCHEDULE[selectedDay].map((cls, idx) => (
              <div key={idx} className="schedule-row">
                <div className="schedule-class-info">
                  <div className="schedule-tag-box">
                    <span className={`schedule-badge ${cls.type}`}>{cls.type}</span>
                  </div>
                  <h4>{cls.name}</h4>
                </div>

                <div className="schedule-time-box">
                  <span className="schedule-time-icon"><ClockIcon /></span>
                  <span>{cls.time}</span>
                </div>

                <div className="schedule-trainer-box">
                  <span className="schedule-trainer-icon"><UserIcon /></span>
                  <span>{cls.trainer}</span>
                </div>

                <div className="schedule-btn-box">
                  <button className="schedule-book-btn" onClick={() => scrollToSection("form")}>
                    Book Spot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CALCULATOR ══════════════ */}
      <section id="calculator-section" className="section">
        <div className="section-header reveal">
          <span className="eyebrow">Smart Fitness Tool</span>
          <h2>BMI & Goal Calculator</h2>
          <p>Calculate your BMI and discover your ideal calorie target and recommended training plan.</p>
        </div>

        <div className="bmi-calculator-layout reveal">
          <div className="bmi-calc-form-box">
            <h3>Enter Your Stats</h3>
            <form onSubmit={handleCalculate} className="bmi-form">
              <div className="bmi-input-row">
                <div className="bmi-field-group">
                  <label htmlFor="height">Height</label>
                  <div className="bmi-input-wrapper">
                    <input
                      type="number"
                      id="height"
                      placeholder="175"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      required
                    />
                    <span className="bmi-input-unit">cm</span>
                  </div>
                </div>
                <div className="bmi-field-group">
                  <label htmlFor="weight">Weight</label>
                  <div className="bmi-input-wrapper">
                    <input
                      type="number"
                      id="weight"
                      placeholder="70"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                    />
                    <span className="bmi-input-unit">kg</span>
                  </div>
                </div>
              </div>

              <div className="bmi-field-group">
                <label htmlFor="goal">Fitness Goal</label>
                <div className="bmi-input-wrapper">
                  <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                    <option value="fat-loss">Fat Loss & Definition</option>
                    <option value="bulking">Muscle Gain & Hypertrophy</option>
                    <option value="fitness">General Strength & Conditioning</option>
                  </select>
                </div>
              </div>

              <div className="bmi-field-group">
                <label htmlFor="activity">Activity Level</label>
                <div className="bmi-input-wrapper">
                  <select id="activity" value={activity} onChange={(e) => setActivity(e.target.value)}>
                    <option value="sedentary">Sedentary (Little to no exercise)</option>
                    <option value="moderate">Moderate (3–4 times/week)</option>
                    <option value="active">Active (5+ times/week)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="bmi-calc-btn">
                <ZapIcon /> &nbsp;Calculate Recommendations
              </button>
            </form>
          </div>

          <div className="bmi-results-box">
            {calcResult ? (
              <div className="bmi-active-results">
                <h3>Your Fitness Diagnostics</h3>
                <div className="bmi-metrics-grid">
                  <div className="bmi-metric-card">
                    <p className="bmi-metric-title">BMI Score</p>
                    <div className="bmi-metric-num">{calcResult.bmi}</div>
                    <p className={`bmi-metric-status bmi-status-${calcResult.bmiCategory.toLowerCase().replace(" ", "-")}`}>
                      {calcResult.bmiCategory}
                    </p>
                  </div>
                  <div className="bmi-metric-card">
                    <p className="bmi-metric-title">Basal Metabolic Rate</p>
                    <div className="bmi-metric-num">
                      {calcResult.bmr} <span>kcal</span>
                    </div>
                  </div>
                  <div className="bmi-metric-card wide">
                    <p className="bmi-metric-title">Target Daily Calories</p>
                    <div className="bmi-metric-num highlight">
                      {calcResult.recommendedCalories} <span>kcal/day</span>
                    </div>
                  </div>
                </div>
                <div className="bmi-recommendations">
                  <div className="bmi-rec-item">
                    <strong>Recommended Program</strong>
                    <p>{calcResult.recommendation}</p>
                  </div>
                  <div className="bmi-rec-item">
                    <strong>Recommended Plan</strong>
                    <p>{calcResult.planRec}</p>
                  </div>
                </div>
                <button className="bmi-rec-action-btn" onClick={() => scrollToSection("packages")}>
                  View Recommended Plans →
                </button>
              </div>
            ) : (
              <div className="bmi-placeholder">
                <div className="bmi-placeholder-icon"><DumbbellIcon /></div>
                <h3>Your Results Appear Here</h3>
                <p>Submit your measurements to view dynamic dietary targets and fitness templates designed by our coaches.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════ MEMBERSHIP PLANS ══════════════ */}
      <section id="packages" className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="section-header reveal">
          <span className="eyebrow">Membership Plans</span>
          <h2>Invest in Your Body</h2>
          <p>Flexible billing, transparent values, zero hidden charges.</p>
        </div>

        <div className="plans-grid">
          {PACKAGES.map((pkg, index) => (
            <div
              key={index}
              className={`plan-card reveal-scale ${pkg.featured ? "featured" : ""}`}
              style={{ "--stagger": index }}
            >
              {pkg.featured && <span className="plan-badge">⭐ MOST POPULAR</span>}
              <p className="plan-name">{pkg.name}</p>
              <div className="plan-price-wrapper">
                <span className="plan-currency">₹</span>
                <span className="plan-price">{pkg.price}</span>
              </div>
              <p className="plan-validity">Valid for {pkg.validity}</p>
              <div className="plan-divider" />
              <ul className="plan-features-list">
                {pkg.features.map((f, i) => (
                  <li key={i} className="plan-feature-item">
                    <span className="plan-feat-icon"><CheckIcon /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="plan-btn" onClick={() => scrollToSection("form")}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ TRAINERS ══════════════ */}
      <section id="trainers" className="section">
        <div className="section-header reveal">
          <span className="eyebrow">Expert Team</span>
          <h2>Meet Your Coaches</h2>
          <p>Certified educators committed to keeping you consistent, safe, and progressive.</p>
        </div>

        <div className="trainers-grid">
          {TRAINERS.map((trainer, index) => (
            <div key={index} className="trainer-card reveal-scale" style={{ "--stagger": index }}>
              <div className="trainer-img-wrapper">
                <img src={trainer.image} alt={trainer.name} className="trainer-img" />
                <div className="trainer-overlay-glow" />
              </div>
              <div className="trainer-info-block">
                <div>
                  <h3>{trainer.name}</h3>
                  <p className="trainer-spec">{trainer.specialty}</p>
                  <p className="trainer-exp">{trainer.experience} Experience</p>
                </div>
                <div className="trainer-socials">
                  <button className="trainer-social-icon" title="Book a session" onClick={() => scrollToSection("form")}>
                    <AwardIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="section-header reveal">
          <span className="eyebrow">Success Stories</span>
          <h2>What Our Members Say</h2>
          <p>Hear from athletes and members who achieved real fitness transformations at our studio.</p>
        </div>

        <div className="testimonials-slider-wrapper reveal-scale">
          <button
            className="test-slider-btn prev"
            onClick={() => setCurrentReview((p) => (p === 0 ? REVIEWS.length - 1 : p - 1))}
            aria-label="Previous review"
          >
            ←
          </button>

          <div className="testimonial-card-show">
            <div className="testimonial-quote-icon">"</div>
            <div className="testimonial-stars">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < REVIEWS[currentReview].rating} />
              ))}
            </div>
            <p className="testimonial-text">"{REVIEWS[currentReview].review}"</p>
            <div className="testimonial-user">
              <div className="testimonial-avatar" style={{
                background: "var(--gradient-beast)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "1.2rem"
              }}>
                {REVIEWS[currentReview].name[0]}
              </div>
              <div className="testimonial-user-info">
                <h4>{REVIEWS[currentReview].name}</h4>
                <p>{REVIEWS[currentReview].role}</p>
              </div>
            </div>
          </div>

          <button
            className="test-slider-btn next"
            onClick={() => setCurrentReview((p) => (p + 1) % REVIEWS.length)}
            aria-label="Next review"
          >
            →
          </button>

          <div className="slider-dots">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                className={`slider-dot ${currentReview === i ? "active" : ""}`}
                onClick={() => setCurrentReview(i)}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section className="section" id="contact">
        <div className="contact-layout reveal">
          <div className="contact-info-column">
            <div>
              <div className="contact-brand">
                <h3><span>BATTLE BEAST</span> FITNESS</h3>
                <p>Your premier destination for elite fitness training in Coimbatore.</p>
              </div>
              <div className="contact-details-list">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon"><PhoneIcon /></div>
                  <div className="contact-detail-text">
                    <h4>Direct Line</h4>
                    <p>+91 93630 70998</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon"><MapPinIcon /></div>
                  <div className="contact-detail-text">
                    <h4>Studio Location</h4>
                    <p>Kunniyamuthur, Coimbatore, Tamil Nadu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Sign Up Form ── */}
          <div className="contact-form-box" id="form">
            <h3>Join Our Athletic Community</h3>
            {submitted ? (
              <div className="success-state-container">
                <div className="success-icon-box">✓</div>
                <h3>You're In!</h3>
                <p>A Battle Beast specialist will connect with you shortly via email or phone.</p>
                <button className="success-reset-btn" onClick={() => setSubmitted(false)}>
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group-relative">
                  <input
                    id="full-name"
                    type="text"
                    className="contact-form-input"
                    placeholder=" "
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label htmlFor="full-name" className="contact-form-label">Full Name</label>
                </div>
                <div className="form-group-relative">
                  <input
                    id="email-addr"
                    type="email"
                    className="contact-form-input"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="email-addr" className="contact-form-label">Email Address</label>
                </div>
                <button type="submit" className="contact-submit-btn">
                  <ZapIcon /> Request Membership Info
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-about">
            <h4><span>BATTLE BEAST</span> FITNESS</h4>
            <p>Premier fitness destination in Coimbatore. We forge champions every day.</p>
            <div className="footer-socials">
              <span className="footer-social-link" title="Instagram" aria-label="Instagram" role="img">📷</span>
              <span className="footer-social-link" title="Facebook" aria-label="Facebook" role="img">👥</span>
              <span className="footer-social-link" title="YouTube" aria-label="YouTube" role="img">▶️</span>
            </div>
          </div>

          <div className="footer-links-col">
            <h5>Quick Links</h5>
            <ul className="footer-nav">
              {[["Our Studio", "location"], ["Why Choose Us", "features"], ["Class Schedule", "schedule-section"], ["Trainers", "trainers"]].map(([label, id]) => (
                <li key={id}>
                  <button className="footer-nav-link" onClick={() => scrollToSection(id)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h5>Membership</h5>
            <ul className="footer-nav">
              {[["View All Plans", "packages"], ["BMI Calculator", "calculator-section"], ["Join Now", "form"]].map(([label, id]) => (
                <li key={id}>
                  <button className="footer-nav-link" onClick={() => scrollToSection(id)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h5>Contact Us</h5>
            <ul className="footer-contact-info">
              <li className="footer-contact-item">
                <span className="footer-contact-icon"><PhoneIcon /></span>
                +91 93630 70998
              </li>
              <li className="footer-contact-item">
                <span className="footer-contact-icon"><MapPinIcon /></span>
                Kunniyamuthur, Coimbatore
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Battle Beast Fitness Studio. All rights reserved.</p>
          <div className="footer-bottom-links">
            <span className="footer-bottom-link">Privacy Policy</span>
            <span className="footer-bottom-link">Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      {scrolled && (
        <button
          className="back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;

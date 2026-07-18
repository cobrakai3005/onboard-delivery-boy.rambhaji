import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";

const COLORS = {
  cyan: "#33C3FF",
  magenta: "#EA33FF",
  blue: "#3342FF",
};

const IMAGES = {
  heroBg:
    "https://images.unsplash.com/photo-1703243052074-3ca2dcf5b348?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGluZGlhbiUyMGRlbGl2ZXJ5JTIwZ3l8ZW58MHx8MHx8fDA%3D",
  deliveryBike:
    "https://media.istockphoto.com/id/2227055961/photo/young-man-wearing-full-face-helmet-and-backpack-on-motorcycle.jpg?b=1&s=612x612&w=0&k=20&c=yPIbeCc_5bakHM4pCgunji4qsARAdwehETzIyoasc-s=",
  freshProduce:
    "https://images.unsplash.com/photo-1760791632566-f42c29df7818?w=800&q=80&auto=format",
  teamTraining:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80&auto=format",
  recruitment:
    "https://images.unsplash.com/photo-1659353741091-e0274bb50905?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  deliveryGuy:
    "https://images.unsplash.com/photo-1753806901748-4c39b4512d5d?w=800&q=80&auto=format",
  vegetables:
    "https://images.unsplash.com/photo-1663753489332-626c2786e1a0?w=800&q=80&auto=format",
  growth:
    "https://images.unsplash.com/photo-1653503425441-9d975e51ce91?w=800&q=80&auto=format",
};

const sections = [
  { id: "hero", label: "होम" },
  { id: "recruitment", label: "भर्ती" },
  { id: "selection", label: "चुनाव" },
  { id: "docs", label: "कागजात" },
  { id: "training", label: "ट्रेनिंग" },
  { id: "onboarding", label: "प्रक्रिया" },
  { id: "performance", label: "काम" },
  { id: "retention", label: "सहारा" },
  { id: "form", label: "आवेदन" },
];

function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        background: scrolled ? "var(--bg-nav)" : "transparent",
        boxShadow: scrolled ? "var(--shadow-nav)" : "none",
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a
            href="#hero"
            className="flex items-center gap-2 text-xl sm:text-2xl font-bold hover:scale-[1.02] transition-transform"
          >
            <img className="w-15" src="./logo.webp" alt="logo" />

            <span className="bg-gradient-to-r from-[#33C3FF] via-[#EA33FF] to-[#3342FF] bg-clip-text text-transparent">
              Ram Bhaji
            </span>
            <span
              className="hidden sm:inline font-light text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              | ऑनबोर्ड
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{ color: "var(--text-secondary)" }}
                className="relative px-3 py-2 text-sm hover:text-[var(--text-primary)] transition-colors duration-300 group"
              >
                {s.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#33C3FF] to-[#EA33FF] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <button
              onClick={toggle}
              className="ml-3 p-2 rounded-xl transition-all duration-300"
              style={{ color: "var(--text-secondary)" }}
              aria-label="Toggle theme"
            >
              <div className="w-5 h-5 transition-opacity duration-300">
                {theme === "dark" ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggle}
              className="p-2 rounded-xl transition-all duration-300"
              style={{ color: "var(--text-secondary)" }}
              aria-label="Toggle theme"
            >
              <div className="w-5 h-5 transition-opacity duration-300">
                {theme === "dark" ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </div>
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative w-8 h-8 flex items-center justify-center"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`block w-6 h-[2px] origin-center transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[6px]" : ""}`}
                  style={{ background: "var(--text-primary)" }}
                />
                <span
                  className={`block w-6 h-[2px] transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
                  style={{ background: "var(--text-primary)" }}
                />
                <span
                  className={`block w-6 h-[2px] origin-center transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
                  style={{ background: "var(--text-primary)" }}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: "var(--bg-mobile-nav)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-lg transition-all"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--bg-tertiary)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full animate-float-slow"
        style={{
          background: `radial-gradient(circle, ${COLORS.cyan}, transparent 70%)`,
          opacity: 0.1,
        }}
      />
      <div
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full animate-float-medium"
        style={{
          background: `radial-gradient(circle, ${COLORS.magenta}, transparent 70%)`,
          opacity: 0.08,
        }}
      />
      <div
        className="absolute -bottom-40 left-1/3 w-[450px] h-[450px] rounded-full animate-float-fast"
        style={{
          background: `radial-gradient(circle, ${COLORS.blue}, transparent 70%)`,
          opacity: 0.07,
        }}
      />
    </div>
  );
}

function ImageCard({ src, alt, className = "" }) {
  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold"
        style={{
          fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
          lineHeight: 1.5,
        }}
      >
        <span className="bg-gradient-to-r from-[#33C3FF] via-[#EA33FF] to-[#3342FF] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-base sm:text-lg max-w-2xl mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-[3px] w-24 mx-auto bg-gradient-to-r from-[#33C3FF] to-[#EA33FF] rounded-full" />
    </div>
  );
}

function FadeInView({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function GlassCard({ children, className = "", delay = 0, color }) {
  const bgVar = color ? `var(--bg-card-${color})` : "var(--bg-glass)";
  return (
    <FadeInView delay={delay}>
      <div
        className={`relative group rounded-2xl p-6 sm:p-8 transition-all duration-500 ${className}`}
        style={{
          background: bgVar,
          border: "1px solid var(--border-subtle)",
          boxShadow: "var(--shadow-card)",
          backdropFilter: "blur(24px)",
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--mouse-x",
            `${((e.clientX - rect.left) / rect.width) * 100}%`,
          );
          e.currentTarget.style.setProperty(
            "--mouse-y",
            `${((e.clientY - rect.top) / rect.height) * 100}%`,
          );
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(51, 195, 255, 0.06), transparent 40%)`,
          }}
        />
        {children}
      </div>
    </FadeInView>
  );
}

function GlowButton({ children, href, className = "" }) {
  return (
    <a
      href={href}
      className={`relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm overflow-hidden group hover:scale-105 active:scale-95 transition-transform ${className}`}
    >
      <span
        className="absolute inset-0 rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-90"
        style={{ background: "linear-gradient(135deg, #33C3FF, #EA33FF)" }}
      />
      <span className="relative z-10 text-white">{children}</span>
    </a>
  );
}

function NumberBadge({ num }) {
  return (
    <div
      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, rgba(51, 195, 255, 0.15), rgba(234, 51, 255, 0.15))",
        border: "1px solid rgba(51, 195, 255, 0.3)",
      }}
    >
      <span className="text-sm font-bold bg-gradient-to-r from-[#33C3FF] to-[#EA33FF] bg-clip-text text-transparent">
        {String(num).padStart(2, "0")}
      </span>
    </div>
  );
}

function StepTimeline({ steps }) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#33C3FF] via-[#EA33FF] to-[#3342FF] opacity-30" />
      <div className="space-y-8">
        {steps.map((step, i) => (
          <FadeInView key={i} delay={i * 0.08}>
            <div className="relative flex gap-6 items-start">
              <div className="relative z-10 flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-full border-2 border-[#33C3FF]/50 flex items-center justify-center"
                  style={{ background: "var(--bg-primary)" }}
                >
                  <span className="text-xs font-bold text-[#33C3FF]">
                    {i + 1}
                  </span>
                </div>
              </div>
              <div className="flex-1 pt-1">
                <h4
                  className="font-semibold text-lg"
                  style={{ color: "var(--text-primary)" }}
                >
                  {step.title}
                </h4>
                {step.desc && (
                  <p
                    className="text-sm mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {step.desc}
                  </p>
                )}
                {step.responsible && (
                  <span
                    className="inline-block mt-2 text-xs px-3 py-1 rounded-full border"
                    style={{
                      background: "rgba(51, 66, 255, 0.1)",
                      color: "#33C3FF",
                      borderColor: "rgba(51, 66, 255, 0.2)",
                    }}
                  >
                    {step.responsible}
                  </span>
                )}
              </div>
            </div>
          </FadeInView>
        ))}
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center overflow-hidden pt-20 rounded-[2rem]"
    >
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, rgba(51, 195, 255, 0.06), transparent 60%), radial-gradient(ellipse at 30% 80%, rgba(234, 51, 255, 0.05), transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#33C3FF]/20 backdrop-blur-sm mb-6"
              style={{ background: "rgba(51, 195, 255, 0.08)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#33C3FF] animate-pulse" />
              <span className="text-sm text-[#33C3FF] font-medium">
                राम भाजी फ्रैंचाइज़ी गाइड
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]"
              style={{
                fontFamily:
                  "'Space Grotesk', 'Noto Sans Devanagari', sans-serif",
              }}
            >
               <span style={{ color: "var(--text-secondary)" }}>डिलीवरी </span>
              <span className="bg-gradient-to-r from-[#33C3FF] via-[#EA33FF] to-[#3342FF] bg-clip-text text-transparent">
                पार्टनर बनें
              </span>
              <br />
              <span style={{ color: "var(--text-secondary)" }}>
                राम भाजी के साथ
              </span>
            </h1>

            <p
              className="mt-6 text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              एक आसान ऑनबोर्डिंग प्लान — जिससे हर डिलीवरी पार्टनर
              ब्रांड को अच्छे से समझे, ताज़ा सामान सही से पहुंचाए,
              और ग्राहकों को खुश रखे।
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
              <GlowButton href="#recruitment">योजना देखें</GlowButton>
              <a
                href="#onboarding"
                className="px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 border hover:scale-105 active:scale-95"
                style={{
                  color: "var(--text-secondary)",
                  borderColor: "var(--border-hover)",
                }}
              >
                त्वरित प्रक्रिया
              </a>
            </div>

            <div
              className="mt-12 flex items-center gap-6 sm:gap-10 justify-center lg:justify-start"
              style={{ color: "var(--text-muted)" }}
            >
              {["भर्ती", "ट्रेनिंग", "जुड़ना", "बढ़ोतरी"].map((item, i) => (
                <div key={item} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background:
                        i === 0
                          ? COLORS.cyan
                          : i === 1
                            ? COLORS.magenta
                            : i === 2
                              ? COLORS.blue
                              : "linear-gradient(135deg, #33C3FF, #EA33FF)",
                    }}
                  />
                  <span className="text-xs sm:text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #33C3FF, #EA33FF, #3342FF)",
                }}
              />
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={IMAGES.deliveryBike}
                  alt="डिलीवरी पार्टनर बाइक पर"
                  className="w-full h-[400px] sm:h-[500px] lg:h-[580px] object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--bg-primary), transparent 50%)",
                  }}
                />
              </div>
              <div
                className="absolute -bottom-4 -left-4 right-4 p-4 rounded-xl backdrop-blur-xl"
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="w-8 h-8 rounded-full border-2 border-[var(--bg-primary)] bg-gradient-to-br from-[#33C3FF] to-[#EA33FF] flex items-center justify-center text-[10px] font-bold text-white"
                      >
                        RB
                      </div>
                    ))}
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      50+ सक्रिय फ्रैंचाइज़ी
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      पूरे भारत में
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div
          className="w-5 h-8 rounded-full flex items-start justify-center p-1 animate-scroll"
          style={{ border: "2px solid var(--text-muted)" }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--text-muted)" }}
          />
        </div>
      </div>
    </section>
  );
}

function RecruitmentSection() {
  const channels = [
    {
      title: "लोकल जॉब पोर्टल",
      desc: "इंडीड, अपना, नौकरी — आपके शहर में नौकरी डालें",
      icon: "🌐",
    },
    {
      title: "व्हाट्सएप और लोकल ग्रुप",
      desc: "एरिया के ग्रुप, कम्युनिटी बोर्ड, एक-दूसरे से बात",
      icon: "💬",
    },
    {
      title: "रेफरल — लाओ और कमाओ",
      desc: "नए राइडर लाने पर पुराने स्टाफ को इनाम",
      icon: "🤝",
    },
    {
      title: "ड्राइविंग स्कूल से तालमेल",
      desc: "ड्राइविंग स्कूल और ट्रेनिंग सेंटर से संपर्क",
      icon: "🎓",
    },
  ];
  const responsibilities = [
    "फ्रैंचाइज़ी हब से पैक्ड ऑर्डर उठाना",
    "तय रास्ते पर समय पर डिलीवरी करना",
    "ग्राहकों की बात अच्छे से सुनना और समझाना",
    "COD पेमेंट सही से जमा करना",
    "गाड़ी को साफ रखना",
    "कोई भी परेशानी हो तो तुरंत बताना",
  ];

  return (
    <section
      id="recruitment"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-recruitment)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="भर्ती — नए लोग कैसे लाएँ"
          subtitle="सही और मेहनती डिलीवरी पार्टनर ढूँढने के लिए कई तरीके"
        />
        <div className="grid lg:grid-cols-5 gap-6 mb-16">
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
            {channels.map((ch, i) => (
              <GlassCard key={i} delay={i * 0.1} color="cyan">
                {" "}
                {/*cyan*/}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(51, 195, 255, 0.1), rgba(234, 51, 255, 0.1))",
                    border: "1px solid rgba(51, 195, 255, 0.2)",
                  }}
                >
                  {ch.icon}
                </div>
                <h3
                  className="font-semibold text-lg mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {ch.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {ch.desc}
                </p>
              </GlassCard>
            ))}
          </div>
          <FadeInView delay={0.3} className="lg:col-span-2">
            <ImageCard
              src={IMAGES.recruitment}
              alt="साक्षात्कार और भर्ती"
              className="h-full min-h-[280px]"
            />
          </FadeInView>
        </div>
        <FadeInView delay={0.2}>
          <GlassCard color="cyan">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1">
                <h3
                  className="font-semibold text-xl mb-6 flex items-center gap-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(234, 51, 255, 0.15), rgba(51, 66, 255, 0.15))",
                    }}
                  >
                    📋
                  </span>
                  नौकरी प्रोफ़ाइल — डिलीवरी एक्जीक्यूटिव
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {responsibilities.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "var(--bg-tertiary)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#33C3FF] flex-shrink-0" />
                      <span
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {r}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-56 flex-shrink-0">
                <ImageCard
                  src={IMAGES.deliveryGuy}
                  alt="डिलीवरी एक्जीक्यूटिव"
                  className="h-40 rounded-xl object-top"
                />
              </div>
            </div>
          </GlassCard>
        </FadeInView>
      </div>
    </section>
  );
}

function SelectionSection() {
  const requirements = [
    { label: "वैध ड्राइविंग लाइसेंस", icon: "🪪" },
    { label: "खुद का / कंपनी का वाहन", icon: "🏍️" },
    { label: "इंटरनेट के साथ स्मार्टफोन", icon: "📱" },
    { label: "लिखना-पढ़ना और गिनती आती हो", icon: "📖" },
    { label: "आयु 18–40 वर्ष", icon: "🎯" },
  ];
  const softSkills = [
    "समय पर पहुँचने की आदत",
    "ग्राहकों से अच्छा बर्ताव",
    "नकदी सही से संभालना",
    "अपने एरिया की अच्छी जानकारी",
  ];

  return (
    <section
      id="selection"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-selection)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="चुनाव — सही पार्टनर कैसे चुनें"
          subtitle="ऐसे लोगों का चुनाव करें जो राम भाजी की तरह क्वालिटी का ध्यान रखें"
        />
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          <FadeInView delay={0} className="lg:col-span-2">
            <GlassCard color="magenta">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <h3
                    className="font-semibold text-xl mb-6 flex items-center gap-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(51, 195, 255, 0.15), rgba(51, 66, 255, 0.15))",
                      }}
                    >
                      ✅
                    </span>
                    बुनियादी ज़रूरतें
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {requirements.map((req, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 rounded-xl transition-colors"
                        style={{ background: "var(--bg-tertiary)" }}
                      >
                        <span className="text-2xl">{req.icon}</span>
                        <span
                          className="font-medium text-sm sm:text-base"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <ImageCard
                  src={IMAGES.deliveryBike}
                  alt="डिलीवरी बाइक"
                  className="w-full lg:w-48 h-36 flex-shrink-0"
                />
              </div>
            </GlassCard>
          </FadeInView>
          <FadeInView delay={0.15}>
            <GlassCard className="h-full" color="magenta">
              <h3
                className="font-semibold text-xl mb-6 flex items-center gap-3"
                style={{ color: "var(--text-primary)" }}
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(234, 51, 255, 0.15), rgba(51, 66, 255, 0.15))",
                  }}
                >
                  💡
                </span>
                सॉफ्ट स्किल्स
              </h3>
              <ul className="space-y-4">
                {softSkills.map((s, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(51, 195, 255, 0.15), rgba(234, 51, 255, 0.15))",
                      }}
                    >
                      <span className="text-xs text-[#EA33FF]">★</span>
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ImageCard
                  src={IMAGES.vegetables}
                  alt="ताज़ी उपज"
                  className="h-36 rounded-xl"
                />
              </div>
            </GlassCard>
          </FadeInView>
        </div>
        <FadeInView delay={0.2}>
          <GlassCard color="magenta">
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: "🆔",
                  title: "पहचान चेक",
                  desc: "आधार, PAN, वोटर ID — ऑनबोर्डिंग से पहले जाँच करें",
                },
                {
                  icon: "👮",
                  title: "पुलिस वेरिफिकेशन",
                  desc: "लोकल नियमों के अनुसार — सुरक्षा और भरोसा बढ़ाता है",
                },
                {
                  icon: "📞",
                  title: "रेफरेंस चेक",
                  desc: "पिछले काम के बारे में जानने के लिए पुराने मालिक से बात",
                },
              ].map((item, i) => (
                <div key={i}>
                  <h4
                    className="font-semibold mb-3 flex items-center gap-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-xs"
                      style={{ background: "rgba(51, 66, 255, 0.15)" }}
                    >
                      {item.icon}
                    </span>
                    {item.title}
                  </h4>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </FadeInView>
      </div>
    </section>
  );
}

function DocsSection() {
  const docs = [
    {
      title: "पहचान के कागजात",
      items: ["आधार कार्ड", "PAN कार्ड", "वोटर ID"],
    },
    { title: "ड्राइविंग लाइसेंस", items: ["मान्य लाइसेंस (दो/चार पहिया)"] },
    {
      title: "गाड़ी के कागजात",
      items: ["रजिस्ट्रेशन", "बीमा", "प्रदूषण सर्टिफिकेट"],
    },
    {
      title: "बैंक डिटेल",
      items: ["खाता नंबर", "IFSC कोड", "पासबुक कॉपी"],
    },
    { title: "फोटो", items: ["3 पासपोर्ट साइज़ फोटो"] },
  ];

  return (
    <section
      id="docs"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-docs)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="कागजात और कानूनी बातें"
          subtitle="सब कुछ सही से हो — पूरे कागजात और कानूनी औपचारिकताएँ पूरी करें"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {docs.map((doc, i) => (
            <GlassCard key={i} delay={i * 0.08} color="blue">
              <h3
                className="font-semibold text-lg mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                {doc.title}
              </h3>
              <ul className="space-y-2">
                {doc.items.map((item, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[#33C3FF]" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
          <FadeInView delay={0.4} className="sm:col-span-2 lg:col-span-3">
            <GlassCard color="blue">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <h3
                    className="font-semibold text-lg mb-4 flex items-center gap-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(51, 66, 255, 0.15), rgba(234, 51, 255, 0.15))",
                      }}
                    >
                      📄
                    </span>
                    समझौता और बीमा
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div
                      className="p-4 rounded-xl"
                      style={{ background: "var(--bg-tertiary)" }}
                    >
                      <h4
                        className="font-medium mb-2"
                        style={{ color: COLORS.cyan }}
                      >
                        डिलीवरी पार्टनर समझौता
                      </h4>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        काम की शर्तें, गोपनीयता, अच्छे व्यवहार के नियम
                      </p>
                    </div>
                    <div
                      className="p-4 rounded-xl"
                      style={{ background: "var(--bg-tertiary)" }}
                    >
                      <h4
                        className="font-medium mb-2"
                        style={{ color: COLORS.magenta }}
                      >
                        गैर-प्रकटीकरण समझौता
                      </h4>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        ग्राहक की जानकारी और काम के तरीकों को गुप्त रखना
                      </p>
                    </div>
                    <div
                      className="p-4 rounded-xl"
                      style={{ background: "var(--bg-tertiary)" }}
                    >
                      <h4
                        className="font-medium mb-2"
                        style={{ color: COLORS.blue }}
                      >
                        बीमा कवरेज
                      </h4>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        एक्सीडेंट और ज़िम्मेदारी का कवर — चाहिए तो ले सकते हैं
                      </p>
                    </div>
                  </div>
                </div>
                <ImageCard
                  src={IMAGES.freshProduce}
                  alt="Fresh produce documentation"
                  className="w-full lg:w-56 h-36 flex-shrink-0"
                />
              </div>
            </GlassCard>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

function TrainingSection() {
  const day1 = [
    {
      title: "राम भाजी के बारे में जानें",
      desc: "कंपनी का इतिहास, मकसद, और असली मतलब — राम भाजी क्यों खास है",
    },
    {
      title: "सामान की पहचान",
      desc: "सब्जियों के प्रकार, रख-रखाव, क्वालिटी चेक करना",
    },
    {
      title: "डिलीवरी के नियम",
      desc: "ऑर्डर उठाना, सही रास्ता चुनना, समय पर पहुँचना, COD संभालना",
    },
    {
      title: "ग्राहक से बात",
      desc: "अच्छे से बोलना, शिकायत सुलझाना, ग्राहक को खुश रखना",
    },
    {
      title: "सुरक्षा और सफाई",
      desc: "अपनी सफाई, गाड़ी की सफाई, सुरक्षित ड्राइविंग, मुसीबत में क्या करें",
    },
  ];
  const day2 = [
    {
      title: "साथ चलना",
      desc: "पक्के राइडर के साथ आधे दिन असली डिलीवरी करके देखना",
    },
    {
      title: "खुद से करें",
      desc: "निगरानी में 5–10 ऑर्डर डिलीवर करें और सुझाव लें",
    },
    {
      title: "ऐप चलाना सीखें",
      desc: "ऑर्डर लेना, पिकअप/डिलीवरी मार्क करना, स्टेटस डालना",
    },
    {
      title: "रास्ते जानें",
      desc: "जरूरी जगहों, पार्किंग, दूसरे रास्तों के बारे में सीखें",
    },
    {
      title: "मुश्किल मौके",
      desc: "लेट डिलीवरी, सामान गुम होने, मुश्किल ग्राहकों को संभालना",
    },
  ];

  return (
    <section
      id="training"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-training)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="ट्रेनिंग प्रोग्राम"
          subtitle="क्लास में पढ़ाई और सड़क पर अभ्यास — 2 दिन का पक्का इंडक्शन"
        />
        <FadeInView delay={0} className="mb-8">
          <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72">
            <img
              src={IMAGES.teamTraining}
              alt="टीम प्रशिक्षण सत्र"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, var(--bg-training), transparent, transparent)",
              }}
            />
            <div className="absolute bottom-6 left-6">
              <p
                className="text-white text-lg sm:text-2xl font-bold max-w-md"
                style={{ textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}
              >
                असली ट्रेनिंग जो कॉन्फिडेंस और ब्रांड से जुड़ाव बढ़ाए
              </p>
            </div>
          </div>
        </FadeInView>
        <div className="grid lg:grid-cols-2 gap-8">
          <GlassCard
            delay={0}
            className="relative overflow-hidden"
            color="cyan"
          >
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-[0.12]"
              style={{
                background: "radial-gradient(circle, #33C3FF, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="px-3 py-1.5 rounded-lg border text-sm font-semibold text-[#33C3FF]"
                  style={{
                    background: "rgba(51, 195, 255, 0.15)",
                    borderColor: "rgba(51, 195, 255, 0.3)",
                  }}
                >
                  दिन 1
                </div>
                <span
                  className="text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  क्लास / ऑनलाइन (4 घंटे)
                </span>
              </div>
              <div className="space-y-5">
                {day1.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <NumberBadge num={i + 1} />
                    <div>
                      <h4
                        className="font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.title}
                      </h4>
                      <p
                        className="text-sm mt-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
          <GlassCard
            delay={0.15}
            className="relative overflow-hidden"
            color="cyan"
          >
            <div
              className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-[0.12]"
              style={{
                background: "radial-gradient(circle, #EA33FF, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="px-3 py-1.5 rounded-lg border text-sm font-semibold text-[#EA33FF]"
                  style={{
                    background: "rgba(234, 51, 255, 0.15)",
                    borderColor: "rgba(234, 51, 255, 0.3)",
                  }}
                >
                  दिन 2
                </div>
                <span
                  className="text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  प्रैक्टिकल / सड़क (4–6 घंटे)
                </span>
              </div>
              <div className="space-y-5">
                {day2.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <NumberBadge num={i + 1} />
                    <div>
                      <h4
                        className="font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.title}
                      </h4>
                      <p
                        className="text-sm mt-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function OnboardingProcessSection() {
  const steps = [
    {
      title: "फॉर्म और इंटरव्यू",
      desc: "फॉर्म लें, सही उम्मीदवार चुनें, बातचीत और इरादे देखें",
      responsible: "फ्रैंचाइज़ी मैनेजर",
    },
    {
      title: "कागजात और करार",
      desc: "कागजात जाँचें, समझौता और NDA कराएँ; यूनिफ़ॉर्म और ID दें",
      responsible: "एडमिन",
    },
    {
      title: "ट्रेनिंग प्रोग्राम (2 दिन)",
      desc: "पहले क्लास में पढ़ाई, फिर साथ चलना और असली डिलीवरी",
      responsible: "ट्रेनर",
    },
    {
      title: "ज़ोन और बडी सिस्टम",
      desc: "डिलीवरी एरिया और रूट दें; एक्सपीरियंस्ड राइडर के साथ धीरे-धीरे शुरू करें",
      responsible: "ऑपरेशन हेड / सुपरवाइज़र",
    },
    {
      title: "काम का जायज़ा",
      desc: "1 हफ्ते और 1 महीने बाद प्रोग्रेस चेक करें",
      responsible: "फ्रैंचाइज़ी मैनेजर",
    },
  ];

  return (
    <section
      id="onboarding"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-onboarding)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="शामिल होने की प्रक्रिया"
          subtitle="फॉर्म भरने से लेकर डिलीवरी शुरू करने तक — आसान कदम-दर-कदम सफर"
        />
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <StepTimeline steps={steps} />
          </div>
          <div className="space-y-6">
            <GlassCard color="magenta">
              <h3
                className="font-semibold text-lg mb-4 flex items-center gap-2"
                style={{ color: "var(--text-primary)" }}
              >
                <span className="text-xl">📊</span>
                एक नज़र में प्रक्रिया
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "2 दिन", label: "ट्रेनिंग का समय" },
                  { value: "5 चरण", label: "कुल स्टेप्स" },
                  { value: "4+ लोग", label: "टीम में शामिल" },
                  { value: "1 हफ्ता", label: "बडी के साथ" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl text-center"
                    style={{ background: "var(--bg-tertiary)" }}
                  >
                    <p className="text-xl font-bold bg-gradient-to-r from-[#33C3FF] to-[#EA33FF] bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
            <div className="grid grid-cols-2 gap-4">
              <ImageCard
                src={IMAGES.teamTraining}
                alt="शामिल होने की प्रक्रिया"
                className="h-36 rounded-xl"
              />
              <ImageCard
                src={IMAGES.deliveryBike}
                alt="डिलीवरी तैयारी"
                className="h-36 rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PerformanceSection() {
  const kpis = [
    { label: "समय पर डिलीवरी", target: ">98%", color: "#33C3FF" },
    { label: "ग्राहक रेटिंग", target: "4.8+ स्टार", color: "#EA33FF" },
    { label: "सही ऑर्डर", target: "100%", color: "#3342FF" },
    { label: "नकदी मिलान", target: "कोई गलती नहीं", color: "#33C3FF" },
    { label: "रोज़ हाज़िरी", target: "100%", color: "#EA33FF" },
  ];

  return (
    <section
      id="performance"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-performance)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="काम की जाँच और इनाम"
          subtitle="डेटा के आधार पर काम ट्रैक करें — और अच्छा करने पर इनाम पाएँ"
        />
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <GlassCard delay={0} color="blue">
            <h3
              className="font-semibold text-xl mb-6 flex items-center gap-3"
              style={{ color: "var(--text-primary)" }}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(51, 195, 255, 0.15), rgba(51, 66, 255, 0.15))",
                }}
              >
                📊
              </span>
              काम के पैमाने
            </h3>
            <div className="space-y-4">
              {kpis.map((kpi, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {kpi.label}
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: kpi.color }}
                    >
                      {kpi.target}
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: "var(--bg-tertiary)" }}
                  >
                    <div
                      className="h-full rounded-full origin-left"
                      style={{
                        background: `linear-gradient(90deg, ${kpi.color}, ${kpi.color}88)`,
                        width:
                          i === 0
                            ? "98%"
                            : i === 1
                              ? "96%"
                              : i === 2
                                ? "99%"
                                : i === 3
                                  ? "97%"
                                  : "95%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard delay={0.15} color="blue">
            <h3
              className="font-semibold text-xl mb-6 flex items-center gap-3"
              style={{ color: "var(--text-primary)" }}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(234, 51, 255, 0.15), rgba(51, 66, 255, 0.15))",
                }}
              >
                🎁
              </span>
              इनाम और कमाई
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "बेस सैलरी + हर डिलीवरी पर कमीशन",
                  desc: "हर डिलीवरी पर पक्की कमाई",
                },
                {
                  label: "समय पर पहुँचने का बोनस",
                  desc: "समय सही रहने पर हफ्ते का बोनस",
                },
                {
                  label: "महीने का परफॉरमेंस बोनस",
                  desc: "ग्राहक रेटिंग के हिसाब से",
                },
                {
                  label: "रेफरल बोनस",
                  desc: "नए डिलीवरी पार्टनर लाने पर इनाम",
                },
              ].map((inc, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl transition-all"
                  style={{ background: "var(--bg-tertiary)" }}
                >
                  <h4
                    className="font-medium text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {inc.label}
                  </h4>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {inc.desc}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        <FadeInView delay={0.2}>
          <GlassCard color="blue">
            <h3
              className="font-semibold text-lg mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              फीडबैक लूप
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  icon: "📅",
                  title: "साप्ताहिक जांच",
                  desc: "पर्यवेक्षक के साथ एक-एक बैठक",
                },
                {
                  icon: "📈",
                  title: "मासिक समीक्षा",
                  desc: "फ्रैंचाइज़ी प्रबंधक के साथ गहन समीक्षा",
                },
                {
                  icon: "⭐",
                  title: "ग्राहक फीडबैक",
                  desc: "गुमनाम रेटिंग पारदर्शी रूप से साझा की गई",
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: "var(--bg-tertiary)" }}
                >
                  <span className="text-xl">{f.icon}</span>
                  <div>
                    <h4
                      className="font-medium text-sm"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {f.title}
                    </h4>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </FadeInView>
      </div>
    </section>
  );
}

function RetentionSection() {
  return (
    <section
      id="retention"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-retention)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="पार्टनर को संभालना और बढ़ाना"
          subtitle="सिर्फ नौकरी नहीं, बल्कि करियर बनाना — तारीफ, मदद और लगातार सीखने के साथ"
        />
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <FadeInView delay={0} className="lg:col-span-2">
            <GlassCard className="h-full" color="cyan">
              <h3
                className="font-semibold text-xl mb-6 flex items-center gap-3"
                style={{ color: "var(--text-primary)" }}
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(51, 195, 255, 0.15), rgba(234, 51, 255, 0.15))",
                  }}
                >
                  🚀
                </span>
                करियर पथ
              </h3>
              <div className="space-y-5">
                {[
                  {
                    role: "सीनियर डिलीवरी एक्जीक्यूटिव",
                    desc: "नए लोगों को सिखाएँ, अच्छे रूट संभालें",
                  },
                  {
                    role: "डिलीवरी सुपरवाइज़र",
                    desc: "5–10 राइडर्स की टीम संभालें",
                  },
                  {
                    role: "ऑपरेशन कोऑर्डिनेटर",
                    desc: "रोज़ के काम में फ्रैंचाइज़ी मैनेजर की मदद करें",
                  },
                ].map((c, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all group"
                    style={{ background: "var(--bg-tertiary)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(51, 195, 255, 0.1), rgba(234, 51, 255, 0.1))",
                        border: "1px solid rgba(51, 195, 255, 0.2)",
                      }}
                    >
                      <span className="text-lg">⬆️</span>
                    </div>
                    <div>
                      <h4
                        className="font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {c.role}
                      </h4>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {c.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </FadeInView>
          <div className="space-y-6">
            <FadeInView delay={0.1}>
              <GlassCard color="cyan">
                <h3
                  className="font-semibold text-lg mb-4 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="text-lg">🏆</span>
                  तारीफ और सम्मान
                </h3>
                <ul className="space-y-3">
                  {[
                    '"महीने का डिलीवरी स्टार" — सर्टिफिकेट + इनाम',
                    "सबसे अच्छे काम पर सालाना पुरस्कार",
                  ].map((r, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA33FF] mt-1.5 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </FadeInView>
            <FadeInView delay={0.2}>
              <GlassCard color="cyan">
                <h3
                  className="font-semibold text-lg mb-4 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="text-lg">💪</span>
                  सेहत और मदद
                </h3>
                <ul className="space-y-3">
                  {[
                    "हब पर पानी और आराम की जगह",
                    "फर्स्ट एड किट और इमरजेंसी कॉन्टैक्ट",
                    "समय-समय पर हेल्थ चेकअप (अगर चाहें तो)",
                  ].map((w, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#33C3FF] mt-1.5 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </FadeInView>
            <FadeInView delay={0.3}>
              <GlassCard color="cyan">
                <h3
                  className="font-semibold text-lg mb-4 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="text-lg">📚</span>
                  लगातार सीखते रहना
                </h3>
                <ul className="space-y-3">
                  {[
                    "हर तीन महीने में रिफ्रेशर क्लास",
                    "नए प्रोडक्ट और नियमों की जानकारी",
                    "मौसमी सब्जियों के बारे में टिप्स",
                  ].map((l, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3342FF] mt-1.5 flex-shrink-0" />
                      {l}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </FadeInView>
          </div>
        </div>
        <FadeInView delay={0.3}>
          <ImageCard
            src={IMAGES.growth}
            alt="टीम विकास और सहयोग"
            className="w-full h-56 rounded-2xl"
          />
        </FadeInView>
      </div>
    </section>
  );
}

function ChecklistSection() {
  const items = [
    "स्थानीय भर्ती योजना बनाएं",
    "साक्षात्कार और प्रशिक्षण स्थान तैयार करें",
    "प्रशिक्षण सामग्री तैयार करें (हैंडबुक, वीडियो, स्लाइड्स)",
    "एक प्रशिक्षक/पर्यवेक्षक नियुक्त करें",
    "यूनिफ़ॉर्म, ID कार्ड और डिलीवरी बैग की व्यवस्था करें",
    "डिलीवरी ऐप इंस्टॉल और परीक्षण करें",
    "डिलीवरी ज़ोन और रूट परिभाषित करें",
    "प्रदर्शन समीक्षा के लिए शेड्यूल बनाएं",
  ];

  return (
    <section
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-checklist)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="काम शुरू करने की चेकलिस्ट"
          subtitle="इस प्लान को लगाने के लिए फ्रैंचाइज़ी को जो कुछ चाहिए"
        />
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <GlassCard delay={0} color="magenta">
            <div className="grid sm:grid-cols-2 gap-4">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all"
                  style={{ background: "var(--bg-tertiary)" }}
                >
                  <div className="w-5 h-5 rounded-md border border-[#33C3FF]/40 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-sm bg-[#33C3FF]" />
                  </div>
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
          <FadeInView delay={0.15}>
            <ImageCard
              src={IMAGES.vegetables}
              alt="ताज़ी राम भाजी उपज"
              className="h-full min-h-[280px] rounded-2xl"
            />
          </FadeInView>
        </div>
        <div className="mt-16 text-center">
          <p
            className="text-base sm:text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            यह प्लान छोटा-बड़ा हो सकता है — जैसे-जैसे फ्रैंचाइज़ी बढ़े,
            इसे और आउटलेट पर भी लगा सकते हैं। इससे सर्विस और ब्रांड एक जैसा
            रहेगा, जिससे ग्राहक जुड़े रहेंगे और और फ्रैंचाइज़ी बढ़ेगी।
          </p>
        </div>
      </div>
    </section>
  );
}

function OnboardingFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    zone: "",
    availability: "",
    vehicle: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.agree) return;
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 border";
  const inputStyle = {
    background: "var(--bg-secondary)",
    color: "var(--text-primary)",
    borderColor: "var(--border-subtle)",
  };

  return (
    <section
      id="form"
      className="py-24 sm:py-32 rounded-[2rem]"
      style={{ background: "var(--bg-form)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="डिलीवरी पार्टनर फॉर्म"
          subtitle="नीचे फॉर्म भरें — हमारी टीम 24 घंटे में आपको कॉल करेगी"
        />
        {submitted ? (
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="w-20 h-20 rounded-full bg-[#33C3FF]/10 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-[#33C3FF]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3
              className="text-2xl font-bold mb-3"
              style={{
                fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
                color: "var(--text-primary)",
              }}
            >
              फॉर्म सफलतापूर्वक जमा!
            </h3>
            <p className="text-base" style={{ color: "var(--text-secondary)" }}>
              शुक्रिया! हमारी टीम जल्द ही आपको कॉल करेगी। कृपया अपना फोन चेक
              करते रहें।
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid lg:grid-cols-5 gap-8 items-start"
          >
            <div className="lg:col-span-3">
              <GlassCard color="blue">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      पूरा नाम *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="अपना नाम लिखें"
                      className={inputClass}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      मोबाइल नंबर *
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      type="tel"
                      className={inputClass}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      ईमेल
                    </label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      type="email"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      पता
                    </label>
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="अपना पूरा पता लिखें"
                      rows={2}
                      className={inputClass + " resize-none"}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      शहर
                    </label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="शहर का नाम"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      पसंदीदा ज़ोन
                    </label>
                    <select
                      name="zone"
                      value={form.zone}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                    >
                      <option value="">चुनें</option>
                      <option value="north">उत्तरी क्षेत्र</option>
                      <option value="south">दक्षिणी क्षेत्र</option>
                      <option value="east">पूर्वी क्षेत्र</option>
                      <option value="west">पश्चिमी क्षेत्र</option>
                      <option value="central">मध्य क्षेत्र</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      उपलब्धता
                    </label>
                    <select
                      name="availability"
                      value={form.availability}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                    >
                      <option value="">चुनें</option>
                      <option value="full">पूर्णकालिक</option>
                      <option value="part">अंशकालिक</option>
                      <option value="weekend">केवल सप्ताहांत</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--text-primary)" }}
                    >
                      वाहन
                    </label>
                    <div className="flex gap-4">
                      {["हाँ", "नहीं"].map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-2 cursor-pointer text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <input
                            type="radio"
                            name="vehicle"
                            value={opt}
                            checked={form.vehicle === opt}
                            onChange={handleChange}
                            className="accent-[#33C3FF]"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="agree"
                        checked={form.agree}
                        onChange={handleChange}
                        className="mt-1 accent-[#33C3FF]"
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        मैं सारे नियमों से सहमत हूँ *
                      </span>
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <GlowButton type="submit">फॉर्म जमा करें</GlowButton>
                  </div>
                </div>
              </GlassCard>
            </div>
            <FadeInView className="lg:col-span-2 lg:sticky lg:top-24">
              <ImageCard
                src={IMAGES.deliveryGuy}
                alt="डिलीवरी पार्टनर"
                className="h-full min-h-[400px] rounded-2xl"
              />
            </FadeInView>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="relative py-12"
      style={{ borderTop: "1px solid var(--border-subtle)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#logoGradFooter)" />
              <path d="M8 16l5-5 4 4 7-7 3 3-10 10-4-4-5 5-3-3z" fill="white" />
              <defs>
                <linearGradient
                  id="logoGradFooter"
                  x1="0"
                  y1="0"
                  x2="32"
                  y2="32"
                >
                  <stop stopColor="#33C3FF" />
                  <stop offset="0.5" stopColor="#EA33FF" />
                  <stop offset="1" stopColor="#3342FF" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-lg font-bold bg-gradient-to-r from-[#33C3FF] via-[#EA33FF] to-[#3342FF] bg-clip-text text-transparent">
              Ram Bhaji
            </span>
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              | नए पार्टनर गाइड
            </span>
          </div>
          <p
            className="text-sm text-center"
            style={{ color: "var(--text-muted)" }}
          >
            &copy; {new Date().getFullYear()} राम भाजी फ्रैंचाइज़ी संचालन।
            सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <FloatingOrbs />
      {/* <ScrollProgress /> */}
      <Navbar />
      <HeroSection />
      <RecruitmentSection />
      <SelectionSection />
      <DocsSection />
      <TrainingSection />
      <OnboardingProcessSection />
      <PerformanceSection />
      <RetentionSection />
      <ChecklistSection />
      <OnboardingFormSection />
      <Footer />
    </div>
  );
}

export default App;

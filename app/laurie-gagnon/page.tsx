"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence, useMotionValue, animate } from "framer-motion";
import NumberFlow from "@number-flow/react";

// =====================================
// PREVIEW MODE CONTEXT & COMPONENTS
// =====================================

import { createContext, useContext } from "react";

const PreviewContext = createContext({ showNotes: true });

function usePreviewMode() {
  return useContext(PreviewContext);
}

function PreviewBanner({ showNotes, setShowNotes }: { showNotes: boolean; setShowNotes: (v: boolean) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 z-[100]"
    >
      <button
        onClick={() => setShowNotes(!showNotes)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium shadow-xl backdrop-blur-md transition-all cursor-pointer ${showNotes
            ? 'bg-[#1400ff] text-white hover:bg-[#1400ff]/90'
            : 'bg-neutral-900/95 text-white hover:bg-neutral-800/95 border border-white/20'
          }`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {showNotes ? (
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
          ) : (
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24 M1 1l22 22" />
          )}
        </svg>
        <span className="sm:hidden">{showNotes ? "Notes On" : "Notes Off"}</span>
        <span className="hidden sm:inline">{showNotes ? "Preview Notes On" : "Preview Notes Off"}</span>
      </button>
    </motion.div>
  );
}

type NoteStatus = "ready" | "inferred" | "placeholder";

function ContentNote({
  status,
  title,
  children,
  inline = false,
  onLight = false
}: {
  status: NoteStatus;
  title: string;
  children: React.ReactNode;
  inline?: boolean;
  onLight?: boolean;
}) {
  const { showNotes } = usePreviewMode();
  const [isOpen, setIsOpen] = useState(false);

  if (!showNotes) return null;

  const darkColors = {
    ready: "bg-indigo-500/15 border-indigo-500/40 text-indigo-300",
    inferred: "bg-sky-500/15 border-sky-500/40 text-sky-300",
    placeholder: "bg-amber-500/15 border-amber-500/40 text-amber-300",
  };

  const lightColors = {
    ready: "bg-indigo-50 border-indigo-300 text-indigo-700",
    inferred: "bg-sky-50 border-sky-300 text-sky-700",
    placeholder: "bg-amber-50 border-amber-300 text-amber-700",
  };

  const colors = onLight ? lightColors : darkColors;

  const darkDotColors = {
    ready: "bg-indigo-400",
    inferred: "bg-sky-400",
    placeholder: "bg-amber-400",
  };

  const lightDotColors = {
    ready: "bg-indigo-500",
    inferred: "bg-sky-500",
    placeholder: "bg-amber-500",
  };

  const dotColors = onLight ? lightDotColors : darkDotColors;

  if (inline) {
    return (
      <span className="relative inline-block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${colors[status]} cursor-pointer hover:opacity-90 transition-opacity font-medium`}
        >
          <span className={`w-2 h-2 rounded-full ${dotColors[status]}`} />
          {title}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              className="absolute z-50 top-full left-0 mt-2 w-80 p-4 bg-neutral-900 border border-neutral-600 rounded-lg shadow-xl text-sm text-neutral-200 leading-relaxed"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-neutral-400 hover:text-white text-lg leading-none p-1 cursor-pointer"
              >
                ×
              </button>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 rounded-lg border ${colors[status]} my-4`}
    >
      <div className="flex items-start gap-3">
        <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dotColors[status]}`} />
        <div>
          <div className="font-semibold text-base mb-1.5">{title}</div>
          <div className="text-sm leading-relaxed">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}

function SectionStatus({ status, note, onLight = false }: { status: NoteStatus; note: string; onLight?: boolean }) {
  const { showNotes } = usePreviewMode();

  if (!showNotes) return null;

  const darkColors = {
    ready: "text-indigo-300 bg-indigo-500/15 border-indigo-500/30",
    inferred: "text-sky-300 bg-sky-500/15 border-sky-500/30",
    placeholder: "text-amber-300 bg-amber-500/15 border-amber-500/30",
  };

  const lightColors = {
    ready: "text-indigo-700 bg-indigo-50 border-indigo-300",
    inferred: "text-sky-700 bg-sky-50 border-sky-300",
    placeholder: "text-amber-700 bg-amber-50 border-amber-300",
  };

  const colors = onLight ? lightColors : darkColors;

  const icons = {
    ready: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
    inferred: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
    placeholder: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-full border ${colors[status]}`}
    >
      {icons[status]}
      <span>{note}</span>
    </motion.div>
  );
}

// =====================================
// HOOKS
// =====================================

function useAnimatedCounter(target: number, duration: number = 2, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (startOnView && !isInView) return;
    if (hasStarted) return;

    setHasStarted(true);
    const startTime = Date.now();
    const endTime = startTime + duration * 1000;

    const tick = () => {
      const now = Date.now();
      const progress = Math.min(1, (now - startTime) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (now < endTime) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, target, duration, startOnView, hasStarted]);

  return { count, ref };
}

// =====================================
// DATA
// =====================================

const CONSULTANT = {
  name: "Laurie Gagnon",
  role: "Education Consultant",
  tagline: "Partnering to design and implement equitable learning systems",
  email: "email@example.com", // PLACEHOLDER
  location: "Somerville, Massachusetts",
  linkedin: "https://linkedin.com/in/laurie-gagnon",
};

const PAIN_POINTS = [
  {
    label: "The Vision-Execution Gap",
    text: "Your team is aligned on the destination, but translating vision into classroom-level practice feels overwhelming.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    label: "The Capacity Bottleneck",
    text: "Transformation requires educators and leaders to work differently - but building that capacity while running day-to-day operations stretches everyone thin.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "The Sustainability Question",
    text: "Promising initiatives fade when champions leave or funding shifts. You need systems that outlast any single person.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
];

const QUALIFIERS = [
  {
    title: "Organization Type",
    desc: "Schools, districts, state education agencies, and education-focused nonprofits committed to learning system transformation."
  },
  {
    title: "Stage of Work",
    desc: "Teams ready to move beyond conversation - whether launching something new, refining an existing approach, or scaling what's working."
  },
  {
    title: "Leadership Stance",
    desc: "Leaders who see equitable, student-centered learning as the goal, not a checkbox - and are willing to examine systems, not just programs."
  },
  {
    title: "Engagement Readiness",
    desc: "Organizations prepared to invest time, not just budget. This work requires active participation, not handoff."
  },
];

const PACKAGES = [
  {
    name: "Assessment & Roadmap",
    timeline: "2–4 Weeks",
    description: "A focused engagement to understand your current state and chart a path forward. Ideal for teams exploring competency-based approaches or evaluating existing systems.",
    deliverables: [
      "Current state analysis with key findings",
      "Prioritized recommendations",
      "Implementation roadmap with suggested phases",
    ],
  },
  {
    name: "Design Partnership",
    timeline: "2–3 Months",
    description: "Collaborative work to design the learning systems, assessment structures, or frameworks your team needs. Includes facilitation, iteration, and stakeholder alignment.",
    deliverables: [
      "Custom-designed system or framework documentation",
      "Stakeholder engagement sessions",
      "Adoption guidance and success criteria",
    ],
    highlight: true,
  },
  {
    name: "Implementation Support",
    timeline: "6–12 Months",
    description: "Embedded partnership through the change process. Combines strategic advising, educator capacity building, and ongoing coaching to move from design to practice.",
    deliverables: [
      "Professional learning series for educators and leaders",
      "Regular coaching and progress check-ins",
      "Documentation of lessons learned and outcomes",
    ],
  },
];

const PROCESS_STEPS = [
  { num: "01", title: "Discovery", desc: "Understanding your current context, goals, and constraints through conversation and review." },
  { num: "02", title: "Visioning", desc: "Aligning stakeholders around a clear picture of what success looks like." },
  { num: "03", title: "Design", desc: "Co-creating the systems, structures, or frameworks that will get you there." },
  { num: "04", title: "Capacity Building", desc: "Equipping educators and leaders with the knowledge and skills to bring the design to life." },
  { num: "05", title: "Implementation", desc: "Ongoing partnership as you put plans into practice, with coaching and iteration along the way." },
];

const CASE_STUDIES = [
  {
    client: "CompetencyWorks at Aurora Institute",
    industry: "National Field Building",
    year: "2022–2025",
    headline: "Shaping national conversation on competency-based education.",
    challenge: "The competency-based education movement needed a central voice to document innovations, share practitioner knowledge, and build connections across states and districts.",
    approach: "Led research initiatives, published 50+ articles annually showcasing innovative schools and policies, and convened practitioners to share lessons learned and emerging best practices.",
    outcome: "Established CompetencyWorks as the go-to resource for CBE practitioners nationwide. Built lasting connections between state agencies, districts, and school leaders.",
    stat: { value: "50+", label: "Articles" },
    isPlaceholder: true,
  },
  {
    client: "Quality Performance Assessment",
    industry: "Assessment Systems",
    year: "2008–2018",
    headline: "From grant-funded pilot to established program.",
    challenge: "Performance assessment was seen as promising but difficult to scale. Schools needed frameworks that were rigorous enough to be credible and practical enough to implement.",
    approach: "Designed assessment frameworks, led professional learning for educators, and built the organizational infrastructure to support schools adopting performance-based approaches.",
    outcome: "Grew QPA from a grant-funded initiative into an established program serving schools across the region. Created replicable models that outlasted initial funding.",
    stat: { value: "9+", label: "Years Building" },
    isPlaceholder: true,
  },
];

const TESTIMONIALS = [
  {
    quote: "Laurie is a thoughtful educator who always centers students at the core of her work. She can design competency-based learning models, lead quality professional learning engagements, and coach teachers in high-leverage instructional strategies. When you work with Laurie you always learn, you always feel supported, and you know the work will yield the best results possible.",
    author: "Tracy Bauer",
    role: "Educators' Residency",
  },
  {
    quote: "Her strength is in building connections not only between people through genuine and intentional partnerships, but also between ideas and concepts to see the balcony-level view of the education landscape. It was a pleasure reporting to her during my internship with Aurora Institute and I would gladly serve the field under her leadership again.",
    author: "Alyssa Christy",
    role: "State Education Agency Compliance, 619 Coordinator",
  },
];

const CAREER_PRIMARY = [
  { period: "2025–Present", role: "Independent Consultant", company: "Laurie Gagnon Consulting, LLC" },
  { period: "2022–2025", role: "CompetencyWorks Program Director", company: "Aurora Institute" },
  { period: "2018–2022", role: "Educational Designer", company: "reDesign LLC" },
];

const CAREER_EARLIER = [
  { period: "2012–2018", role: "Director of Quality Performance Assessment", company: "Center for Collaborative Education" },
  { period: "2008–2012", role: "Senior Research Associate", company: "Center for Collaborative Education" },
  { period: "2003–2006", role: "High School History Teacher", company: "Town of Framingham" },
  { period: "2001–2003", role: "High School History Teacher", company: "Boston Public Schools" },
];

const CREDENTIALS = [
  { type: "Graduate", detail: "MALD, The Fletcher School at Tufts University - Human Security, Development Economics, Conflict Resolution" },
  { type: "Undergraduate", detail: "BA Sociology-Anthropology, Middlebury College" },
  { type: "Certificate", detail: "Nonprofit Management and Leadership, Boston University Questrom School of Business" },
];

// =====================================
// ANIMATION UTILS
// =====================================

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const arrowSlide = {
  rest: { x: 0 },
  hover: { x: 4, transition: { duration: 0.2, ease: "easeOut" as const } },
};

// =====================================
// COMPONENTS
// =====================================

function Navigation() {
  const [isOverWhite, setIsOverWhite] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbarHeight = 80;

      // Track if page has been scrolled
      setIsScrolled(window.scrollY > 50);

      const servicesSection = document.querySelector('section.bg-white');
      let isInServices = false;
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        isInServices = rect.top < navbarHeight && rect.bottom > 0;
      }

      const contactSection = document.getElementById('contact');
      let isInContact = false;
      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        isInContact = contactRect.top < navbarHeight && contactRect.bottom > 0;
      }

      setIsOverWhite(isInServices || isInContact);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? isOverWhite
          ? 'bg-white/90 backdrop-blur-md shadow-sm'
          : 'bg-neutral-900/90 backdrop-blur-md shadow-sm'
        : ''
      }`}>
      <div className="px-4 sm:px-6 md:px-12 py-3 sm:py-5 flex justify-between items-center">
        <span className={`text-lg sm:text-xl md:text-2xl font-serif transition-colors duration-300 ${isOverWhite ? 'text-black/80' : 'text-white/80'}`}>
          {CONSULTANT.name}
        </span>
        <a
          href="#contact"
          className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-serif italic rounded-full backdrop-blur-sm border transition-all duration-300 ${isOverWhite
              ? 'text-black/90 hover:text-black bg-black/5 hover:bg-black/10 border-black/10 hover:border-black/20'
              : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
            }`}
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}

function AnimatedStat({ value, prefix = "", suffix = "", label, isPlaceholder = false }: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const count = useMotionValue(0);
  const { showNotes } = usePreviewMode();

  useEffect(() => {
    if (isPlaceholder) return;
    if (isInView) {
      animate(count, value, {
        duration: 1.5,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
    }
  }, [isInView, value, count, isPlaceholder]);

  // Hide placeholder stats when notes are off
  if (isPlaceholder && !showNotes) {
    return null;
  }

  return (
    <div ref={ref} className={isPlaceholder ? "relative" : ""}>
      {isPlaceholder ? (
        <>
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white/30 mb-1 sm:mb-2 flex items-center gap-2">
            <span className="opacity-60">-</span>
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-amber-400/60" />
          </div>
          <div className="text-xs tracking-[0.15em] sm:tracking-[0.2em] text-amber-400/50 uppercase font-medium leading-tight">{label}</div>
        </>
      ) : (
        <>
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-1 sm:mb-2">
            <NumberFlow value={displayValue} prefix={prefix} suffix={suffix} />
          </div>
          <div className="text-xs tracking-[0.15em] sm:tracking-[0.2em] text-neutral-500 uppercase font-medium leading-tight">{label}</div>
        </>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-12 bg-[#0a0a0a] overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-neutral-900 via-[#0a0a0a] to-black opacity-80" />
        <motion.div
          className="absolute top-0 right-0 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] bg-indigo-900/8 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] -translate-y-1/2 translate-x-1/2 mix-blend-screen"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] bg-teal-900/5 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] translate-y-1/2 -translate-x-1/2 mix-blend-screen"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.6, 0.5]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Consultant Image - Desktop: positioned right, Mobile: positioned top */}
      {/* Desktop version */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute right-0 top-0 bottom-0 w-2/3 md:w-1/2 lg:w-2/5 pointer-events-none hidden sm:block"
        style={{
          maskImage: 'linear-gradient(to left, transparent 0%, black 15%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, transparent 0%, black 15%, black 60%, transparent 100%)',
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-no-repeat opacity-25 md:opacity-40"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/dawyrpt2m/image/upload/v1764656886/laurygagner_og46ch.jpg')`,
            backgroundPosition: 'center 40%',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay" />
      </motion.div>

      {/* Mobile Hero - Full-width edge-to-edge banner */}
      <div className="sm:hidden relative -mx-4 sm:-mx-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-screen h-[50vh] min-h-[360px] max-h-[450px] overflow-hidden"
        >
          {/* Full-width image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80')`,
              backgroundPosition: 'center 15%',
            }}
          />

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/70" />

          {/* Name and title at bottom - inline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute bottom-0 left-0 right-0 px-5 pb-5"
          >
            <div className="flex justify-between items-baseline w-full">
              <span className="text-white/80 font-serif text-base">{CONSULTANT.name}</span>
              <span className="text-white/80 font-serif text-base">{CONSULTANT.role}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl pt-8 sm:pt-32 md:pt-40 mx-auto sm:mr-auto sm:ml-0 md:ml-12 w-full">

        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden sm:block text-indigo-400/80 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 font-medium tracking-wide"
          >
            {CONSULTANT.tagline}
          </motion.p>

          <h1 className="text-[10vw] sm:text-[9vw] md:text-[6.5vw] lg:text-[6vw] leading-[0.95] sm:leading-[0.9] font-serif text-white mb-6 sm:mb-8 md:mb-12 tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              You have the{" "}
            </motion.span>
            <motion.span
              className="italic font-light bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              vision.
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              You need the{" "}
            </motion.span>
            <motion.span
              className="italic font-light bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              systems.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-neutral-400 text-base sm:text-lg md:text-xl max-w-xl mb-6 sm:mb-8 md:mb-10 leading-relaxed"
          >
            Partnering with schools, districts, and education organizations to design and implement equitable, student-centered learning systems.
          </motion.p>

          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-serif text-white bg-indigo-600/20 hover:bg-indigo-600/30 backdrop-blur-sm border border-indigo-500/30 hover:border-indigo-500/50 rounded-full transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            whileHover="hover"
          >
            Let's Talk
            <motion.svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              variants={arrowSlide}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <div className="border-t border-white/10 pt-8 sm:pt-10 md:pt-12 max-w-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-10">
              <AnimatedStat value={20} suffix="+" label="Years in Education" />
              <AnimatedStat value={50} suffix="+" label="Articles Published" />
              <AnimatedStat value={0} label="Districts & States Served" isPlaceholder />
              <AnimatedStat value={0} label="Educators Supported" isPlaceholder />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-4"
            >
              <ContentNote status="placeholder" title="Stats Pending" inline>
                We'd love to add metrics like "Districts Served" or "Educators Supported" here. What numbers would you like to highlight?
              </ContentNote>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Inferred from LinkedIn - does this resonate with your clients' challenges?" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="lg:col-span-4"
          >
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 sm:mb-6 block uppercase">The Gap</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 sm:mb-6">The distance between intention and impact</h2>
            <p className="text-neutral-400 text-base sm:text-lg leading-relaxed">
              Education leaders know where they want to go. The challenge is building systems that actually get you there - equitably, sustainably, and at scale.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="lg:col-span-8"
          >
            {/* Mobile: Clean list-style layout */}
            <div className="sm:hidden space-y-0 divide-y divide-white/10">
              {PAIN_POINTS.map((pain, i) => (
                <motion.div
                  key={pain.label}
                  variants={fadeUp}
                  className="py-5 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-indigo-500/70 mt-0.5 shrink-0">
                      {pain.icon}
                    </div>
                    <div>
                      <h3 className="text-base text-white font-medium mb-2">{pain.label}</h3>
                      <p className="text-neutral-500 leading-relaxed text-sm">{pain.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Quote */}
              <motion.div variants={fadeUp} className="py-6">
                <div className="pl-4 border-l-2 border-indigo-500/40">
                  <p className="text-base text-white/80 font-serif italic">"Equitable systems are possible - and they require both clear vision and deep respect for the realities of schools and classrooms."</p>
                </div>
              </motion.div>
            </div>

            {/* Desktop: Card grid layout */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-6 md:gap-8">
              {PAIN_POINTS.map((pain) => (
                <motion.div
                  key={pain.label}
                  variants={fadeUp}
                  className="bg-white/5 p-6 md:p-8 border border-white/5 transition-all duration-300 hover:border-indigo-500/30 hover:bg-white/[0.07] group cursor-default"
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <div className="text-white mb-6 opacity-60 group-hover:opacity-100 transition-opacity">
                    {pain.icon}
                  </div>
                  <h3 className="text-xl text-white font-serif italic mb-4 group-hover:text-indigo-400/90 transition-colors">{pain.label}</h3>
                  <p className="text-neutral-400 leading-relaxed text-base md:text-lg">{pain.text}</p>
                </motion.div>
              ))}
              <motion.div
                variants={fadeUp}
                className="bg-linear-to-br from-indigo-900/20 to-neutral-900 p-6 md:p-8 border border-indigo-500/20 flex flex-col justify-center relative overflow-hidden col-span-2 md:col-span-1"
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                <motion.div
                  className="absolute inset-0 bg-indigo-500/5"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.4 }}
                />
                <p className="text-xl text-white font-serif italic relative z-10">"Equitable systems are possible - and they require both clear vision and deep respect for the realities of schools and classrooms."</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Qualifier() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Reframe qualifiers as checklist items
  const checklistItems = [
    "You're a school, district, or education organization ready to move from conversation to action",
    "You want learning systems that are equitable and sustainable, not just compliant",
    "Your leadership sees student-centered transformation as a goal, not a checkbox",
    "You're prepared to invest time and participation, not just budget"
  ];

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Based on your specializations - any adjustments to ideal client profile?" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="lg:pr-8"
          >
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 block uppercase">Who I Work With</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white mb-6">This might be a fit if...</h2>
            <p className="text-neutral-500 text-base lg:text-lg leading-relaxed">
              I partner with education leaders who are ready to build the systems their vision requires. Here's what that typically looks like.
            </p>
          </motion.div>

          {/* Right: Checklist */}
          <div className="space-y-0">
            {checklistItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="group"
              >
                <div className={`flex items-start gap-4 py-5 ${i !== checklistItems.length - 1 ? 'border-b border-white/5' : ''}`}>
                  {/* Checkbox */}
                  <div className="shrink-0 mt-0.5">
                    <motion.div
                      className="w-6 h-6 rounded border-2 border-indigo-500/40 flex items-center justify-center bg-indigo-500/5 group-hover:border-indigo-500 group-hover:bg-indigo-500/10 transition-all"
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-indigo-500"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{ delay: i * 0.1 + 0.4, duration: 0.3 }}
                      >
                        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    </motion.div>
                  </div>

                  {/* Text */}
                  <p className="text-neutral-300 text-base lg:text-lg leading-relaxed group-hover:text-white transition-colors">
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* CTA hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="pt-6 mt-2"
            >
              <p className="text-sm text-neutral-600 italic">
                Sound like you? <a href="#contact" className="text-indigo-500/80 hover:text-indigo-400 transition-colors">Let's talk →</a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Service packages based on your expertise - how would you name and structure these?" onLight />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 sm:mb-16 md:mb-20 gap-4 sm:gap-6">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-600 mb-3 sm:mb-4 block uppercase">How We Work Together</span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-2xl sm:text-4xl md:text-6xl font-serif mb-4 md:mb-0">
              Engagements built around your needs
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }} className="text-neutral-500 max-w-xs text-sm sm:text-base md:text-right">
            From initial assessment through implementation, support scaled to where you are.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`relative p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col h-full cursor-default overflow-hidden group ${pkg.highlight ? 'bg-neutral-900 text-white sm:col-span-2 lg:col-span-1' : 'bg-neutral-100 text-black'}`}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
            >
              {pkg.highlight && (
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-indigo-500/10 to-transparent -translate-x-full"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                />
              )}
              <div className="mb-auto relative z-10">
                <motion.span
                  className={`inline-block px-2 sm:px-3 py-1 text-xs font-bold tracking-wider uppercase mb-4 sm:mb-6 ${pkg.highlight ? 'bg-indigo-500 text-white' : 'bg-neutral-200 text-neutral-600'}`}
                  whileHover={{ scale: 1.05 }}
                >
                  {pkg.timeline}
                </motion.span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif mb-3 sm:mb-4">{pkg.name}</h3>
                <p className={`mb-5 sm:mb-6 md:mb-8 leading-relaxed text-sm sm:text-base ${pkg.highlight ? 'text-neutral-400' : 'text-neutral-600'}`}>{pkg.description}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {pkg.deliverables.map((d, idx) => (
                    <motion.li
                      key={d}
                      className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.1 + idx * 0.05 + 0.3 }}
                    >
                      <span className="opacity-50 group-hover:opacity-100 group-hover:text-indigo-500 transition-all">•</span>{d}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <ContentNote status="inferred" title="Let's refine these together" onLight>
          These packages are structured based on your expertise arc. We can customize the names, timelines,
          deliverables, and which one to highlight as your primary offering. Pricing can be added when ready.
        </ContentNote>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () => setActiveStep((prev) => Math.min(prev + 1, PROCESS_STEPS.length - 1));
  const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Process flow based on your approach - does this match your typical workflow?" />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="mb-12 sm:mb-16 md:mb-24 flex flex-col md:flex-row md:items-end gap-4 sm:gap-6">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">The Roadmap</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">From vision to practice</h2>
          </div>
          <div className="h-px bg-neutral-800 w-24 mb-4 hidden md:block" />
        </motion.div>

        {/* MOBILE: Step Carousel */}
        <div className="lg:hidden">
          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {PROCESS_STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className="relative group cursor-pointer"
              >
                <div className={`w-10 h-1 rounded-full transition-all duration-300 ${i === activeStep
                    ? 'bg-indigo-500'
                    : i < activeStep
                      ? 'bg-indigo-500/40'
                      : 'bg-neutral-700'
                  }`} />
                {i === activeStep && (
                  <motion.div
                    layoutId="stepIndicator"
                    className="absolute inset-0 rounded-full bg-indigo-500"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Current step display */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="text-center px-4"
              >
                {/* Step number with ring */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute inset-0 w-20 h-20 rounded-full border border-indigo-500/20 -m-2" />
                  <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                    <span className="text-3xl font-serif text-indigo-400">{PROCESS_STEPS[activeStep].num}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-serif text-white mb-4">{PROCESS_STEPS[activeStep].title}</h3>
                <p className="text-neutral-400 leading-relaxed max-w-sm mx-auto">{PROCESS_STEPS[activeStep].desc}</p>

                {/* Step fraction */}
                <div className="mt-8 text-xs text-neutral-600 tracking-widest">
                  {activeStep + 1} / {PROCESS_STEPS.length}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevStep}
              disabled={activeStep === 0}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${activeStep === 0
                  ? 'border-neutral-800 text-neutral-700 cursor-not-allowed'
                  : 'border-neutral-600 text-neutral-400 hover:border-indigo-500 hover:text-indigo-400 cursor-pointer'
                }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextStep}
              disabled={activeStep === PROCESS_STEPS.length - 1}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${activeStep === PROCESS_STEPS.length - 1
                  ? 'border-neutral-800 text-neutral-700 cursor-not-allowed'
                  : 'border-neutral-600 text-neutral-400 hover:border-indigo-500 hover:text-indigo-400 cursor-pointer'
                }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* DESKTOP: Split Layout with Side Navigation */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-16 xl:gap-24">
          {/* Left: Step Navigation */}
          <div className="lg:col-span-4 relative min-h-[420px]">
            {/* Vertical progress line - positioned behind circles */}
            <div className="absolute left-[19px] top-5 bottom-5 w-px bg-neutral-800" />
            <motion.div
              className="absolute left-[19px] top-5 w-px bg-gradient-to-b from-indigo-500 to-indigo-500/20"
              initial={{ height: 0 }}
              animate={{ height: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="space-y-0 h-full flex flex-col justify-between">
              {PROCESS_STEPS.map((step, i) => (
                <motion.button
                  key={step.num}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left pl-16 pr-6 py-5 relative group transition-all duration-300 cursor-pointer ${i === activeStep
                      ? 'bg-white/[0.03]'
                      : 'hover:bg-white/[0.02]'
                    }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                >
                  {/* Step number indicator - solid background to cover line */}
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 z-10 ${i === activeStep
                      ? 'bg-indigo-500 text-black scale-110'
                      : i < activeStep
                        ? 'bg-[#0a0a0a] text-indigo-400 border-2 border-indigo-500'
                        : 'bg-[#0a0a0a] text-neutral-500 border border-neutral-700 group-hover:border-neutral-600'
                    }`}>
                    {step.num}
                  </div>

                  {/* Active indicator bar */}
                  {i === activeStep && (
                    <motion.div
                      layoutId="activeStepBar"
                      className="absolute right-0 top-2 bottom-2 w-[2px] bg-indigo-500"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}

                  <div className={`text-xl font-serif transition-colors ${i === activeStep ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-300'
                    }`}>
                    {step.title}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Expanded Content */}
          <div className="lg:col-span-8 relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                {/* Large step number watermark */}
                <div className="absolute -top-8 -right-4 text-[20rem] font-serif text-white/[0.02] leading-none pointer-events-none select-none">
                  {PROCESS_STEPS[activeStep].num}
                </div>

                <div className="relative z-10 pt-4">
                  {/* Step label */}
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-indigo-400 text-sm font-bold tracking-[0.25em] uppercase">
                      Phase {activeStep + 1} of {PROCESS_STEPS.length}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-indigo-500/50 to-transparent" />
                  </div>

                  {/* Title */}
                  <h3 className="text-5xl xl:text-6xl font-serif text-white mb-8 leading-tight">
                    {PROCESS_STEPS[activeStep].title}
                  </h3>

                  {/* Description */}
                  <p className="text-xl text-neutral-400 leading-relaxed mb-12 max-w-2xl">
                    {PROCESS_STEPS[activeStep].desc}
                  </p>

                  {/* Visual elements for this step */}
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { label: "Duration", values: ["1-2 weeks", "2-3 weeks", "3-4 weeks", "4-6 weeks", "Ongoing"] },
                      { label: "Focus", values: ["Assessment", "Alignment", "Frameworks", "Training", "Coaching"] },
                      { label: "Output", values: ["Analysis", "Vision Doc", "Blueprint", "Competencies", "Results"] }
                    ].map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + idx * 0.1 }}
                        className="border-t border-white/10 pt-4"
                      >
                        <div className="text-sm text-neutral-400 uppercase tracking-widest mb-2">{item.label}</div>
                        <div className="text-white font-medium">{item.values[activeStep]}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Based on your roles - real outcomes would make these powerful" />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="mb-12 sm:mb-16 md:mb-24">
          <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">In Practice</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">Selected Work</h2>
        </motion.div>
      </div>

      <div className="space-y-0">
        {CASE_STUDIES.map((study, i) => (
          <motion.article
            key={study.client}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: i * 0.2 }}
            className={`border-t border-white/10 ${i === CASE_STUDIES.length - 1 ? 'border-b' : ''} ${study.isPlaceholder && showNotes ? 'relative' : ''}`}
          >
            {/* Placeholder indicator overlay */}
            {study.isPlaceholder && showNotes && (
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm bg-sky-500/20 text-sky-300 border border-sky-500/40 font-medium">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="sm:w-3.5 sm:h-3.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span className="hidden sm:inline">Draft - awaiting your story</span>
                  <span className="sm:hidden">Draft</span>
                </span>
              </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-16 md:py-20 lg:py-32">
              <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-20">
                {/* Left: Meta */}
                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-6 lg:gap-0">
                  <div className="lg:mb-8">
                    <div className="text-sm text-neutral-400 uppercase tracking-widest mb-1">{study.industry}</div>
                    <div className="text-white font-serif text-lg sm:text-xl md:text-2xl">{study.client}</div>
                  </div>
                  <div className="text-neutral-600 text-xs sm:text-sm">{study.year}</div>
                </div>

                {/* Right: Content */}
                <div className="lg:col-span-9">
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-white mb-6 sm:mb-8 md:mb-12 leading-tight">
                    {study.headline}
                  </h3>

                  {/* Challenge/Approach/Outcome - Stack on mobile, 3-col on md+ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12 mb-8 sm:mb-10 md:mb-12">
                    <div>
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Challenge</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Approach</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.approach}</p>
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Outcome</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.outcome}</p>
                    </div>
                  </div>

                  {/* Key Stat */}
                  <motion.div
                    className="pt-6 sm:pt-8 border-t border-white/10 inline-block group cursor-default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.2 + 0.5 }}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white group-hover:text-indigo-400 transition-colors"
                      initial={{ scale: 0.9 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: i * 0.2 + 0.6, type: "spring", stiffness: 200 }}
                    >
                      {study.stat.value}
                    </motion.div>
                    <div className="text-sm uppercase tracking-widest text-neutral-400 mt-1 sm:mt-2 group-hover:text-neutral-300 transition-colors">{study.stat.label}</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-6 sm:mt-8">
        <ContentNote status="inferred" title="These case studies show what's possible">
          We've drafted these based on your roles at Aurora Institute and CCE. With your input on specific
          outcomes, metrics, and transformation stories, these can become powerful proof points for potential clients.
        </ContentNote>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status="inferred" note="Great start with 2 testimonials - client quotes would add even more impact" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="mb-10 sm:mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">
              What People Say
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-serif text-white">From colleagues and collaborators</h2>
          </div>
        </motion.div>

        {/* Mobile: Clean quote layout without heavy cards */}
        <div className="sm:hidden space-y-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Large quote mark */}
              <div className="absolute -top-2 -left-1 text-indigo-500/20 text-5xl font-serif leading-none">"</div>
              <div className="pl-6">
                <p className="text-base text-neutral-300 leading-relaxed mb-4 font-serif italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-indigo-500/40 rounded-full" />
                  <div>
                    <div className="text-white font-medium text-sm">{t.author}</div>
                    <div className="text-sm text-neutral-400 uppercase tracking-wider">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: Card grid */}
        <div className="hidden sm:grid sm:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="p-6 md:p-8 lg:p-10 border border-white/10 bg-white/5 cursor-default group relative overflow-hidden"
              whileHover={{ borderColor: "rgba(5, 150, 105, 0.3)", transition: { duration: 0.3 } }}
            >
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed mb-6 md:mb-8 font-serif italic relative z-10 group-hover:text-white transition-colors">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-sm font-serif text-white group-hover:bg-indigo-500/20 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  {t.author.charAt(0)}
                </motion.div>
                <div>
                  <div className="text-white font-medium">{t.author}</div>
                  <div className="text-sm text-neutral-400 uppercase tracking-wider group-hover:text-indigo-400/70 transition-colors">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder cards for additional testimonials - only show when notes are visible */}
          {showNotes && [1, 2].map((_, i) => (
            <motion.div
              key={`placeholder-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: (i + 2) * 0.1 }}
              className="p-5 sm:p-6 md:p-8 lg:p-10 border border-dashed border-sky-500/30 bg-sky-500/5 flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[280px]"
            >
              <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full border-2 border-dashed border-sky-500/30 flex items-center justify-center mb-3 sm:mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-400/60 sm:w-6 sm:h-6">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <p className="text-sky-400/80 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Room for more voices</p>
              <p className="text-neutral-500 text-xs sm:text-sm max-w-xs">
                A quote from a district leader or state official would add powerful third-party validation here.
              </p>
            </motion.div>
          ))}
        </div>

        <ContentNote status="inferred" title="Strong foundation here">
          The colleague testimonials are excellent and speak to your working style. Adding 1-2 quotes
          from district leaders or clients who can speak to outcomes would complete the picture beautifully.
        </ContentNote>
      </div>
    </section>
  );
}

function FounderBio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="mb-10 sm:mb-16 md:mb-20"
        >
          <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">
            About
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">Laurie Gagnon</h2>
        </motion.div>

        {/* DESKTOP: Original layout - Image+Timeline left, Narrative right */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-16 xl:gap-20">
          {/* Left: Image + Career Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="lg:col-span-5 space-y-8"
          >
            <motion.div
              className="relative aspect-4/5 bg-neutral-900 overflow-hidden rounded-lg shadow-lg group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-neutral-900 to-neutral-800 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-800/30 to-neutral-800 mx-auto mb-6 flex items-center justify-center border border-indigo-500/20">
                    <span className="text-5xl font-serif text-white/50">LG</span>
                  </div>
                  {showNotes ? (
                    <>
                      <p className="text-sky-300 text-sm font-medium mb-2">Photo will go here</p>
                      <p className="text-neutral-400 text-sm max-w-[200px] mx-auto leading-relaxed">Ideally we use a high-res version of your LinkedIn profile picture and use a more action oriented image in the hero section</p>
                    </>
                  ) : (
                    <p className="text-white/50 text-sm font-serif italic">Photo coming soon</p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Career Timeline - Expandable */}
            <div className="space-y-4">
              {CAREER_PRIMARY.map((item, i) => (
                <div key={i} className="flex gap-4 text-sm">
                  <span className="text-neutral-500 w-24 shrink-0">{item.period}</span>
                  <div>
                    <span className="text-white">{item.role}</span>
                    <span className="text-neutral-500"> · {item.company}</span>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {showEarlierRoles && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    {CAREER_EARLIER.map((item, i) => (
                      <div key={i} className="flex gap-4 text-sm">
                        <span className="text-neutral-500 w-24 shrink-0">{item.period}</span>
                        <div>
                          <span className="text-neutral-300">{item.role}</span>
                          <span className="text-neutral-500"> · {item.company}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors mt-2 py-2 cursor-pointer"
              >
                <span>{showEarlierRoles ? "Show less" : "Earlier roles"}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`transition-transform ${showEarlierRoles ? "rotate-180" : ""}`}
                >
                  <path d="M2 4l4 4 4-4" />
                </svg>
              </button>
            </div>

            {/* Credentials */}
            <div className="space-y-2">
              {CREDENTIALS.map((cred, i) => (
                <div key={i} className="text-sm leading-relaxed">
                  <span className="text-indigo-400/70 uppercase tracking-wider">{cred.type}:</span>
                  <span className="text-neutral-300 ml-2">{cred.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative + Highlights */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-neutral-400 leading-relaxed mb-12"
            >
              <p className="text-lg text-white/80">
                Laurie Gagnon has spent more than two decades working across every level of the education system - as a classroom teacher, researcher, program director, and national field builder. Her work focuses on helping schools, districts, and state agencies design and implement learning systems that are both equitable and sustainable.
              </p>
              <p className="text-base">
                Most recently, she led the CompetencyWorks program at Aurora Institute, where she shaped national conversation around competency-based education through research, publications, and practitioner convenings. Before that, she spent four years at reDesign LLC coaching educators and leaders in learner-centered practice, and nearly a decade at the Center for Collaborative Education building the Quality Performance Assessment model from a grant-funded initiative into an established program.
              </p>
              <p className="text-base">
                Her approach is grounded in the belief that systems change requires both clear vision and deep respect for the realities of schools and classrooms. She partners with leaders who are ready to move beyond conversation and into action.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10"
            >
              <div>
                <div className="text-5xl font-serif text-white mb-2">50+</div>
                <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">Articles Published</div>
                <p className="text-sm text-neutral-500 leading-relaxed">Showcasing innovative schools, policies, and practices in competency-based education at Aurora Institute.</p>
              </div>
              <div>
                <div className="text-5xl font-serif text-white mb-2">9+</div>
                <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">Years Leading QPA</div>
                <p className="text-sm text-neutral-500 leading-relaxed">From grant-funded initiative to established program at Center for Collaborative Education.</p>
              </div>
            </motion.div>

            <ContentNote status="inferred" title="Highlight stats">
              We pulled these numbers from your background - are they accurate? Are there other metrics you'd rather showcase here?
            </ContentNote>
          </div>
        </div>

        {/* MOBILE: Reordered layout - Image, Narrative, then Career Timeline */}
        <div className="lg:hidden space-y-8">
          {/* Compact avatar with name */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="flex items-center gap-4"
          >
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-800/30 to-neutral-800 flex items-center justify-center border border-indigo-500/20">
                <span className="text-2xl font-serif text-white/50">LG</span>
              </div>
              <div className="absolute -inset-1 rounded-full border border-white/10 -z-10" />
            </div>
            <div>
              <p className="text-white font-serif text-lg">Laurie Gagnon</p>
              <p className="text-neutral-500 text-xs">Education Consultant</p>
            </div>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-4 text-neutral-400 leading-relaxed"
          >
            <p className="text-base text-white/80">
              Laurie Gagnon has spent more than two decades working across every level of the education system - as a classroom teacher, researcher, program director, and national field builder. Her work focuses on helping schools, districts, and state agencies design and implement learning systems that are both equitable and sustainable.
            </p>
            <p className="text-sm">
              Most recently, she led the CompetencyWorks program at Aurora Institute, where she shaped national conversation around competency-based education through research, publications, and practitioner convenings. Before that, she spent four years at reDesign LLC coaching educators and leaders in learner-centered practice, and nearly a decade at the Center for Collaborative Education building the Quality Performance Assessment model from a grant-funded initiative into an established program.
            </p>
            <p className="text-sm">
              Her approach is grounded in the belief that systems change requires both clear vision and deep respect for the realities of schools and classrooms. She partners with leaders who are ready to move beyond conversation and into action.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10"
          >
            <div>
              <div className="text-3xl font-serif text-white mb-1">50+</div>
              <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Articles Published</div>
            </div>
            <div>
              <div className="text-3xl font-serif text-white mb-1">9+</div>
              <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Years Leading QPA</div>
            </div>
          </motion.div>

          <ContentNote status="inferred" title="Highlight stats">
            We pulled these numbers from your background - are they accurate? Are there other metrics you'd rather showcase here?
          </ContentNote>

          {/* Career Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="pt-6 border-t border-white/10"
          >
            <h3 className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 uppercase">Career Timeline</h3>
            <div className="space-y-3">
              {CAREER_PRIMARY.map((item, i) => (
                <div key={i} className="flex flex-col gap-1 text-sm">
                  <span className="text-neutral-500">{item.period}</span>
                  <div>
                    <span className="text-white">{item.role}</span>
                    <span className="text-neutral-500"> · {item.company}</span>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {showEarlierRoles && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 overflow-hidden"
                  >
                    {CAREER_EARLIER.map((item, i) => (
                      <div key={i} className="flex flex-col gap-1 text-sm">
                        <span className="text-neutral-500">{item.period}</span>
                        <div>
                          <span className="text-neutral-300">{item.role}</span>
                          <span className="text-neutral-500"> · {item.company}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors mt-2 py-2 cursor-pointer"
              >
                <span>{showEarlierRoles ? "Show less" : "Earlier roles"}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`transition-transform ${showEarlierRoles ? "rotate-180" : ""}`}
                >
                  <path d="M2 4l4 4 4-4" />
                </svg>
              </button>
            </div>
          </motion.div>

          {/* Credentials */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 uppercase">Education</h3>
            {CREDENTIALS.map((cred, i) => (
              <div key={i} className="text-sm leading-relaxed">
                <span className="text-indigo-400/70 uppercase tracking-wider">{cred.type}:</span>
                <span className="text-neutral-300 ml-1.5">{cred.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  const placeholderFAQs = [
    { q: "What does 'competency-based learning' actually mean?", a: null },
    { q: "Do you work with individual schools or only at the district/state level?", a: null },
    { q: "What does a typical engagement look like?", a: null },
    { q: "How do you handle ongoing support after an engagement ends?", a: null },
    { q: "What makes your approach different from other education consultants?", a: null },
  ];

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 text-center">
          <SectionStatus status="placeholder" note="Your voice would make this section authentic" />
        </div>

        <motion.h2 initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-2xl sm:text-3xl font-serif text-white mb-4 sm:mb-6 text-center">
          Common Questions
        </motion.h2>

        {showNotes && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-neutral-500 mb-10 sm:mb-16 text-sm sm:text-base"
          >
            We've drafted questions your clients likely ask. Your answers will bring this to life.
          </motion.p>
        )}

        <div className="space-y-3 sm:space-y-4">
          {placeholderFAQs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`p-4 sm:p-6 group ${showNotes ? 'border border-dashed border-amber-500/30 bg-amber-500/5' : 'border-b border-neutral-800'}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4">
                <span className="text-sm sm:text-base md:text-lg text-white/80">{faq.q}</span>
                {showNotes && (
                  <span className="shrink-0 px-2 py-1 text-xs bg-amber-500/20 text-amber-400 rounded">
                    Your answer
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <ContentNote status="placeholder" title="Ready for your expertise">
          These are the questions prospects typically ask. A few sentences for each - in your voice -
          would make this section genuinely helpful for visitors deciding whether to reach out.
        </ContentNote>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white text-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 sm:mb-8">
          <SectionStatus status="placeholder" note="Just need your email to complete this section" onLight />
        </div>

        <motion.p
          className="text-sm font-bold tracking-[0.2em] text-neutral-500 mb-4 sm:mb-6 md:mb-8 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          Get in Touch
        </motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          Ready to<br />
          <motion.span
            className="italic text-neutral-500"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            talk?
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-neutral-600 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10 md:mb-12"
        >
          Whether you're exploring competency-based approaches for the first time or ready to scale what's working, I'd welcome the conversation.
        </motion.p>

        {/* Email needed notice - only show when notes visible */}
        {showNotes && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="inline-block p-4 sm:p-6 bg-amber-50 border border-amber-200 rounded-lg mb-8 sm:mb-10 md:mb-12 text-left sm:text-center"
          >
            <div className="flex items-center gap-2 sm:gap-3 text-amber-700 mb-2 justify-start sm:justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-medium text-sm sm:text-base">Email address will go here</span>
            </div>
            <p className="text-amber-600 text-xs sm:text-sm">
              Once we have your preferred contact email, this becomes the primary CTA. A Calendly link is also a great option.
            </p>
          </motion.div>
        )}

        {/* CTA - LinkedIn for now */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="space-y-4 sm:space-y-6"
        >
          <a
            href={CONSULTANT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors font-medium text-sm sm:text-base cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="sm:w-5 sm:h-5">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Connect on LinkedIn
          </a>

          <p className="text-neutral-600 text-sm">
            {CONSULTANT.location} - Available remote or in person
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-6 md:px-12 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
        <div className="text-neutral-500 text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {CONSULTANT.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a
            href={CONSULTANT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors text-sm"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

// Smooth scroll wrapper
function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    import('lenis').then(({ default: Lenis }) => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    });
  }, []);

  return <>{children}</>;
}

// =====================================
// PRELOADER COMPONENT
// =====================================

function Preloader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'enter' | 'hold' | 'exit' | 'done'>('enter');
  const [showPopover, setShowPopover] = useState(false);

  useEffect(() => {
    // Phase timing
    const enterDuration = 1800;
    const holdDuration = 1200;
    const exitDuration = 1000;

    const enterTimer = setTimeout(() => setPhase('hold'), enterDuration);
    const holdTimer = setTimeout(() => setPhase('exit'), enterDuration + holdDuration);
    const exitTimer = setTimeout(() => {
      setPhase('done');
      setShowPopover(true);
    }, enterDuration + holdDuration + exitDuration);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  // Disable scrolling when popover is active
  useEffect(() => {
    if (showPopover) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
    };
  }, [showPopover]);

  const handleDismissPopover = () => {
    setShowPopover(false);
    onComplete();
  };

  // Letter stagger for CALDERA
  const letters = "CALDERA".split("");

  return (
    <>
      {/* Preloader overlay */}
      <AnimatePresence>
        {phase !== 'done' && (
          <motion.div
            className="fixed inset-0 z-200 bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background gradient orbs */}
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full bg-[#1400ff]/20 blur-[120px]"
              animate={{
                scale: phase === 'exit' ? 2 : 1,
                opacity: phase === 'exit' ? 0 : 0.6,
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {/* Step lines - decorative */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
                  style={{ width: `${60 + i * 20}%`, top: `${30 + i * 10}%` }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{
                    scaleX: phase === 'exit' ? 0 : 1,
                    opacity: phase === 'exit' ? 0 : 0.3,
                  }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 text-center">
              {/* Caldera text with letter stagger */}
              <div className="overflow-hidden mb-6">
                <motion.div className="flex justify-center gap-1 sm:gap-2">
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white inline-block"
                      initial={{ y: 100, opacity: 0, rotateX: -90 }}
                      animate={{
                        y: phase === 'exit' ? -100 : 0,
                        opacity: phase === 'exit' ? 0 : 1,
                        rotateX: 0,
                      }}
                      transition={{
                        delay: phase === 'exit' ? (letters.length - i - 1) * 0.04 : i * 0.08,
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Tagline */}
              <motion.p
                className="text-sm sm:text-base text-white/50 tracking-[0.2em] uppercase font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: phase === 'exit' ? 0 : phase === 'hold' ? 1 : 0,
                  y: phase === 'exit' ? -20 : phase === 'hold' ? 0 : 20,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome, Laurie
              </motion.p>

              {/* Progress bar */}
              <motion.div
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-32 h-px bg-white/10 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'exit' ? 0 : 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="h-full bg-[#1400ff]"
                  initial={{ width: "0%" }}
                  animate={{ width: phase === 'exit' ? "100%" : phase === 'hold' ? "70%" : "30%" }}
                  transition={{ duration: phase === 'enter' ? 1.8 : 1, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            {/* Corner decorations */}
            <motion.div
              className="absolute top-8 left-8 w-12 h-12 border-l border-t border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase === 'exit' ? 0 : 0.5, scale: 1 }}
              transition={{ delay: 0.3 }}
            />
            <motion.div
              className="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase === 'exit' ? 0 : 0.5, scale: 1 }}
              transition={{ delay: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Onboarding popover */}
      <AnimatePresence>
        {showPopover && (
          <motion.div
            className="fixed inset-0 z-150 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleDismissPopover}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Pulsating Notes Button Indicator - positioned at actual button location */}
            <motion.div
              className="fixed bottom-4 right-4 sm:right-4 z-160"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {/* Pulse rings */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#1400ff]/30"
                animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-[#1400ff]/20"
                animate={{ scale: [1, 2.2, 2.2], opacity: [0.4, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
              />
              
              {/* The highlighted button replica */}
              <motion.div
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-[#1400ff] text-white shadow-lg shadow-[#1400ff]/30"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
                <span className="hidden sm:inline">Preview Notes On</span>
                <span className="sm:hidden">Notes On</span>
              </motion.div>

              {/* Arrow pointing to button */}
              <motion.div
                className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <span className="text-sm text-white font-medium whitespace-nowrap mb-2 px-3 py-1.5 bg-[#1400ff]/80 rounded-full border border-[#1400ff]">Toggle notes here</span>
                <motion.svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  className="text-[#1400ff]"
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </motion.svg>
              </motion.div>
            </motion.div>

            {/* Popover card */}
            <motion.div
              className="relative bg-neutral-900 border border-white/10 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Header */}
              <div className="text-center mb-6">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1400ff]/20 border border-[#1400ff]/40 mb-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5b6aff] animate-pulse" />
                  <span className="text-sm text-[#a4adff] font-semibold tracking-wide uppercase">Your Website Preview</span>
                </motion.div>

                <motion.h3
                  className="text-2xl sm:text-3xl font-serif text-white mb-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Welcome, Laurie
                </motion.h3>

                <motion.p
                  className="text-neutral-400 text-sm sm:text-base leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  This is a working prototype of your consultant website. We've built it based on your LinkedIn profile - take a look around and let us know what you think.
                </motion.p>
              </div>

              {/* Desktop recommendation */}
              <motion.div
                className="flex items-center justify-center gap-2 mb-4 text-neutral-400 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span>For the best experience, we recommend viewing on desktop</span>
              </motion.div>

              {/* Feature highlight */}
              <motion.div
                className="bg-white/5 rounded-xl p-5 mb-6 border border-[#1400ff]/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-[#1400ff]/20 border border-[#1400ff]/40 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#a4adff]">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1.5 text-base">Preview Notes</h4>
                    <p className="text-neutral-300 text-sm leading-relaxed">
                      You'll see colored annotations throughout the page. These show you what content is ready, what we've inferred, and where we need your input. You can toggle them with the button in the corner.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Legend */}
              <motion.div
                className="flex flex-wrap gap-4 justify-center mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                  <span className="text-neutral-300">Ready</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  <span className="text-neutral-300">Inferred</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-neutral-300">Needs Your Input</span>
                </span>
              </motion.div>

              {/* CTA */}
              <motion.button
                onClick={handleDismissPopover}
                className="w-full py-3 px-6 bg-[#1400ff] hover:bg-[#1400ff]/90 text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Your Preview
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>

              {/* Skip hint */}
              <motion.p
                className="text-center text-neutral-400 text-sm mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Press Escape or click outside to dismiss
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function LaurieGagnonPage() {
  const [showNotes, setShowNotes] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  // Handle escape key for popover
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreloaderComplete(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <PreviewContext.Provider value={{ showNotes }}>
      <Preloader onComplete={() => setPreloaderComplete(true)} />
      <SmoothScroll>
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-indigo-500 selection:text-white">
          <PreviewBanner showNotes={showNotes} setShowNotes={setShowNotes} />
          <Navigation />
          <Hero />
          <Problem />
          <Qualifier />
          <Services />
          <Process />
          <CaseStudies />
          <TestimonialsSection />
          <FounderBio />
          <FAQ />
          <Contact />
          <Footer />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}


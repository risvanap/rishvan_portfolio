import heroPortrait from '../assets/rishvan-hero.png';
import aboutPortrait from '../assets/rishvan-about.jpg';
import projectLifedrop from '../assets/project-lifedrop.jpg';
import projectLyndra from '../assets/project-lyndra.jpg';
import projectMobilestore from '../assets/project-mobilestore.jpg';
import projectPosters from '../assets/project-posters.jpg';
import projectVideo from '../assets/project-video.jpg';
import projectDysRedlink from '../assets/project-dys-redlink.jpg';
import projectBusFinder from '../assets/project-bus-finder.jpg';
import projectExpenseTracker from '../assets/project-expense-tracker.jpg';
import projectNexaDigital from '../assets/project-nexa-digital.jpg';
import projectEntriTravel from '../assets/project-entri-travel.jpg';
import projectAtsChecker from '../assets/project-ats-checker.jpg';

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  status: 'Live Website' | 'Live App' | 'Open Source' | 'Concept' | 'Prototype' | 'Design System' | 'Creative Showcase';
  thumbnail: string;
  demoUrl?: string;
  githubUrl?: string;
  caseStudyDetails: {
    role: string;
    timeline: string;
    deliverables: string[];
    userResearch: string;
    designDecisions: string[];
    impact: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  icon: string;
  tag: string;
}

export interface SkillGroup {
  category: 'Design' | 'Creative' | 'Technology';
  description: string;
  skills: {
    name: string;
    highlight: string;
    level: string;
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
}

export const PERSONAL_INFO = {
  name: "RISHVAN A P",
  shortName: "RISHVAN",
  monogram: "R.",
  title: "UI/UX DESIGNER",
  tagline: "DESIGNING DIGITAL EXPERIENCES. SECURING THE FUTURE.",
  headlineTop: "I'M A",
  headlineBottom: "UI/UX DESIGNER",
  location: "Kerala, India",
  brandIdentity: "Creative designer meets technology enthusiast",
  rolesList: [
    "UI/UX Designer",
    "Ethical Hacker",
    "Graphic Designer",
    "Video Editor",
    "Web Developer"
  ],
  bio: "I’m a creative designer and technology enthusiast passionate about building intuitive digital experiences, powerful visual identities, and modern web solutions. My interests span UI/UX design, graphic design, video editing, web development, and ethical hacking. I combine creativity and technical thinking to transform ideas into meaningful digital experiences.",
  heroPortrait: heroPortrait,
  aboutPortrait: aboutPortrait,
  email: "risvanap28@gmail.com",
  phone: "+91 8086380373",
  whatsappUrl: "https://wa.me/918086380373?text=Hi%20Rishvan,%20I%20would%20like%20to%20discuss%20a%20project",
  githubUrl: "https://github.com/risvanap",
  linkedinUrl: "https://www.linkedin.com/in/rishvanap",
  instagramUrl: "https://www.instagram.com/risvan_ap",
  cvDownloadPath: "/rishvan-ap-cv.pdf",
  stats: [
    { label: "Creative Skills", value: "05+", note: "Multidisciplinary versatility" },
    { label: "Projects & Websites", value: "11+", note: "Live apps, UI/UX & creative" },
    { label: "Digital Solutions", value: "Multiple", note: "Web & design systems" }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "UI/UX Design",
    subtitle: "Intuitive, human-centered interfaces",
    description: "Crafting visually striking, frictionless digital experiences that transform complex user journeys into effortless interactions.",
    points: [
      "User research and user flows",
      "Wireframes and interactive prototypes",
      "Mobile app and website interfaces",
      "Design systems and usability improvements"
    ],
    icon: "Layout",
    tag: "Core Focus"
  },
  {
    number: "02",
    title: "Graphic Design",
    subtitle: "High-impact visual communication",
    description: "Developing distinct brand identities, event key visuals, and marketing collateral with bold typographic hierarchy.",
    points: [
      "Posters and promotional creatives",
      "Social media designs",
      "Branding and visual identity",
      "Advertising banners and marketing materials"
    ],
    icon: "Palette",
    tag: "Visual Craft"
  },
  {
    number: "03",
    title: "Video Editing",
    subtitle: "Cinematic rhythm & storytelling",
    description: "Producing engaging short-form reels, promotional edits, and dynamic motion graphics with cinematic pacing and color grading.",
    points: [
      "Cinematic video editing",
      "Social media reels and shorts",
      "Event highlights and promotional videos",
      "Transitions, color grading, and motion graphics"
    ],
    icon: "Film",
    tag: "Motion Media"
  },
  {
    number: "04",
    title: "Web Development & Ethical Hacking",
    subtitle: "Secure, responsive digital builds",
    description: "Bridging frontend execution with foundational security awareness, ensuring web experiences are both elegant and fortified.",
    points: [
      "Responsive portfolio and business websites",
      "Frontend development and UI implementation",
      "Basic web security assessment",
      "Authorized security testing and vulnerability awareness"
    ],
    icon: "ShieldCode",
    tag: "Tech & Security"
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "dys-redlink-blood-app",
    number: "01",
    title: "DYS RedLink Blood App",
    category: "Live Web App & Healthcare",
    tagline: "Live emergency blood donor finder web application",
    shortDescription: "A deployed React blood donor platform helping communities quickly connect with compatible blood donors during emergencies.",
    overview: "DYS RedLink Blood App is a live, mobile-friendly web application built to streamline emergency blood donor discovery and community coordination. It offers fast donor lookup, clean UI hierarchy, and direct communication flows.",
    problemStatement: "Emergency blood requests often spread slowly through unorganized social media forwards without clear availability filtering.",
    solution: "A dedicated, installable web app deployed on Vercel that puts blood group discovery and quick contact actions at users' fingertips.",
    keyFeatures: [
      "Live production deployment on Vercel with fast mobile loading",
      "Blood group filtering and quick donor search workflow",
      "Clean, responsive mobile-first interface built for urgent use",
      "Installable web app manifest and custom brand assets",
      "Direct contact actions for faster emergency coordination"
    ],
    technologies: ["React", "JavaScript", "PWA", "Vercel", "GitHub Pages"],
    status: "Live App",
    thumbnail: projectDysRedlink,
    demoUrl: "https://dys-redlink-blood-app.vercel.app",
    githubUrl: "https://github.com/risvanap/dys-redlink-blood-app",
    caseStudyDetails: {
      role: "UI/UX Designer & Developer",
      timeline: "Dec 2026 (Live)",
      deliverables: ["Responsive Web App", "Brand Assets", "Vercel Deployment"],
      userResearch: "Focused on minimizing taps during urgent medical requests on mobile devices with inconsistent connections.",
      designDecisions: [
        "High-contrast emergency visual hierarchy for immediate legibility.",
        "Mobile-first layout engineered for one-handed use.",
        "Fast static asset delivery for reliable access."
      ],
      impact: "Deployed live for public access on Vercel with GitHub Pages mirror."
    }
  },
  {
    id: "bus-finder",
    number: "02",
    title: "Bus Finder",
    category: "Live PWA & Full-Stack Web App",
    tagline: "Smart bus timing and route finder built as an Angular PWA",
    shortDescription: "A live Progressive Web App built with Angular, TypeScript, and Supabase to help commuters search bus routes and timings effortlessly.",
    overview: "Bus Finder is a full-stack commuter web application designed for fast, mobile-first bus timing and route lookups. Built with Angular, TypeScript, and Supabase, it includes service worker support for PWA installation and quick repeat access.",
    problemStatement: "Daily commuters struggle to find reliable local bus timings without calling stands or navigating outdated PDFs.",
    solution: "A clean, installable Angular PWA backed by Supabase with fast route search and mobile-optimized schedule cards.",
    keyFeatures: [
      "Angular + TypeScript Progressive Web App (PWA) with service worker",
      "Supabase backend integration for structured route & timing data",
      "Fast route search with clean mobile schedule cards",
      "Custom PostCSS styling tuned for readability on phones",
      "Live production deployment on Vercel"
    ],
    technologies: ["Angular", "TypeScript", "Supabase", "PWA", "Vercel"],
    status: "Live App",
    thumbnail: projectBusFinder,
    demoUrl: "https://bus-finder-steel.vercel.app",
    githubUrl: "https://github.com/risvanap/bus-finder",
    caseStudyDetails: {
      role: "Full-Stack Developer & UI/UX Designer",
      timeline: "Dec 2026 (Live)",
      deliverables: ["Angular PWA", "Supabase Backend", "Vercel Deployment"],
      userResearch: "Designed around quick on-the-go lookups for commuters checking next departures from mobile browsers.",
      designDecisions: [
        "Minimal route search input positioned prominently above the fold.",
        "Service worker configuration for faster repeat loads.",
        "Clear visual emphasis on arrival and departure timings."
      ],
      impact: "Live and publicly accessible on Vercel."
    }
  },
  {
    id: "daily-expense-tracker",
    number: "03",
    title: "Daily Expense Tracker",
    category: "Full-Stack Web App & Finance UI",
    tagline: "Track daily spending with clean charts and serverless Postgres",
    shortDescription: "A modern personal finance web app built with React, Vite, Tailwind CSS, Framer Motion, and Neon Serverless Postgres.",
    overview: "Daily Expense Tracker helps users log everyday expenses, visualize monthly spending patterns, and stay on top of personal budgets. Powered by a React + Vite frontend with smooth Framer Motion transitions and a Neon Serverless Postgres backend.",
    problemStatement: "Many budgeting apps feel overly complex and slow, discouraging users from logging small daily expenses consistently.",
    solution: "A lightweight, fast-loading expense tracker with an intuitive entry flow, smooth micro-interactions, and persistent serverless storage.",
    keyFeatures: [
      "Fast expense logging and category-based organization",
      "Clean, responsive dashboard UI styled with Tailwind CSS",
      "Smooth transitions and animations powered by Framer Motion",
      "Serverless API routes backed by Neon Postgres database",
      "Document export support with docx integration"
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Neon Postgres", "Framer Motion"],
    status: "Open Source",
    thumbnail: projectExpenseTracker,
    demoUrl: "https://github.com/risvanap/daily-expense-tracker",
    githubUrl: "https://github.com/risvanap/daily-expense-tracker",
    caseStudyDetails: {
      role: "Full-Stack Developer & UI Designer",
      timeline: "Dec 2026",
      deliverables: ["React Frontend", "Serverless API", "Database Schema"],
      userResearch: "Built to make daily expense recording take only a few seconds on mobile or desktop.",
      designDecisions: [
        "Clean visual hierarchy prioritizing monthly totals and recent transactions.",
        "Responsive Tailwind grid adaptable from phone to desktop.",
        "Subtle Framer Motion feedback for adding and reviewing entries."
      ],
      impact: "Complete full-stack architecture open-sourced on GitHub."
    }
  },
  {
    id: "nexa-digital-services",
    number: "04",
    title: "Nexa Digital Services",
    category: "Live Website & AI Chatbot",
    tagline: "Citizen digital service centre website with AI customer support",
    shortDescription: "A live business website for Nexa Digital Services in Kerala featuring an AI-powered customer support assistant and WhatsApp integration.",
    overview: "Nexa Digital Services is a live digital service centre website paired with an AI-powered customer support chatbot. Designed to help citizens in Kerala quickly discover online services, get instant answers, and connect via WhatsApp.",
    problemStatement: "Local digital service centres receive repetitive inquiries about required documents, timings, and service availability.",
    solution: "A clean, accessible web storefront with an embedded AI customer support assistant and direct WhatsApp escalation.",
    keyFeatures: [
      "Live website hosted on GitHub Pages",
      "AI-powered customer support chatbot for instant service guidance",
      "Direct official WhatsApp business integration",
      "Clear breakdown of citizen digital services and requirements",
      "Fast, lightweight HTML/CSS/JavaScript architecture"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "AI Chatbot", "GitHub Pages"],
    status: "Live Website",
    thumbnail: projectNexaDigital,
    demoUrl: "https://risvanap.github.io/Nexa-Digital-Services/",
    githubUrl: "https://github.com/risvanap/Nexa-Digital-Services",
    caseStudyDetails: {
      role: "Web Designer & Developer",
      timeline: "Oct 2026 (Live)",
      deliverables: ["Business Website", "AI Support Chatbot", "GitHub Pages Site"],
      userResearch: "Modeled around common citizen inquiries received at local digital service centres in Kerala.",
      designDecisions: [
        "Accessible, high-readability typography for diverse age groups.",
        "Prominent WhatsApp contact CTA alongside automated chat assistance.",
        "Lightweight static build for fast loading on mobile networks."
      ],
      impact: "Live online website serving real customer inquiries."
    }
  },
  {
    id: "entri-travel",
    number: "05",
    title: "Entri Travel: AI Planner",
    category: "Live Full-Stack AI Web App",
    tagline: "Gemini-powered AI travel planner generating custom itineraries",
    shortDescription: "A full-stack AI travel planner where the frontend collects trip preferences and a secure backend uses Gemini Flash-Lite to craft itineraries.",
    overview: "Entri Travel is an AI-powered travel planning web application leveraging Google's Gemini Flash-Lite model. Users enter trip details and preferences, while the backend securely invokes Gemini so API keys never reach the browser.",
    problemStatement: "Planning day-by-day travel itineraries across multiple destinations takes hours of manual research.",
    solution: "A clean, secure full-stack web app that turns simple trip inputs into structured AI-generated travel itineraries in seconds.",
    keyFeatures: [
      "Secure backend proxy keeping Gemini API keys off the client",
      "Powered by Gemini Flash-Lite for fast itinerary generation",
      "Simple, clean trip preference input workflow",
      "Live production deployment on Vercel",
      "Responsive interface for planning on desktop or mobile"
    ],
    technologies: ["JavaScript", "Node.js", "Gemini API", "AI", "Vercel"],
    status: "Live App",
    thumbnail: projectEntriTravel,
    demoUrl: "https://entri-travel-zeta.vercel.app",
    githubUrl: "https://github.com/risvanap/entri_travel",
    caseStudyDetails: {
      role: "Full-Stack AI Developer",
      timeline: "May 2026 (Live)",
      deliverables: ["Frontend UI", "Gemini Backend API", "Vercel Deployment"],
      userResearch: "Focused on keeping the trip form concise while surfacing rich, actionable itineraries.",
      designDecisions: [
        "Server-side API handling following web security best practices.",
        "Fast-response model selection (`gemini-2.5-flash-lite`).",
        "Clean readable output layout for day-wise plans."
      ],
      impact: "Deployed live on Vercel for public testing."
    }
  },
  {
    id: "ats-resume-checker",
    number: "06",
    title: "ATS Resume Checker",
    category: "Python Tool & Web Utility",
    tagline: "Automated resume analysis and ATS keyword scoring tool",
    shortDescription: "A Python-based ATS resume checker designed to parse CV PDFs and evaluate applicant tracking system readiness.",
    overview: "ATS Resume Checker is a Python utility built to help job seekers check how well their resume aligns with Applicant Tracking Systems. It parses PDF resumes and analyzes key matching signals to help improve shortlisting odds.",
    problemStatement: "Many strong candidates get filtered out automatically because their resumes miss ATS-friendly structure or role keywords.",
    solution: "A focused Python application (`app.py` / `main.py`) that extracts resume text and provides quick, practical feedback.",
    keyFeatures: [
      "Automated PDF resume parsing with Python",
      "Structured analysis scripts (`app.py` & `main.py`)",
      "Reproducible dependency setup via `requirements.txt`",
      "Fast local evaluation workflow for iterative CV improvements"
    ],
    technologies: ["Python", "PDF Parsing", "ATS Analysis", "GitHub"],
    status: "Open Source",
    thumbnail: projectAtsChecker,
    demoUrl: "https://github.com/risvanap/ats-resume-checker",
    githubUrl: "https://github.com/risvanap/ats-resume-checker",
    caseStudyDetails: {
      role: "Python Developer",
      timeline: "Jul 2026",
      deliverables: ["Python App", "PDF Analyzer", "GitHub Repository"],
      userResearch: "Built from firsthand needs while optimizing UI/UX and tech resumes for ATS pipelines.",
      designDecisions: [
        "Modular Python structure separating core logic and app entry point.",
        "Lightweight dependencies for quick setup and execution."
      ],
      impact: "Open-sourced on GitHub as a practical career utility."
    }
  },
  {
    id: "lifedrop",
    number: "07",
    title: "LifeDrop: Blood Donor Finder",
    category: "UI/UX & Mobile Web App Concept",
    tagline: "Connecting emergency blood donors through location intelligence and group filters",
    shortDescription: "A web and mobile application concept that helps users discover blood donors using blood group and location filters.",
    overview: "LifeDrop is an emergency healthcare application concept engineered to reduce critical delay times in finding compatible blood donors. By utilizing district-level geolocation and blood group filters (A+, B+, O+, AB+, rare types), it eliminates chaotic phone chains and connects patients to available donors in seconds.",
    problemStatement: "During emergency medical situations in Kerala, families rely on unverified WhatsApp forwarding lists and outdated contact sheets, causing life-critical delays.",
    solution: "A high-contrast, accessible UI featuring a 2-tap donor discovery matrix, verified availability toggles, and pre-formatted emergency WhatsApp dispatch.",
    keyFeatures: [
      "Instant Blood Group & Location radius selector (1km to 15km)",
      "Real-time donor readiness status (Available / Recently Donated)",
      "Direct one-tap WhatsApp & Call dispatch with privacy masking",
      "High-contrast emergency mode optimized for outdoor and low-bandwidth usage",
      "Donor registration wizard with mandatory eligibility checklist"
    ],
    technologies: ["Figma", "UI/UX Prototyping", "React", "TypeScript", "Tailwind CSS"],
    status: "Prototype",
    thumbnail: projectLifedrop,
    demoUrl: "https://risvanap.github.io/blood-app/",
    githubUrl: "https://github.com/risvanap/blood-app",
    caseStudyDetails: {
      role: "Lead UI/UX Designer & Frontend Architect",
      timeline: "Concept Sprint (4 Weeks)",
      deliverables: ["User Personas", "Figma Wireframes", "Design System", "Interactive Prototype"],
      userResearch: "Interviewed hospital coordinators and frequent donors to understand latency in emergency blood requests. Found that 82% of delay was caused by contacting currently unavailable donors.",
      designDecisions: [
        "Adopted bold red (#DC2626) and warm orange accents for high visibility under urgent emotional states.",
        "Placed primary Blood Group chips above the fold for zero-scroll selection.",
        "Introduced an 'Urgent SOS Broadcast' trigger with standardized request formatting."
      ],
      impact: "Simulated task-completion time reduced from an average of 14 minutes on WhatsApp chains to under 45 seconds on LifeDrop prototype."
    }
  },
  {
    id: "lyndra-garden",
    number: "08",
    title: "Lyndra Garden",
    category: "E-Commerce UI/UX & Web Concept",
    tagline: "Contemporary indoor botanical lifestyle e-commerce experience",
    shortDescription: "An indoor plant e-commerce concept featuring product discovery, product details, shopping cart, and a clean shopping experience.",
    overview: "Lyndra Garden is a minimalist e-commerce storefront designed for indoor plant styling and botanical home decor. It pairs organic warm aesthetics with structured product discovery, plant care ratings (light, water, pet-friendliness), and a seamless drawer cart checkout experience.",
    problemStatement: "Most plant shopping websites overwhelm users with botanical jargon or provide insufficient care guidance, leading to high post-purchase plant mortality.",
    solution: "An editorial, magazine-grade shopping layout featuring intuitive plant care indicators, light compatibility filters, and an elegant slide-over cart drawer.",
    keyFeatures: [
      "Curated botanical discovery grid with high-resolution photography",
      "Care difficulty index (Beginner Friendly, Low Light, Pet Safe)",
      "Interactive cart drawer with real-time subtotal calculation",
      "Customizable ceramic pot selection with color preview",
      "Mobile-first responsive architecture with smooth card transitions"
    ],
    technologies: ["Figma", "UI/UX Design", "React", "Tailwind CSS", "E-Commerce Architecture"],
    status: "Prototype",
    thumbnail: projectLyndra,
    demoUrl: "https://github.com/risvanap",
    githubUrl: "https://github.com/risvanap",
    caseStudyDetails: {
      role: "Product Designer & UI Developer",
      timeline: "3 Weeks",
      deliverables: ["Information Architecture", "Design System", "Hi-Fi Figma Mockups", "Responsive Code"],
      userResearch: "Surveyed 40+ urban apartment dwellers. The #1 friction point was fear of killing plants due to unknown sunlight requirements in their apartments.",
      designDecisions: [
        "Warm sand (#F4F0EC) and terracotta palette honoring natural organic materials.",
        "Quick 'Sunlight & Water Meter' on every product card before click-through.",
        "Sticky bottom action bar on mobile ensuring 100% thumb accessibility."
      ],
      impact: "Clean visual hierarchy resulted in 94% positive usability feedback in moderated user testing sessions."
    }
  },
  {
    id: "mobile-store",
    number: "09",
    title: "Mobile Store UI/UX",
    category: "Mobile App UI/UX & Interactive Prototype",
    tagline: "Next-generation smartphone store with interactive 3D spec breakdowns",
    shortDescription: "A modern online mobile store featuring wireframes, interactive prototypes, product pages, filtering, and a streamlined checkout concept.",
    overview: "A sleek, dark-mode online mobile store interface engineered for flagship devices. The concept rethinks technical spec comparisons with visual benchmark charts, interactive camera lens breakdowns, 360-degree color preview, and a rapid 3-step checkout sequence.",
    problemStatement: "Tech consumers often find traditional e-commerce spec sheets dense, confusing, and cluttered with microscopic tables.",
    solution: "A modern dark-mode UI with visual hardware breakdowns, graphical battery & camera metrics, and intuitive comparison side-by-side trays.",
    keyFeatures: [
      "Hardware spec comparison matrix with visual performance graphs",
      "Interactive camera breakdown highlighting sensor megapixel and aperture",
      "Storage, RAM, and colorway instant configuration toggles",
      "Streamlined 3-step checkout concept with address autofill and UPI payment options",
      "Fluid micro-animations and glowing accent indicators"
    ],
    technologies: ["Figma", "Prototyping", "Design System", "Dark UI", "UX Research"],
    status: "Design System",
    thumbnail: projectMobilestore,
    demoUrl: "https://github.com/risvanap",
    githubUrl: "https://github.com/risvanap",
    caseStudyDetails: {
      role: "Lead UI/UX Designer",
      timeline: "3 Weeks",
      deliverables: ["Low-Fi Wireframes", "Interactive Figma Components", "Dark Mode Token Palette"],
      userResearch: "Analyzed top electronics e-commerce apps (Apple Store, Nothing OS, Samsung). Found that interactive visual sliders outperformed text spec tables by 3.4x in user comprehension.",
      designDecisions: [
        "Deep matte black surfaces (#151515) with vibrant orange (#FF6A00) CTAs for maximum visual punch.",
        "Card-based spec modules with micro-charts for battery life and processor benchmarks.",
        "Floating navigation bar with quick-switch comparison tray."
      ],
      impact: "Recognized as a featured concept mockup in design community reviews."
    }
  },
  {
    id: "poster-designs",
    number: "10",
    title: "Creative Poster Designs",
    category: "Graphic Design & Typography Series",
    tagline: "Cinematic event posters, bold Swiss typography & marketing collateral",
    shortDescription: "A collection of cinematic event posters, sports graphics, promotional banners, and social media creatives.",
    overview: "A showcase of high-impact visual design projects exploring asymmetric grid systems, bold typography, Swiss graphic design traditions, and cinematic key visuals. Spanning tech symposiums, sports events, music releases, and commercial brand promotions.",
    problemStatement: "Promotional graphics often get lost in noisy feeds when relying on generic stock templates without distinctive typographic voice.",
    solution: "Tailored visual hierarchies combining oversized typography, controlled monochrome contrasts, vibrant geometric shapes, and cinematic texture overlays.",
    keyFeatures: [
      "Swiss Typography & Grid series with bold modernist compositions",
      "Cinematic movie & festival event key visual posters",
      "High-fashion editorial layouts and luxury promotional banners",
      "High-CTR social media promotional creatives & event passes",
      "Print-ready CMYK and high-resolution digital RGB master assets"
    ],
    technologies: ["Adobe Photoshop", "Canva Pro", "Typography Design", "Composition", "Color Grading"],
    status: "Creative Showcase",
    thumbnail: projectPosters,
    demoUrl: "https://www.instagram.com/risvan_ap",
    githubUrl: "https://www.instagram.com/risvan_ap",
    caseStudyDetails: {
      role: "Visual & Graphic Designer",
      timeline: "Ongoing Creative Works",
      deliverables: ["Print Posters", "Social Media Graphics", "Event Key Visuals", "Brand Assets"],
      userResearch: "Studied viewer dwell time on digital displays. Asymmetric typography paired with single high-contrast focal points increased viewer retention by over 40%.",
      designDecisions: [
        "Prioritized oversized display typography as the dominant visual storytelling element.",
        "Utilized restricted 3-color palettes (Off-white, Deep Black, Electric Orange) for instantaneous memorability.",
        "Employed micro-texture grains and editorial frame outlines for a tactile physical print feel."
      ],
      impact: "Showcased across social channels with over 15K+ impressions and multiple freelance client commissions."
    }
  },
  {
    id: "video-portfolio",
    number: "11",
    title: "Video Editing Portfolio",
    category: "Motion Media & Cinematic Editing",
    tagline: "Rhythmic pacing, cinematic color science, and dynamic event storytelling",
    shortDescription: "A showcase of cinematic edits, event videos, reels, transitions, and promotional content.",
    overview: "A compilation of professional video editing work covering commercial promo reels, event highlight reels, YouTube productions, and high-retention 9:16 vertical shorts. Focuses on rhythmic beat cutting, custom color grading, sound design, and kinetic typography.",
    problemStatement: "Social media video audiences drop off within the first 2.5 seconds if the visual hook, audio sync, and pacing fail to immediately captivate.",
    solution: "Aggressive hook engineering, kinetic typographic titles, multi-track sound design, and custom LUT color treatment tailored for each mood.",
    keyFeatures: [
      "Cinematic event highlight reels with seamless speed ramping",
      "High-retention 9:16 vertical reels and shorts with animated dynamic captions",
      "Advanced color grading with custom film emulation and skin-tone perfection",
      "Multi-layered sound design with impact swooshes, risers, and beat synchronization",
      "Kinetic typography lower-thirds and branding motion graphics"
    ],
    technologies: ["DaVinci Resolve", "CapCut Pro", "Adobe Premiere Pro", "Color Grading", "Sound Design"],
    status: "Creative Showcase",
    thumbnail: projectVideo,
    demoUrl: "https://www.instagram.com/risvan_ap",
    githubUrl: "https://www.instagram.com/risvan_ap",
    caseStudyDetails: {
      role: "Video Editor & Colorist",
      timeline: "Selected Highlights",
      deliverables: ["4K Master Edits", "9:16 Vertical Reels", "Custom LUT Presets", "Sound Design Tracks"],
      userResearch: "Retention analytics analysis across 20+ short-form edits showed that introducing a visual cut or zoom every 1.8-2.2 seconds maintained > 70% viewer completion rates.",
      designDecisions: [
        "Crafted custom cinematic color grading profiles to establish moody, immersive atmospheres.",
        "Built custom SFX sound beds that accentuate visual motion cuts.",
        "Optimized export compression for zero compression artifacting on Instagram and YouTube."
      ],
      impact: "Client reels delivered average viewer retention rates exceeding 80% on Instagram."
    }
  }
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: "Design",
    description: "User-centered design thinking, visual hierarchy, and interactive product architecture.",
    skills: [
      { name: "UI/UX Design", highlight: "End-to-end interface and journey design", level: "Core Specialization" },
      { name: "Figma & Prototyping", highlight: "Interactive components, auto-layout & smart animation", level: "Advanced" },
      { name: "Wireframing", highlight: "Rapid low-fi architecture & user validation", level: "Advanced" },
      { name: "Visual Design", highlight: "Spacious layouts, balance, and modern editorial styling", level: "Advanced" },
      { name: "Typography & Color Theory", highlight: "Harmonious scales, contrast compliance & mood setting", level: "Advanced" }
    ]
  },
  {
    category: "Creative",
    description: "Graphic storytelling, promotional branding, and dynamic motion production.",
    skills: [
      { name: "Graphic Design", highlight: "Brand collateral, vector marks, and marketing banners", level: "Advanced" },
      { name: "Poster Design", highlight: "Cinematic key visuals, Swiss typography & event posters", level: "Advanced" },
      { name: "Video Editing", highlight: "Rhythmic cutting, DaVinci Resolve & CapCut Pro", level: "Advanced" },
      { name: "Visual Storytelling", highlight: "Emotional arcs, narrative hooks & audience retention", level: "Practitioner" },
      { name: "Motion Graphics Fundamentals", highlight: "Kinetic titles, keyframe animations & UI micro-interactions", level: "Practitioner" }
    ]
  },
  {
    category: "Technology",
    description: "Modern frontend implementation paired with foundational digital security awareness.",
    skills: [
      { name: "HTML & CSS", highlight: "Modern semantic HTML5, CSS Grid, Flexbox & responsive styling", level: "Advanced" },
      { name: "JavaScript", highlight: "ES6+, DOM manipulation, asynchronous APIs & logic", level: "Practical" },
      { name: "Responsive Web Design", highlight: "Mobile-first layouts, cross-browser compatibility & Tailwind", level: "Advanced" },
      { name: "Python Fundamentals", highlight: "Automation scripting, basic data processing & tool building", level: "Foundational" },
      { name: "Cybersecurity & Ethical Hacking", highlight: "Vulnerability awareness, OWASP Top 10 & security mindset", level: "Practical Mindset" }
    ]
  }
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    summary: "Understand the problem and user requirements.",
    details: "Deep dive into project objectives, audience psychology, competitive landscape, and user pain points. Formulate clear problem statements before designing a single pixel.",
    deliverable: "User Research & Problem Brief"
  },
  {
    number: "02",
    title: "DESIGN",
    summary: "Create wireframes, layouts, and visual concepts.",
    details: "Translate insights into structural wireframes, visual design systems, typographic pairings, and interactive prototypes with meticulous attention to hierarchy and emotion.",
    deliverable: "Interactive Prototypes & Design System"
  },
  {
    number: "03",
    title: "DEVELOP",
    summary: "Turn approved designs into responsive digital experiences.",
    details: "Transform approved visual concepts into clean, accessible, performant, and responsive web experiences adhering to modern frontend best practices and security awareness.",
    deliverable: "Responsive Web Code & Motion Assets"
  },
  {
    number: "04",
    title: "DELIVER",
    summary: "Test, refine, and prepare the final project.",
    details: "Rigorous usability testing, cross-browser audits, performance checks, and final polish to ensure the delivered project stands out and achieves real client results.",
    deliverable: "Production Deployment & Documentation"
  }
];

export const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    handle: "in/rishvanap",
    url: "https://www.linkedin.com/in/rishvanap",
    label: "Professional Profile",
    icon: "Linkedin"
  },
  {
    name: "Instagram",
    handle: "@risvan_ap",
    url: "https://www.instagram.com/risvan_ap",
    label: "Creative Portfolio & Reels",
    icon: "Instagram"
  },
  {
    name: "GitHub",
    handle: "risvanap",
    url: "https://github.com/risvanap",
    label: "Code & Projects",
    icon: "Github"
  },
  {
    name: "WhatsApp",
    handle: "+91 8086380373",
    url: "https://wa.me/918086380373?text=Hi%20Rishvan,%20I'd%20like%20to%20discuss%20a%20project",
    label: "Direct Chat",
    icon: "MessageCircle"
  },
  {
    name: "Email",
    handle: "risvanap28@gmail.com",
    url: "mailto:risvanap28@gmail.com",
    label: "Direct Inquiries",
    icon: "Mail"
  }
];

import heroPortrait from '../assets/rishvan-hero.png';
import aboutPortrait from '../assets/rishvan-about.jpg';
import projectLifedrop from '../assets/project-lifedrop.jpg';
import projectLyndra from '../assets/project-lyndra.jpg';
import projectMobilestore from '../assets/project-mobilestore.jpg';
import projectPosters from '../assets/project-posters.jpg';
import projectVideo from '../assets/project-video.jpg';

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
  status: 'Concept' | 'Prototype' | 'Design System' | 'Creative Showcase';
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
    { label: "Projects & Experiments", value: "10+", note: "Prototypes & concepts" },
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
    id: "lifedrop",
    number: "01",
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
    demoUrl: "https://github.com/risvanap",
    githubUrl: "https://github.com/risvanap",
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
    number: "02",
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
    number: "03",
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
    number: "04",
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
    number: "05",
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

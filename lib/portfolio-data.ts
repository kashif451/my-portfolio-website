export type TechItem = {
  name: string;
  category: string;
  summary: string;
  proficiency: string;
  accent: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  icon: "mobile" | "backend" | "education";
};

export type ProjectItem = {
  name: string;
  description: string;
  outcome: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  accent: string;
  architecture: string[];
};

export const navLinks = [
  { label: "Expertise", href: "#expertise" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Professional Experience", value: "1.5 Years" },
  { label: "Core Focus", value: "Mobile + Backend" },
  { label: "Delivery Style", value: "Performance First" },
];

export const techStack: TechItem[] = [
  {
    name: "React Native",
    category: "Mobile",
    summary:
      "Cross-platform delivery with native iOS and Android integration for polished, production-grade apps.",
    proficiency: "Strong in custom UI flows, native module integration, and performance-minded mobile architecture.",
    accent: "from-cyan-400/40 to-sky-500/10",
  },
  {
    name: "Google Analytics",
    category: "Analytics",
    summary:
      "Behavior and performance tracking that helps turn shipped products into measurable, optimizable systems.",
    proficiency:
      "Used to understand product behavior, user journeys, and performance signals so frontend and backend decisions can be guided by real usage data.",
    accent: "from-sky-400/40 to-blue-500/10",
  },
  {
    name: "Redux",
    category: "State",
    summary:
      "Predictable state management for feature-rich products with multi-step flows and shared business logic.",
    proficiency: "Used for keeping complex UI state synchronized across mobile and web surfaces.",
    accent: "from-cyan-300/40 to-indigo-500/10",
  },
  {
    name: "Laravel",
    category: "Backend",
    summary:
      "Structured backend systems for APIs, dashboards, payment flows, and business-critical operations.",
    proficiency: "Experienced with RESTful API design, modular Laravel services, and backend workflows that support scaling products.",
    accent: "from-sky-300/40 to-cyan-500/10",
  },
  {
    name: "Firebase",
    category: "Platform",
    summary:
      "Realtime support services for authentication, notifications, and fast-moving mobile experiences.",
    proficiency: "Practical integration for app services that complement Laravel and mobile delivery.",
    accent: "from-cyan-400/30 to-teal-400/10",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Cvaley",
    role: "Full Stack Developer",
    period: "Sep 2024 - Present",
    description:
      "Owning mobile and backend delivery for full-fledged e-commerce products where reliability, speed, and smooth UX need to work together.",
    highlights: [
      "Built two complete e-commerce mobile applications, Modmon and the Cvaley e-commerce app, as full-fledged end-to-end products.",
      "Delivered React Native app flows connected to Laravel-powered backend business logic for catalog, checkout, and order experiences.",
      "Implemented push notifications, Google Analytics, and Redux-based state management in both mobile applications.",
      "Added translation features with multilanguage support to make both apps usable across different languages.",
      "Integrated Tap payment gateway flows to support secure and practical checkout experiences.",
      "Improved application load times by 15% through optimization across data flow, rendering, and request handling.",
    ],
    icon: "mobile",
  },
  {
    company: "Codevibe",
    role: "PHP / Laravel Developer",
    period: "Earlier Role",
    description:
      "Focused on backend systems and admin tooling that turn structured data into dependable operational workflows.",
    highlights: [
      "Delivered admin dashboards for clearer internal visibility and faster team operations.",
      "Worked on vehicle database structures designed for maintainable CRUD flows and scalable data organization.",
      "Strengthened the foundation that now informs full-stack problem solving across mobile and web architecture.",
    ],
    icon: "backend",
  },
  {
    company: "Punjab University",
    role: "BSIT",
    period: "Academic Foundation",
    description:
      "Academic training that grounded software fundamentals and evolved into a hands-on focus on shipping full-stack products.",
    highlights: [
      "Built a strong base in software engineering, problem solving, and systems thinking.",
      "Connected classroom foundations with real delivery in mobile apps, APIs, and business logic design.",
      "Shaped a developer mindset centered on clarity, maintainability, and measurable outcomes.",
    ],
    icon: "education",
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Modmon E-Commerce App",
    description:
      "A full-fledged e-commerce mobile application built to connect product discovery, cart behavior, checkout, notifications, analytics, and backend orchestration into one polished flow.",
    outcome:
      "Shows end-to-end ownership across mobile UX, Redux state handling, multilingual support, API coordination, and commerce reliability.",
    tech: [
      "React Native",
      "Laravel",
      "REST APIs",
      "Redux",
      "Google Analytics",
      "Push Notifications",
      "Localization",
    ],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    accent: "cyan",
    architecture: [
      "Mobile UI Layer",
      "Redux State",
      "API Gateway",
      "Push Notifications",
      "Analytics Events",
      "Payment Services",
      "Multilanguage Content",
    ],
  },
  {
    name: "Cvaley E-Commerce App",
    description:
      "A commerce-focused mobile app experience designed for smooth browsing, practical checkout flows, push notifications, analytics tracking, and dependable backend-connected operations.",
    outcome:
      "Highlights full-stack execution across product UX, Redux state management, translation support, payment integration, and scalable backend communication.",
    tech: [
      "React Native",
      "Laravel",
      "Redux",
      "Google Analytics",
      "Push Notifications",
      "Localization",
    ],
    githubUrl: "https://github.com/kashif451",
    liveUrl: "https://example.com/",
    accent: "blue",
    architecture: [
      "Mobile Storefront",
      "Redux State",
      "Secure APIs",
      "Push Notifications",
      "Analytics Events",
      "Checkout Flow",
      "Multilanguage Support",
    ],
  },
  {
    name: "PremiumAuto",
    description:
      "An automotive platform for structured inventory workflows, dashboard management, and scalable vehicle data handling.",
    outcome:
      "Highlights database thinking, dashboard design, and the backend discipline needed for complex catalog experiences.",
    tech: ["PHP", "Laravel", "Admin Dashboards", "MySQL"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    accent: "teal",
    architecture: [
      "Inventory UI",
      "Admin Controls",
      "Data Models",
      "Search Filters",
      "Reporting Layer",
    ],
  },
];

export const contactInfo = {
  phone: "+92 3097224478",
  email: "kashifnadeem.dev@gmail.com",
  github: "https://github.com/kashif451",
  linkedin: "https://www.linkedin.com/in/kashifnadeem9",
};

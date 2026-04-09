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
    name: "Next.js",
    category: "Frontend",
    summary:
      "App Router-driven interfaces that stay fast, maintainable, and structured for scale.",
    proficiency: "Comfortable shaping developer-focused frontends with reusable sections, SSR-first rendering, and clean composition.",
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
    role: "Senior Full Stack Developer",
    period: "Sep 2024 - Present",
    description:
      "Owning mobile and backend delivery for commerce-focused products where reliability, speed, and smooth UX matter together.",
    highlights: [
      "Built end-to-end e-commerce applications spanning React Native clients and Laravel-powered business logic.",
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
    name: "Evo Prime",
    description:
      "A performance-focused commerce experience blending mobile convenience with backend orchestration for reliable ordering flows.",
    outcome:
      "Designed to show how product polish, payment logic, and API structure meet in a single mobile-first system.",
    tech: ["React Native", "Laravel", "REST APIs", "Redux"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    accent: "cyan",
    architecture: [
      "Mobile UI Layer",
      "State Orchestration",
      "API Gateway",
      "Payment Services",
      "Fulfillment Data",
    ],
  },
  {
    name: "Health Ease",
    description:
      "A healthcare-oriented product concept centered on clean patient-facing journeys, dependable data movement, and maintainable architecture.",
    outcome:
      "Built to communicate trust, clarity, and coordinated frontend-backend behavior in a sensitive domain.",
    tech: ["Next.js", "Laravel", "Firebase", "Context API"],
    githubUrl: "https://github.com/",
    liveUrl: "https://example.com/",
    accent: "blue",
    architecture: [
      "Patient Portal",
      "Session State",
      "Secure APIs",
      "Realtime Updates",
      "Care Records",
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
  phone: "03097224478",
  email: "work.kashif.nadeem@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

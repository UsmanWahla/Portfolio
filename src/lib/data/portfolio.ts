import type {
  Certificate,
  ContactInfo,
  Education,
  Experience,
  FeaturedProject,
  NavLink,
  Project,
  SkillCategory,
  Stat,
} from "@/types";

export const siteConfig = {
  name: "Muhammad Usman Tahir",
  title: "Full Stack Developer",
  description:
    "I build scalable mobile applications, backend APIs, and Shopify solutions that solve real-world business problems.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://usman-portfolio-tau-teal.vercel.app",
  ogImage: "/opengraph-image",
  profileImage: "/profile.png",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "UsmanWahla",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const typingRoles = [
  "React Native Developer",
  "Node.js Developer",
  "Shopify Developer",
  "Python Developer",
];

export const stats: Stat[] = [
  { value: 3, suffix: "+", label: "Projects" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 1, label: "Internship" },
  { value: 2026, label: "Graduate" },
];

export const aboutHighlights = [
  "Software Engineering Graduate — Iqra University Islamabad",
  "Passionate Full Stack Developer building end-to-end solutions",
  "Specialized in mobile applications with React Native & Expo",
  "Experienced in backend systems, REST APIs, and database design",
  "Exploring Machine Learning for predictive analytics",
  "Deep knowledge of the Shopify ecosystem and GraphQL APIs",
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React Native", icon: "smartphone" },
      { name: "Expo", icon: "layers" },
      { name: "HTML", icon: "code" },
      { name: "CSS", icon: "palette" },
      { name: "Tailwind", icon: "wind" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "server" },
      { name: "Express.js", icon: "zap" },
      { name: "REST APIs", icon: "globe" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: "database" },
      { name: "Firebase", icon: "flame" },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", icon: "braces" },
      { name: "Python", icon: "snake" },
      { name: "Java", icon: "coffee" },
      { name: "C++", icon: "cpu" },
    ],
  },
  {
    title: "APIs",
    skills: [
      { name: "Shopify GraphQL", icon: "shopping-bag" },
      { name: "Storefront API", icon: "store" },
      { name: "Twilio", icon: "phone" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "git-branch" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "send" },
      { name: "Figma", icon: "figma" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    title: "Python Developer Intern",
    company: "Techish Sol",
    startDate: "July 2024",
    endDate: "September 2024",
    responsibilities: [
      "Developed an Employee Management System with full CRUD operations",
      "Implemented automation workflows to streamline HR processes",
      "Applied Python OOP principles for maintainable, modular code",
      "Designed and integrated relational database schemas",
    ],
  },
  {
    title: "Facebook Marketplace Specialist",
    company: "Product Listing & Lead Management",
    startDate: "February 2025",
    endDate: "June 2025",
    responsibilities: [
      "Created and optimized product listings for maximum visibility",
      "Managed customer communication and inquiry responses",
      "Tracked and nurtured leads through the sales pipeline",
      "Provided sales support and conversion optimization",
    ],
  },
];

export const featuredProject: FeaturedProject = {
  title: "Shopify Mobile App Builder",
  description:
    "A full-stack platform enabling Shopify merchants to launch branded mobile apps with real-time product sync, order management, and customer engagement features.",
  overview:
    "Built a comprehensive mobile commerce solution — Deals Hub — that bridges Shopify stores with native mobile experiences. The app includes product browsing, cart & checkout, wishlists, order tracking, multi-currency support, and a polished onboarding flow.",
  role: "Full Stack Developer",
  responsibilities: [
    "Architected the mobile app using React Native and Expo",
    "Built RESTful backend APIs with Node.js and Express",
    "Integrated Shopify GraphQL Admin and Storefront APIs",
    "Designed MySQL database schema for multi-tenant architecture",
    "Implemented Twilio voice calling for customer support",
    "Configured Firebase for push notifications and analytics",
  ],
  techStack: [
    "React Native",
    "Expo",
    "Node.js",
    "Express",
    "MySQL",
    "Shopify GraphQL",
    "Twilio",
    "Firebase",
    "Figma",
  ],
  features: [
    "Secure Login",
    "Product Sync",
    "Order Sync",
    "Wishlist",
    "Cart",
    "Checkout",
    "Theme Customization",
    "Analytics Dashboard",
    "Push Notifications",
    "Twilio Voice Calls",
  ],
  challenges: [
    "Real-time product synchronization across Shopify and mobile app",
    "Handling multi-store authentication and session management",
    "Optimizing GraphQL queries for large product catalogs",
    "Ensuring seamless checkout flow with Shopify's payment gateway",
  ],
  solutions: [
    "Implemented webhook-driven sync with retry logic and conflict resolution",
    "Built JWT-based auth with refresh tokens and role-based access control",
    "Used cursor-based pagination and query batching for GraphQL optimization",
    "Integrated Shopify Checkout API with native WebView fallback",
  ],
  architecture: [
    "Shopify",
    "Backend API",
    "MySQL",
    "Mobile App",
    "Customer",
  ],
  tags: ["React Native", "Node.js", "Shopify", "Full Stack"],
  screenshots: [
    {
      src: "/projects/home.png",
      title: "Deals Hub Home",
      description: "Product catalog, categories, banners & search",
    },
    {
      src: "/projects/product-detail.png",
      title: "Product Detail",
      description: "Color/size selection, reviews & add to cart",
    },
    {
      src: "/projects/splash.png",
      title: "Onboarding",
      description: "Welcome splash screen with get started flow",
    },
    {
      src: "/projects/profile-menu.png",
      title: "Profile & Orders",
      description: "User profile, wishlist & order management",
    },
    {
      src: "/projects/sidebar.png",
      title: "Navigation Drawer",
      description: "Sidebar menu with currency & account settings",
    },
  ],
  github: "https://github.com/UsmanWahla",
};

export const otherProjects: Project[] = [
  {
    title: "Student Performance Prediction",
    description:
      "Machine learning system that predicts student academic performance using classification algorithms, feature engineering, and accuracy evaluation metrics.",
    tags: ["Python", "Machine Learning", "Classification", "Feature Engineering"],
    github: "https://github.com/UsmanWahla",
  },
  {
    title: "Employee Management System",
    description:
      "Python-based CRUD application for managing employee records with OOP design patterns and relational database integration.",
    tags: ["Python", "CRUD", "Database", "OOP"],
    github: "https://github.com/UsmanWahla",
  },
];

export const education: Education = {
  degree: "BS Software Engineering",
  institution: "Iqra University Islamabad",
  period: "2022 – 2026",
  cgpa: "3.01",
};

export const certificates: Certificate[] = [];

export const contactInfo: ContactInfo = {
  email: "usmanwahla627@gmail.com",
  phone: "+92 315 4614472",
  linkedin: "https://www.linkedin.com/in/usman-tahir-dev",
  github: "https://github.com/UsmanWahla",
  location: "Islamabad, Pakistan",
};

export const socialLinks = [
  { label: "GitHub", href: contactInfo.github, icon: "github" },
  { label: "LinkedIn", href: contactInfo.linkedin, icon: "linkedin" },
  { label: "Email", href: `mailto:${contactInfo.email}`, icon: "mail" },
];

export const floatingTechIcons = [
  "react",
  "node",
  "python",
  "shopify",
  "firebase",
  "github",
];

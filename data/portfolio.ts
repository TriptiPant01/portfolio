import type {
  Education,
  Experience,
  NavItem,
  Profile,
  Project,
  SkillGroup,
} from "@/types/portfolio";

/*
 * All personal content lives here.
 * Source: the CV, plus the title, intro, About note and "Automation: n8n" skill
 * that the owner added. Those four are not in the CV.
 * Images are null until real files are added to /public.
 * Phone and CV download are intentionally left out.
 * Project links are added as they become available (null/empty means no button).
 */

export const profile: Profile = {
  name: "Tripti Pant",
  title: "Senior React Native & Full-Stack Developer | Automation",
  location: "Kathmandu, Nepal",
  email: "itsmetripti20@gmail.com",
  github: "https://github.com/TriptiPant01",
  summary:
    "Senior React Native and full-stack developer with 7+ years building cross-platform iOS and Android apps and modern web platforms. I have led development teams, shipped pixel-perfect UI, integrated REST and GraphQL APIs, and released apps to the App Store, Google Play and the web. I work with the React Native New Architecture, TypeScript, Redux Toolkit, Next.js and Node.js, and I care about clean architecture, performance and mentoring engineers.",
  aboutNote:
    "I also build automation workflows with n8n to reduce repetitive manual work.",
  heroIntro:
    "I build cross-platform mobile apps and modern web platforms, and automate workflows with n8n.",
};

export const navItems: NavItem[] = [
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Projects", sectionId: "projects" },
  { label: "Automation", sectionId: "automation" },
  { label: "Skills", sectionId: "skills" },
  { label: "Education", sectionId: "education" },
  { label: "Contact", sectionId: "contact" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Mobile",
    items: [
      "React Native (New Architecture, JSI, Fabric, TurboModules)",
      "Hermes",
      "iOS (Xcode)",
      "Android (Gradle)",
    ],
  },
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Python", "HTML", "CSS"],
  },
  {
    category: "Frontend / Web",
    items: [
      "React",
      "Next.js (App Router, SSR, SSG, API Routes)",
      "Redux Toolkit",
      "Redux Saga",
      "GraphQL",
    ],
  },
  {
    category: "Backend & DB",
    items: ["Node.js", "TypeORM", "REST APIs", "Postman", "Neon (PostgreSQL)", "Python"],
  },
  {
    category: "CI/CD & DevOps",
    items: ["Vercel"],
  },
  {
    category: "Automation",
    items: ["n8n"],
  },
  {
    category: "Tools",
    items: ["Git", "GitLab", "Zoho", "Redmine", "VS Code", "Android Studio", "Xcode", "macOS", "Linux", "Windows"],
  },
  {
    category: "App Deployment",
    items: ["App Store (iOS)", "Google Play Store", "Vercel", "OTA updates", "performance profiling"],
  },
];

export const experiences: Experience[] = [
  {
    id: "bajra",
    role: "Senior React Native & Full-Stack Developer",
    company: "Bajra Technologies",
    dates: "March 2023 – Present",
    achievements: [
      "Led mobile development across multiple React Native projects, owning architecture decisions and enforcing code quality through code reviews and pair programming.",
      "Implemented pixel-perfect UI from Figma/Zeplin designs and integrated RESTful and GraphQL APIs with offline handling, token refresh and error boundaries.",
      "Managed App Store and Play Store submissions and coordinated release cycles across iOS and Android.",
      "Mentored junior developers and contributed to Agile sprint planning and retrospectives.",
    ],
    technologies: ["React Native", "TypeScript", "GraphQL", "REST APIs", "Next.js", "Python"],
  },
  {
    id: "swatlab",
    role: "Full-Stack Developer (Freelance)",
    company: "SwatLab CMS",
    dates: "2023 – 2024",
    achievements: [
      "Designed and built a laboratory CMS using Next.js and Node.js, deployed on Vercel.",
      "Integrated Neon serverless PostgreSQL for lab records, test results and user roles.",
      "Built REST API routes with authentication, role-based access control and CRUD operations. Delivered solo from system design to production.",
    ],
    technologies: ["Next.js", "Node.js", "Neon PostgreSQL", "Vercel"],
  },
  {
    id: "techaxis",
    role: "JavaScript Mentor — MERN Stack",
    company: "TechAxis Nepal",
    dates: "December 2022 – February 2023",
    achievements: [
      "Designed and delivered hands-on MERN stack curriculum for aspiring developers.",
      "Guided students through project architecture, API design, debugging and deployment workflows.",
    ],
    technologies: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    id: "xabit",
    role: "Lead Developer / React Native Developer",
    company: "Xabit Analytics & Blue Harvest London",
    dates: "October 2021 – 2022",
    achievements: [
      "Led end-to-end feature development at Xabit Analytics, managing a small team and coordinating delivery against business requirements.",
      "Worked part-time as a React Native developer for Blue Harvest London on a UK consumer mobile app.",
      "Handled cross-platform builds, App Store and Play Store submissions, release management and hotfix deployments.",
    ],
    technologies: ["React Native"],
  },
  {
    id: "godamwale",
    role: "Lead Developer (Freelance)",
    company: "Godamwale — Indian Logistics Platform",
    dates: "2020 – 2021",
    achievements: [
      "Sole lead developer responsible for architecture, development and delivery of a logistics and warehouse management app.",
      "Implemented the full mobile feature set and backend API integrations, and managed iOS and Android production deployments.",
    ],
    technologies: ["React Native"],
  },
  {
    id: "crupee",
    role: "Senior App Developer",
    company: "Crupee.org",
    dates: "2019 – 2020",
    achievements: [
      "Developed and maintained React Native features for a fintech mobile application.",
      "Implemented platform-specific UI and collaborated with the backend team on API contract design and integration.",
    ],
    technologies: ["React Native"],
  },
  {
    id: "outlines",
    role: "Junior App Developer",
    company: "Outlines and Research Development",
    dates: "June 2017 – April 2019",
    achievements: [
      "Built and published Patan Heritage Walk (React Native) on the iOS App Store and Google Play.",
      "Developed KinderGarten parent and teacher apps for EuroKids, including push notifications, real-time updates and multilingual support.",
      "Built the Classibazzar mobile app and gained a foundation in cross-platform architecture and API integration.",
    ],
    technologies: ["React Native"],
  },
  {
    id: "cloud-factory",
    role: "Associate Quality Analyst",
    company: "Cloud Factory (Sprout Technology)",
    dates: "January 2016 – June 2017",
    achievements: [
      "Performed manual and script-based API testing on cloud data processing projects.",
      "Managed the bug lifecycle in Redmine and Gemini, working with developers to resolve defects.",
    ],
    technologies: ["Redmine", "Gemini"],
  },
  {
    id: "avionte",
    role: "Quality Analyst",
    company: "Avionte Solution",
    dates: "January 2014 – September 2014",
    achievements: [
      "Conducted manual testing of web-based HR and staffing platforms, documented bugs and verified fixes against requirements.",
    ],
    technologies: [],
  },
];

export const educations: Education[] = [
  {
    id: "master-it",
    degree: "Master of Information Technology",
    institution: "Lord Buddha Education Foundation, Kathmandu",
    university: "Sikkim Manipal University",
    year: "2017",
  },
  {
    id: "bachelor-engineering",
    degree: "Bachelor of Engineering — Computer Engineering",
    institution: "Apex College, Kathmandu",
    university: "Pokhara University",
    year: "2012",
  },
];

export const languages: string[] = [
  "Nepali — Native",
  "English — Professional working proficiency",
];

export const projects: Project[] = [
  {
    id: "patan-heritage-walk",
    name: "Patan Heritage Walk",
    description: "Cultural heritage tour app, published on the App Store and Google Play.",
    details:
      "A cultural heritage tour app built with React Native. I built and published it on the App Store and Google Play while working at Outlines and Research Development.",
    technologies: ["React Native"],
    links: [],
    image: "/projects/patan-heritage-walk.jpg",
    imageAlt: "Patan Heritage Walk app sign-in screen",
  },
  {
    id: "swatlab",
    name: "SwatLab CMS",
    description: "Laboratory CMS with lab records, test results and role-based access, built solo.",
    details:
      "A laboratory content management system that I designed and built solo, from system design to production. It manages lab records, test results and user roles. I built it with Next.js and Node.js, using Neon serverless PostgreSQL. The REST API routes include authentication, role-based access control and CRUD operations. It is deployed on Vercel.",
    technologies: ["Next.js", "Node.js", "Neon PostgreSQL", "Vercel"],
    links: [{ label: "View site", href: "https://swatlab-l5d8.vercel.app" }],
    image: null,
    imageAlt: "SwatLab CMS screenshot (placeholder)",
  },
  {
    id: "fairglow",
    name: "Fairglow",
    description: "Full-stack web platform with authentication, dynamic data fetching and responsive UI.",
    details:
      "A full-stack web platform with authentication, dynamic data fetching and a responsive UI, built with Next.js and Python. It was shipped during my time at Bajra Technologies.",
    technologies: ["Next.js", "Python"],
    links: [{ label: "View site", href: "https://www.fairglow.io/en" }],
    image: "/projects/fairglow.png",
    imageAlt: "Fairglow emissions dashboard showing scope 1, 2 and 3 results",
  },
  {
    id: "lekhandas",
    name: "Lekhandas",
    description: "Component-driven web platform with API integration.",
    details:
      "A component-driven platform with API integration. The web version uses React. It was shipped during my time at Bajra Technologies.",
    technologies: ["React"],
    links: [
      { label: "View site", href: "https://lekhandas.bajratechnologies.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=ai.bajra.lekhandas" },
    ],
    image: null,
    imageAlt: "Lekhandas screenshot (placeholder)",
  },
  {
    id: "himalayan-java",
    name: "Himalayan Java",
    description: "Coffee chain app for iOS and Android.",
    details:
      "A coffee chain app for iOS and Android, built with React Native.",
    technologies: ["React Native"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.javaecommerce",
      },
    ],
    image: "/projects/himalayan-java.webp",
    imageAlt: "Himalayan Java app home screen with featured drinks",
  },
  {
    id: "nfluence",
    name: "Nfluence",
    description: "Social influence platform for iOS and Android.",
    details:
      "A social influence platform for iOS and Android, built with React Native.",
    technologies: ["React Native"],
    links: [],
    image: null,
    imageAlt: "Nfluence app screenshot (placeholder)",
  },
  {
    id: "objektiv",
    name: "Objektiv Habit Tracker",
    description: "Freelance habit and productivity app.",
    details:
      "A habit and productivity app built with React Native as a freelance project.",
    technologies: ["React Native"],
    links: [],
    image: null,
    imageAlt: "Objektiv Habit Tracker screenshot (placeholder)",
  },
  {
    id: "godamwale",
    name: "Godamwale",
    description: "Logistics and warehouse management app for iOS and Android, as sole lead developer.",
    details:
      "A logistics and warehouse management app for an Indian logistics platform. As the sole lead developer, I was responsible for its architecture, development and delivery. I implemented the full mobile feature set and backend API integrations, and managed the iOS and Android production deployments.",
    technologies: ["React Native"],
    links: [],
    image: null,
    imageAlt: "Godamwale app screenshot (placeholder)",
  },
  {
    id: "kiosk-patan",
    name: "KIOSK for Patan",
    description: "Interactive public touch kiosk deployed at Golden Temple and Nagbahal.",
    details:
      "An interactive public touch kiosk built with React, deployed at the Golden Temple and Nagbahal.",
    technologies: ["React"],
    links: [],
    image: null,
    imageAlt: "Patan KIOSK screenshot (placeholder)",
  },
];

export const automationProjects: Project[] = [
  {
    id: "god-quote-video-form",
    name: "God Quote Video Form",
    description:
      "An n8n form that turns a god name, a quote and an optional image into a short video.",
    technologies: ["n8n", "Video Automation"],
    links: [],
    image: null,
    imageAlt: "God Quote Video Form workflow screenshot (placeholder)",
  },
  {
    id: "ai-customer-email-categorizer",
    name: "AI Customer Email Categorizer",
    description:
      "An n8n workflow that uses AI to read and categorize customer emails, saves them to Google Sheets and sends a Gmail alert for urgent ones.",
    technologies: ["n8n", "AI", "Gmail", "Google Sheets"],
    links: [],
    image: null,
    imageAlt: "AI Customer Email Categorizer workflow screenshot (placeholder)",
  },
  {
    id: "ai-bill-scanner",
    name: "AI Bill Scanner",
    description:
      "A mobile app and n8n workflow that scans bills with the phone camera, reads them with AI vision and saves the data to Google Sheets.",
    technologies: ["Expo", "n8n", "AI Vision", "Google Sheets"],
    links: [],
    image: null,
    imageAlt: "AI Bill Scanner app screenshot (placeholder)",
  },
  {
    id: "ai-lead-qualification",
    name: "AI Lead Qualification System",
    description: "A system for qualifying sales leads, with a dashboard.",
    technologies: ["n8n", "Next.js", "Supabase", "Claude API"],
    links: [],
    image: null,
    imageAlt: "AI Lead Qualification System dashboard screenshot (placeholder)",
    status: "in-progress",
  },
];

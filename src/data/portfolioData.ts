export interface Profile {
  name: string;
  shortName: string;
  role: string;
  secondaryRole: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  quickStartNote: string;
  email: string;
  companyEmail: string;
  phoneDisplay: string;
  phoneRaw: string;
  companyPhoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  companyUrl: string;
  companyLinkedinUrl: string;
  resumeUrl: string;
  resumePreviewUrl: string;
  resumeDownloadUrl: string;
}

export interface TrackRecordItem {
  value: string;
  label: string;
  detail: string;
}

export interface EngagementModel {
  tag: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
}

export interface DeliveryStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ProjectCategory =
  | "All"
  | "Observation Labs & AI"
  | "Full-Stack & SaaS"
  | "Client & Community";

export interface ProjectMockup {
  variant: "workspace" | "analytics" | "workflow";
  accent: "violet" | "indigo" | "emerald" | "amber" | "rose";
  eyebrow: string;
  metricLabel: string;
  metricValue: string;
  progress?: number;
  bars?: number[];
  rows: { name: string; status: string }[];
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "All">;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  summary: string;
  problem: string;
  impact: string;
  techStack: string[];
  image?: string;
  mockup?: ProjectMockup;
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  role: string;
  organization: string;
  period: string;
  location: string;
  employmentType: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: string[];
}

const RESUME_DRIVE_ID = "1tK7g9G5rX1S8SNnBOCtxjggF44HUbVHf";

export const PROFILE: Profile = {
  name: "Anuraj Kumar",
  shortName: "AK",
  role: "Co-Founder, Observation Labs LLP",
  secondaryRole: "Senior Software Developer @ Agnistoka Technology",
  headline:
    "Engineering websites, mobile apps, CRM/ERP, AI & custom software built for real scale.",
  subheadline:
    "Co-Founder at Observation Labs LLP. Whether you need a high-converting website, mobile app, custom CRM/ERP software, AI/ML automation, DevOps infrastructure, SEO growth, or game development—we handle every IT requirement end-to-end.",
  location: "Patna, Bihar · Remote Worldwide",
  availability: "Open for End-to-End IT Builds, Custom Software & Advisory",
  quickStartNote:
    "Can usually kick off new builds or urgent fixes within 24 hours.",
  email: "anurajkumar6294@gmail.com",
  companyEmail: "info@observationlabs.in",
  phoneDisplay: "+91 62948 06963",
  phoneRaw: "916294806963",
  companyPhoneDisplay: "+91 94704 44399",
  whatsappUrl:
    "https://wa.me/916294806963?text=Hi%20Anuraj%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20IT%20%2F%20software%20project.",
  linkedinUrl: "https://www.linkedin.com/in/anuraj-kumar-softwaredeveloper/",
  githubUrl: "https://github.com/anurajkumar23",
  companyUrl: "https://observationlabs.in/",
  companyLinkedinUrl: "https://www.linkedin.com/company/observations/",
  resumeUrl: `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/view?usp=sharing`,
  resumePreviewUrl: `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/preview`,
  resumeDownloadUrl: `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`,
};

export const TRACK_RECORD: TrackRecordItem[] = [
  {
    value: "80+",
    label: "Projects Delivered",
    detail:
      "Websites, apps, CRM/ERP & AI tools shipped via Observation Labs LLP",
  },
  {
    value: "15+",
    label: "Agency Partners",
    detail:
      "Trusted white-label engineering partner across India & global teams",
  },
  {
    value: "5+ yrs",
    label: "Production Engineering",
    detail:
      "Full-stack web, mobile apps, custom software, DevOps, SEO & AI/ML",
  },
  {
    value: "<24h",
    label: "Rapid Kickoff",
    detail: "Fast onboarding for custom IT builds, urgent fixes & audits",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    tag: "01",
    title: "Websites, Mobile Apps & SaaS Products",
    desc: "High-converting marketing sites, Next.js SaaS platforms, Android/iOS React Native apps, and PWAs.",
  },
  {
    tag: "02",
    title: "Custom CRM, ERP & Business Software",
    desc: "Tailored billing, inventory, HR, sales pipelines, quotation engines, and role-based operations software.",
  },
  {
    tag: "03",
    title: "AI / ML, DevOps & Technical SEO",
    desc: "Practical AI agents, FastAPI ML services, AWS/Docker/Nginx CI/CD deployments, and search optimization.",
  },
  {
    tag: "04",
    title: "Game Dev, Rescue Sprints & Agency Delivery",
    desc: "Interactive 2D/3D web & mobile games, urgent 24h bug fixes, or NDA white-label delivery via Observation Labs.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Website & SaaS Development",
    badge: "Web",
    description:
      "Fast, responsive business websites, SaaS platforms, e-commerce stores, and multi-tenant web applications.",
    deliverables: [
      "Next.js, React, TypeScript & Tailwind UI",
      "Clerk Auth, payments & custom CMS",
      "Mobile-first & high-conversion UX",
    ],
  },
  {
    id: "app-dev",
    title: "Mobile & Desktop App Development",
    badge: "Apps",
    description:
      "Cross-platform Android, iOS, and installable applications engineered for smooth offline and real-time use.",
    deliverables: [
      "React Native Android & iOS apps",
      "Play Store releases & Progressive Web Apps",
      "SMS verification & push notifications",
    ],
  },
  {
    id: "crm-erp",
    title: "CRM, ERP & Custom Software",
    badge: "Enterprise IT",
    description:
      "Bespoke business software tailored to your exact workflow—multi-outlet CRM, ERP modules, inventory, and billing.",
    deliverables: [
      "Showroom, employee & multi-outlet ops",
      "Automated invoice & WhatsApp delivery",
      "Role-based admin & client portals",
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML & Workflow Automation",
    badge: "AI & Data",
    description:
      "Intelligent AI assistants, FastAPI ML pipelines, RAG knowledge bases, and predictive intelligence systems.",
    deliverables: [
      "LLM APIs, multimodal AI & RAG search",
      "Python FastAPI & ML prediction models",
      "Automated scoring & guardrails",
    ],
  },
  {
    id: "devops",
    title: "DevOps, Cloud & Server Ops",
    badge: "Cloud",
    description:
      "Reliable production infrastructure, database scaling, automated backups, CI/CD, and cloud uptime management.",
    deliverables: [
      "AWS (EC2, S3, RDS, IAM), Nginx & PM2",
      "Docker, Ubuntu/Linux & CI/CD pipelines",
      "PostgreSQL, Supabase, MongoDB & MySQL",
    ],
  },
  {
    id: "seo",
    title: "Technical SEO & Speed Growth",
    badge: "Growth",
    description:
      "Search-engine-ready architecture, Core Web Vitals tuning, structured data, and organic ranking optimization.",
    deliverables: [
      "Technical SEO & schema markup",
      "20%+ faster load times & code-splitting",
      "Sitemap, indexing & analytics setup",
    ],
  },
  {
    id: "game-dev",
    title: "Game Development & Interactive Apps",
    badge: "Interactive",
    description:
      "Engaging 2D/3D web games, mobile mini-games, gamified learning apps, and real-time interactive experiences.",
    deliverables: [
      "HTML5 Canvas, WebGL & interactive UI",
      "Real-time scoreboards & multiplayer APIs",
      "Gamified web & mobile experiences",
    ],
  },
  {
    id: "custom-it",
    title: "Bug Fixing & End-to-End IT Solutions",
    badge: "24h Kickoff",
    description:
      "Any custom IT requirement, legacy rescue, third-party API integration, or dedicated white-label engineering team.",
    deliverables: [
      "Rapid production debugging & audits",
      "Custom APIs, webhooks & migrations",
      "Dedicated delivery via Observation Labs",
    ],
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: "01",
    title: "Discovery & Technical Scoping",
    duration: "Within 24 Hours",
    description:
      "Share your goal, bug, or custom software idea. We map out the architecture, stack, timeline, and a clear fixed or retainer estimate.",
  },
  {
    step: "02",
    title: "System Design & Interactive UI",
    duration: "Days 2–4",
    description:
      "Database schemas, API contracts, and clean responsive screens are structured early so there are zero mid-build surprises.",
  },
  {
    step: "03",
    title: "Weekly Sprints & Live Staging",
    duration: "Iterative Delivery",
    description:
      "You test real working features on a live staging link every week—not disconnected handoffs or last-minute reveals.",
  },
  {
    step: "04",
    title: "DevOps Launch, SEO & Handover",
    duration: "Production Ready",
    description:
      "AWS/Linux deployment, SSL, speed & technical SEO verification, plus 100% source code and repository ownership transferred cleanly.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "kickoff-speed",
    question: "How fast can you start on a project or urgent bug fix?",
    answer:
      "For urgent production bugs, performance issues, or quick website/API fixes, I can usually start within 24 hours. For full builds (SaaS, mobile apps, CRM/ERP), we kick off scoping the same day and begin sprints within 48 hours of approval.",
  },
  {
    id: "agency-nda",
    question: "Do you work under NDA as a white-label partner for agencies?",
    answer:
      "Yes. Through Observation Labs LLP, we already support 15+ agency partners under strict NDA and no-poach terms—handling engineering, AI, DevOps, and QA behind your brand with full source-code handover.",
  },
  {
    id: "it-scope",
    question:
      "Can you really handle custom CRM/ERP, apps, AI, DevOps, SEO, and games?",
    answer:
      "Yes—between my 5+ years of hands-on full-stack, mobile, cloud, and ML engineering and our specialist engineering team at Observation Labs LLP, we execute custom business software (CRM/ERP), Android/iOS apps, AI/RAG workflows, AWS DevOps, technical SEO, and interactive/game builds under one roof.",
  },
  {
    id: "pricing-models",
    question: "How do pricing and engagement models work?",
    answer:
      "We keep it flexible based on your goal: fixed-milestone pricing for clearly defined websites/MVPs/CRM builds, fast sprint pricing for bug fixes and audits, or monthly dedicated retainers for ongoing product engineering.",
  },
  {
    id: "ownership",
    question: "Will I own 100% of the source code and cloud accounts?",
    answer:
      "Always. Everything is deployed to your repositories and your AWS/Vercel/cloud infrastructure (or cleanly transferred at handover), along with environment docs and admin credentials.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "nvile",
    category: "Observation Labs & AI",
    title: "Nvile — Trends Intelligence Platform",
    subtitle: "AI Market & Launch Prediction Platform",
    organization: "Observation Labs LLP",
    period: "Production AI",
    summary:
      "AI-powered market intelligence platform analyzing trends, demand, competition, pricing, sentiment, location, and public-data signals to evaluate product launch viability.",
    problem:
      "Founders and analysts lacked a unified AI system to inspect multi-signal demand, competition, and pricing predictions before launching.",
    impact:
      "Built end-to-end with Next.js, NestJS, Clerk auth, and Python FastAPI multimodal AI workflows—delivering structured reports, predictive scoring, and admin controls.",
    techStack: [
      "Next.js",
      "NestJS",
      "Clerk Auth",
      "Python FastAPI",
      "AI / ML",
      "Multimodal",
    ],
    mockup: {
      variant: "analytics",
      accent: "indigo",
      eyebrow: "nvile.com · AI Trends Intelligence",
      metricLabel: "Signal & Demand Analysis",
      metricValue: "94.2% Confidence",
      bars: [42, 64, 58, 79, 88, 94],
      rows: [
        { name: "Multimodal Trend & Sentiment Scoring", status: "FastAPI" },
        { name: "Launch Viability & Admin Reports", status: "Live" },
      ],
    },
    liveUrl: "https://nvile.com/",
    featured: true,
  },
  {
    id: "nikunj-motors",
    category: "Observation Labs & AI",
    title: "Nikunj Motors — Showroom CMS & ERP",
    subtitle: "Multi-Outlet Showroom, Inventory & Billing System",
    organization: "Client Production Build",
    period: "Production CRM/ERP",
    summary:
      "Multi-outlet automotive business platform managing employees, showroom operations, vehicle inventory, offers, billing, and centralized admin control.",
    problem:
      "Multi-outlet dealership teams struggled with fragmented inventory tracking, manual billing, and delayed customer invoice sharing.",
    impact:
      "Engineered automated invoice generation with direct WhatsApp delivery to customers, automated backup workflows, and multi-outlet sync.",
    techStack: ["React.js", "Node.js", "Express.js", "Prisma ORM", "MySQL"],
    mockup: {
      variant: "workflow",
      accent: "amber",
      eyebrow: "app.nikunjmotors.com · Showroom ERP",
      metricLabel: "Multi-Outlet Operations",
      metricValue: "WhatsApp Billing",
      rows: [
        { name: "1. Multi-Outlet Vehicle Inventory", status: "Synced" },
        { name: "2. Invoice Generation & Offers", status: "Automated" },
        { name: "3. WhatsApp Invoice Delivery & Backups", status: "Active" },
      ],
    },
    liveUrl: "https://app.nikunjmotors.com/",
    featured: true,
  },
  {
    id: "observation-delivery-os",
    category: "Observation Labs & AI",
    title: "Observation Delivery OS",
    subtitle: "Proprietary Delivery Operating System",
    organization: "Observation Labs LLP",
    period: "Core Product",
    summary:
      "All-in-one delivery operating system powering Observation Labs—connecting sprint milestones, role-aware client portals, team workspaces, reporting, and talent operations.",
    problem:
      "Agencies and engineering studios often lose client trust in scattered spreadsheets, WhatsApp updates, and disconnected PM tools.",
    impact:
      "Unified internal delivery tracking with live client portal visibility while maintaining strict role-based boundaries between contributors and clients.",
    techStack: ["Next.js", "TypeScript", "Prisma", "MongoDB", "Tailwind CSS"],
    mockup: {
      variant: "workspace",
      accent: "violet",
      eyebrow: "Observation Platform · Live Workspace",
      metricLabel: "Sprint 03 Progress",
      metricValue: "68% · On Track",
      progress: 68,
      rows: [
        { name: "Milestone 03: API & Role Guardrails", status: "Approved" },
        { name: "Client Portal & Reporting View", status: "Deployed" },
        { name: "Talent Allocation Sync", status: "Active" },
      ],
    },
    liveUrl: "https://observationlabs.in/work/observation-delivery-os",
    featured: true,
  },
  {
    id: "vessta",
    category: "Full-Stack & SaaS",
    title: "Vessta.in — Event Platform & CMS",
    subtitle: "Full-Stack Architecture & Performance Overhaul",
    organization: "Vessta",
    period: "Jul 2024 – Apr 2025",
    summary:
      "Architected and developed Vessta.in with React.js, Next.js 14, and Tailwind CSS, backed by a custom admin CMS using Prisma ORM, PostgreSQL, and Supabase.",
    problem:
      "Needed a fast, modern event planning platform where operations teams could manage dynamic listings smoothly with high production uptime.",
    impact:
      "Improved page load speed by 20% via code splitting and lazy loading while running reliably on AWS and Ubuntu/Linux.",
    techStack: [
      "Next.js 14",
      "React.js",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL",
      "Supabase",
      "AWS",
    ],
    mockup: {
      variant: "analytics",
      accent: "emerald",
      eyebrow: "vessta.in · Speed & CMS Metrics",
      metricLabel: "Page Load Improvement",
      metricValue: "-20% Faster",
      bars: [48, 56, 70, 82, 91, 97],
      rows: [
        { name: "Prisma + PostgreSQL + Supabase CMS", status: "Live" },
        { name: "AWS & Ubuntu/Linux Production", status: "99.9% Up" },
      ],
    },
    liveUrl: "https://vessta.in/",
    featured: true,
  },
  {
    id: "mahavir-agency",
    category: "Full-Stack & SaaS",
    title: "Mahavir Agency — E-Commerce & CMS",
    subtitle: "Full-Stack Storefront & Inventory Admin",
    organization: "Freelance Client Build",
    period: "E-Commerce",
    summary:
      "End-to-end e-commerce platform and administrative content-management system built for product catalog workflows, orders, and business operations.",
    problem:
      "Needed a fast digital storefront and centralized admin CMS to manage SKUs, pricing, and customer orders efficiently.",
    impact:
      "Built on Next.js 14, React, Tailwind CSS, Prisma ORM, and MySQL for fast storefront rendering and structured relational catalog data.",
    techStack: ["Next.js 14", "React.js", "Tailwind CSS", "Prisma ORM", "MySQL"],
    mockup: {
      variant: "workspace",
      accent: "violet",
      eyebrow: "Mahavir Agency · Store & CMS",
      metricLabel: "Catalog & Admin Sync",
      metricValue: "Prisma + MySQL",
      progress: 88,
      rows: [
        { name: "Storefront & Category Filtering", status: "Next.js 14" },
        { name: "Product & Inventory CMS", status: "Prisma" },
        { name: "Order Management Workflows", status: "MySQL" },
      ],
    },
    githubUrl: "https://github.com/anurajkumar23/MAHAVIR-AGENCIES-STORE",
    featured: false,
  },
  {
    id: "local-shops-marketplace",
    category: "Full-Stack & SaaS",
    title: "Local Shops Marketplace",
    subtitle: "Hyperlocal Multi-Vendor Commerce",
    organization: "Observation Labs LLP",
    period: "Client Build",
    summary:
      "Multi-vendor hyperlocal marketplace connecting neighborhood stores, live inventory, and customer orders with modular NestJS backend services.",
    problem:
      "Local merchants needed an approachable digital storefront without building individual e-commerce infrastructure from scratch.",
    impact:
      "Built scalable merchant onboarding, catalog management, and order routing backed by strongly-typed Next.js and NestJS architecture.",
    techStack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    mockup: {
      variant: "workflow",
      accent: "rose",
      eyebrow: "Hyperlocal Commerce · Vendor Hub",
      metricLabel: "Storefronts",
      metricValue: "Multi-Tenant",
      rows: [
        { name: "1. Merchant Inventory API", status: "NestJS" },
        { name: "2. Neighborhood Store Discovery", status: "Next.js" },
        { name: "3. Real-Time Order Routing", status: "Active" },
      ],
    },
    liveUrl: "https://observationlabs.in/work",
    featured: false,
  },
  {
    id: "unchi-udaan",
    category: "Client & Community",
    title: "Unchi Udaan Classes",
    subtitle: "EdTech Portal with Live Tests & PWA",
    organization: "Freelance Client Build",
    period: "Sep 2023 – Nov 2023",
    summary:
      "Full-stack competitive exam preparation platform for UPSC, BPSC & SSC learners featuring current affairs, live mock tests, news, and free/paid monthly PDFs.",
    problem:
      "Students in tier-2/3 regions needed a fast, mobile-first, installable portal for daily current affairs and timed mock assessments.",
    impact:
      "Shipped as a Progressive Web App deployed on Ubuntu/Linux with Node.js, Express, and MongoDB serving active exam aspirants.",
    techStack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "PWA"],
    image: "/images/unchi-udaan.png",
    liveUrl: "https://unchiudaanclasses.com/",
    githubUrl: "https://github.com/anurajkumar23/unchiudanclasses",
    videoUrl:
      "https://www.linkedin.com/posts/anuraj-kumar-softwaredeveloper_freelancing-webdevelopment-seo-activity-7169620625358082048-2kmi",
    featured: false,
  },
  {
    id: "asha-foundation",
    category: "Client & Community",
    title: "Asha Foundation",
    subtitle: "NGO Campaign & Donation Platform",
    organization: "Social Impact Build",
    period: "Client Build",
    summary:
      "Accessible web platform for Asha Foundation to showcase child-education campaigns, manage volunteer signups, and accept community support.",
    problem:
      "The organization needed a clear digital home to communicate grassroots impact and simplify donor & volunteer onboarding.",
    impact:
      "Delivered a responsive Next.js & TypeScript application backed by MongoDB with dedicated campaign storytelling and join flows.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    image: "/images/asha-foundation.png",
    liveUrl: "https://asha-foundation.vercel.app/",
    featured: false,
  },
  {
    id: "the-codebird",
    category: "Client & Community",
    title: "The CodeBird — UIT Coding Club",
    subtitle: "Official Campus Engineering Community Portal",
    organization: "The Code Bird | UIT, Burdwan",
    period: "Jul 2023 – Aug 2023",
    summary:
      "Official portal for UIT Burdwan's coding community featuring dedicated domain tracks (Web Dev, Android, AI/ML), event listings, and an admin CMS panel.",
    problem:
      "Campus technical domains lacked a unified platform to onboard students, publish resources, and coordinate events.",
    impact:
      "Built the MERN platform and mentored 50+ students in modern web development during tenure as Web Development Lead.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Admin CMS"],
    image: "/images/codebird.png",
    liveUrl: "https://www.thecodebird.in/",
    featured: false,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "observation-labs",
    type: "work",
    role: "Co-Founder",
    organization: "Observation Labs LLP",
    period: "Present",
    location: "Remote · India & Global",
    employmentType: "Founder / Leadership",
    summary:
      "Co-leading full-spectrum IT delivery—websites, mobile apps, custom CRM/ERP software, AI & automation, DevOps, and Observation Delivery OS—helping startups and 15+ agency partners ship 80+ products.",
    highlights: [
      "Architecting full-stack Next.js, NestJS, TypeScript, custom CRM/ERP, and AI-powered client products including Nvile, marketplace systems, and quotation/booking platforms.",
      "Building Observation Delivery OS to unify sprint milestones, role-aware client portals, and talent operations.",
      "Leading technical scoping, rapid turnaround rescues, and white-label engineering partnerships under strict NDA.",
    ],
    tags: ["Next.js", "CRM / ERP", "Custom Software", "AI Apps", "DevOps", "Agency Delivery"],
  },
  {
    id: "agnistoka",
    type: "work",
    role: "Senior Software Developer",
    organization: "AGNISTOKA TECHNOLOGY",
    period: "2025 – Present",
    location: "Remote · India",
    employmentType: "Senior Engineering",
    summary:
      "Building and maintaining production-grade full-stack applications across SaaS, business software, and client requirements—driving architecture, APIs, databases, auth, AWS deployment, and mentorship.",
    highlights: [
      "Architecting scalable web & mobile experiences with React.js, Next.js, React Native, TypeScript, and TanStack.",
      "Developing secure Node.js, Express.js, NestJS, and Next.js REST APIs alongside payment gateway and third-party integrations.",
      "Optimizing MongoDB, PostgreSQL, MySQL, and Redis on AWS & Ubuntu/Linux while mentoring junior engineers.",
    ],
    tags: ["React.js", "Next.js", "React Native", "NestJS", "Redis", "PostgreSQL", "AWS"],
  },
  {
    id: "homeday",
    type: "work",
    role: "Technical Head & Full-Stack Developer",
    organization: "Homeday",
    period: "Apr 2025 – Sep 2025",
    location: "Patna, Bihar · Hybrid",
    employmentType: "Full-time",
    summary:
      "Managed end-to-end development of the website, dispatch portal, and React Native Android/iOS mobile app for a multi-service platform.",
    highlights: [
      "Optimized the React Native app for Android/iOS performance, booking, notifications, and offline-capable flows; managed Google Play Store releases.",
      "Debugged and enhanced React Native, PHP Laravel, SMS-based verification/notifications, and service-assignment workflows.",
      "Deployed and maintained infrastructure on AWS EC2, S3, and RDS/Aurora.",
    ],
    tags: ["Technical Leadership", "React Native", "Play Store", "AWS EC2/S3/RDS", "Laravel", "PHP"],
  },
  {
    id: "vessta",
    type: "work",
    role: "Full-Stack Developer",
    organization: "Vessta.in",
    period: "Jul 2024 – Apr 2025",
    location: "Patna, Bihar · Remote",
    employmentType: "Full-time",
    summary:
      "Architected and built Vessta.in with React.js, Next.js 14, Tailwind CSS, a custom Prisma + PostgreSQL + Supabase CMS admin panel, and AWS Ubuntu infrastructure.",
    highlights: [
      "Designed a custom admin panel integrating Prisma ORM with PostgreSQL and Supabase for structured content and database operations.",
      "Deployed on Ubuntu/Linux with AWS and improved page load performance by 20% via code splitting and lazy loading.",
    ],
    tags: ["Next.js 14", "Prisma ORM", "PostgreSQL", "Supabase", "Tailwind CSS", "AWS"],
  },
  {
    id: "freelance",
    type: "work",
    role: "Freelance Full-Stack Web Developer",
    organization: "Various Clients & Agencies",
    period: "2022 – Present",
    location: "Remote",
    employmentType: "Freelance",
    summary:
      "5+ years delivering 20+ end-to-end freelance builds across SaaS, CMS, education, automotive/showroom CRM, e-commerce, SEO optimization, and AWS/Linux deployments.",
    highlights: [
      "Shipped production systems including Nikunj Motors CMS & Showroom ERP, Unchi Udaan Classes, Mahavir Agency E-Commerce, and Asha Foundation.",
    ],
    tags: ["Full-Stack", "CRM / ERP", "E-Commerce", "SEO", "PWA", "AWS"],
  },
  {
    id: "codebird",
    type: "education",
    role: "Web Development Lead",
    organization: "The Code Bird | UIT, Burdwan",
    period: "Nov 2022 – Jan 2024",
    location: "West Bengal, India",
    employmentType: "Leadership",
    summary:
      "Led the official college coding club's web engineering wing, shipped the club platform, and mentored 50+ students on practical web and MERN development.",
    highlights: [
      "Built thecodebird.in with multi-domain tracks and an admin content management panel.",
    ],
    tags: ["Team Leadership", "Mentoring", "MERN Stack"],
  },
  {
    id: "internships",
    type: "education",
    role: "ML & Full-Stack Internships · Campus Ambassador",
    organization: "TechnoHacks EduTech · NullClass · Kshitij, IIT Kharagpur",
    period: "Nov 2022 – Oct 2023",
    location: "India",
    employmentType: "Internships & Campus",
    summary:
      "Completed Machine Learning internship (Diabetes, IRIS & Wine Quality models achieving 85%+ accuracy), Full-Stack MERN internship at NullClass, and served as Kshitij IIT Kharagpur Campus Ambassador.",
    highlights: [
      "Built Python ML models in Google Colab and deployed a MERN Stack Overflow clone with chatbot/community features.",
    ],
    tags: ["Python", "Machine Learning", "MERN", "Firebase", "Campus Leadership"],
  },
  {
    id: "uit-burdwan",
    type: "education",
    role: "B.Eng in Computer Science and Engineering",
    organization: "University Institute of Technology, The University of Burdwan",
    period: "Jul 2020 – Jul 2024",
    location: "Burdwan, India",
    employmentType: "Education · CGPA 7.8/10",
    summary:
      "Coursework in Data Structures & Algorithms, Operating Systems, Computer Architecture, Databases, Software Engineering, and Machine Learning; solved 300+ DSA problems.",
    highlights: [
      "Solved 300+ DSA problems across GeeksforGeeks, LeetCode, and Coding Ninjas while shipping 50+ JS/React projects.",
    ],
    tags: ["Computer Science", "DSA", "OS", "DBMS", "Machine Learning"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Website & App Development",
    subtitle: "Web platforms, SaaS, mobile apps & cross-platform builds",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Native",
      "Android & iOS (Play Store)",
      "Redux & TanStack",
      "Tailwind CSS & Sass",
      "Progressive Web Apps",
    ],
  },
  {
    title: "CRM, ERP & Custom Software",
    subtitle: "Tailored business software, backend APIs & payment flows",
    skills: [
      "Custom CRM & Showroom ERP",
      "WhatsApp Invoice Automation",
      "Node.js & NestJS",
      "Express.js",
      "Python FastAPI",
      "PHP (Laravel)",
      "Prisma ORM",
      "Clerk Auth & JWT",
      "REST APIs & Payments",
    ],
  },
  {
    title: "AI / ML & Automation",
    subtitle: "Intelligent agents, prediction models & multimodal workflows",
    skills: [
      "AI App Integrations",
      "Multimodal AI Workflows",
      "RAG & Knowledge Systems",
      "LLM & Signal Engines",
      "Python",
      "Machine Learning",
      "Predictive Models",
      "Workflow Automation",
    ],
  },
  {
    title: "DevOps, Databases & Cloud",
    subtitle: "Infrastructure, caching, CI/CD & server reliability",
    skills: [
      "AWS (EC2, S3, RDS, IAM)",
      "Docker, Nginx & PM2",
      "Ubuntu / Linux Servers",
      "PostgreSQL & Supabase",
      "MongoDB",
      "MySQL",
      "Redis Caching",
      "Firebase",
    ],
  },
  {
    title: "Technical SEO & Performance",
    subtitle: "Search ranking visibility, speed & conversion health",
    skills: [
      "Technical SEO",
      "JSON-LD & Schema Markup",
      "Core Web Vitals",
      "Code Splitting & Lazy Loading",
      "Speed Optimization",
      "SMS & Notification Flows",
    ],
  },
  {
    title: "Game Dev & Core Engineering",
    subtitle: "Interactive games, logic engines & computer science foundations",
    skills: [
      "2D / 3D Game Development",
      "HTML5 Canvas & Interactive UI",
      "Real-Time Multiplayer APIs",
      "System Design",
      "Leading Engineering Teams",
      "C / C++ & 300+ DSA",
    ],
  },
];

import { ResumeData, OnboardingSlide } from "./types";

export const LANGUAGES = [
  { code: "en", name: "English", native: "English" },
  { code: "fr", name: "Français", native: "French" },
  { code: "sw", name: "Kiswahili", native: "Swahili" },
  { code: "rw", name: "Ikinyarwanda", native: "Kinyarwanda" }
];

export const RESUME_TEMPLATES = [
  {
    id: "modern",
    name: "Modern Professional",
    description: "Elegant layout with a stylish colored side header, double-column detail layout.",
    category: "Modern"
  },
  {
    id: "corporate",
    name: "Corporate Executive",
    description: "Traditional top tier standard, highly structured for recruiters and finance roles.",
    category: "Corporate"
  },
  {
    id: "creative",
    name: "Creative Studio",
    description: "Vibrant left column for summary and skills, bold typographic headers.",
    category: "Creative"
  },
  {
    id: "minimalist",
    name: "Sleek Minimal",
    description: "Maximum whitespace, thin dividers, clean and focused exclusively on typography.",
    category: "Minimalist"
  },
  {
    id: "ats",
    name: "ATS Optimized",
    description: "Standard single column alignment verified to score top rank in standard scanners.",
    category: "ATS Friendly"
  }
];

export const FONTS = [
  { id: "inter", name: "Inter (Sans-serif)", className: "font-sans" },
  { id: "serif", name: "Playfair Display (Serif)", className: "font-serif" },
  { id: "mono", name: "JetBrains Mono (Technical)", className: "font-mono" }
];

export const COLORS = [
  { id: "slate", class: "bg-slate-800 text-slate-100", hex: "#0f172a", border: "border-slate-800" },
  { id: "indigo", class: "bg-indigo-700 text-indigo-50", hex: "#4338ca", border: "border-indigo-700" },
  { id: "emerald", class: "bg-emerald-700 text-emerald-50", hex: "#047857", border: "border-emerald-700" },
  { id: "crimson", class: "bg-rose-700 text-rose-50", hex: "#be123c", border: "border-rose-700" },
  { id: "violet", class: "bg-violet-700 text-violet-50", hex: "#6d28d9", border: "border-violet-700" }
];

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 1,
    title: "Craft with AI Under Minutes",
    description: "Leverage Gemini advanced models to generate recruiter-approved summaries, custom job experience bullet points, and matching capabilities dynamically.",
    illustration: "sparkles"
  },
  {
    id: 2,
    title: "ATS Optimization & Scanner",
    description: "Paste job descriptions directly to calculate your matching scoring metric. Identify missing keywords, system tech stacks, and formatting guidelines.",
    illustration: "cpu"
  },
  {
    id: 3,
    title: "Premium Print-Ready Layouts",
    description: "Swap executive, modern, and minimalist templates in a single click. Customize branding colors, styles, fonts, and export high-fidelity PDF instantly.",
    illustration: "printer"
  }
];

export const MOCK_PERSONAS: Record<string, ResumeData> = {
  student: {
    id: "student-demo",
    title: "Tech Intern Resume",
    fullName: "Alex Rivera",
    email: "alex.rivera@edu.org",
    phone: "+1 (555) 432-1002",
    location: "Austin, TX",
    website: "github.com/alexrivera",
    jobTitle: "Junior Software Engineer Intern",
    summary: "Enthusiastic Computer Science honors student with solid academic foundations in software design patterns, backend algorithms, and dynamic web interfaces. Seeking an immersive internship to leverage quick learning capabilities, problem-solving passion, and agile execution.",
    skills: ["HTML5 & CSS3", "ReactJS", "TypeScript", "Python", "Data Structures", "Tailwind CSS", "Git / GitHub"],
    education: [
      {
        id: "edu-1",
        school: "Texas State University",
        degree: "B.S. in Computer Science (GPA: 3.8/4.0)",
        startDate: "2023",
        endDate: "Expected 2027",
        description: "Relevant coursework: Systems Programming, Software Engineering, Database Systems."
      }
    ],
    experience: [
      {
        id: "exp-1",
        company: "University Software Hub",
        position: "Peer Tech Tutor & Open Source Developer",
        startDate: "2024-09",
        endDate: "Present",
        description: "Assisted over 50+ students in debugging database issues, data pipelines, and frontend states.",
        bulletPoints: [
          "Contributed crucial bug fixes to campus scheduling application, reducing response errors by 15%.",
          "Mentored introductory programming groups on object-oriented programming paradigms and test frameworks."
        ]
      }
    ],
    achievements: [
      "Secured 2nd place in Annual University Codeathon out of 120 competitors.",
      "Maintained Dean's Honor Roll placement for 4 consecutive terms."
    ],
    templateId: "minimalist",
    themeColor: "#4338ca",
    fontFamily: "font-sans",
    language: "en"
  },
  professional: {
    id: "pro-demo",
    title: "Senior Product Architect Suite",
    fullName: "Catherine Mbaye",
    email: "c.mbaye@cvcraft.net",
    phone: "+254 712 345678",
    location: "Nairobi, Kenya",
    website: "linkedin.com/in/catherinembaye",
    jobTitle: "Senior Full-Stack Architect",
    summary: "Dedicated, enterprise-caliber architect with over 8+ years of experience leading multi-functional development structures, stabilizing API pipelines, and engineering high-availability React Native applications. Expert in driving product delivery, executing microservice designs, and cultivating high-performance engineering culture.",
    skills: ["React Native & Expo", "Node.js (Express)", "GraphQL", "Kubernetes", "PostgreSQL", "System Scalability", "CI/CD & Docker", "Agile Roadmap Delivery"],
    education: [
      {
        id: "edu-2",
        school: "Strathmore University",
        degree: "M.S. in Information Technology Systems",
        startDate: "2015",
        endDate: "2017",
        description: "Researched high-volume transaction routing algorithms and database load optimizations."
      }
    ],
    experience: [
      {
        id: "exp-2",
        company: "Vortex Financial Tech",
        position: "Principal System Architect",
        startDate: "2021-02",
        endDate: "Present",
        description: "Orchestrated payment integrations and critical client-side state handling.",
        bulletPoints: [
          "Directed migration from legacy server monolith to robust microservice architecture, speeding execution times ho 42%.",
          "Managed a core division of 12 engineers delivering a secure React Native fintech application to 2M+ active consumers.",
          "Implemented comprehensive automated testing frameworks, raising overall code coverage to 92%."
        ]
      },
      {
        id: "exp-3",
        company: "Apex Digital Solutions",
        position: "Senior Full Stack Dev",
        startDate: "2018-06",
        endDate: "2021-01",
        description: "Maintained cloud resources and engineered fluid, performant client interfaces.",
        bulletPoints: [
          "Deconstructed complex SQL query bottlenecks, shaving transaction lock delays to zero on high frequency intervals.",
          "Secured major platform refactor, lowering overall hosting overheads by $40k annually."
        ]
      }
    ],
    achievements: [
      "Authored localized open source caching libraries registering over 15,000 package downloads.",
      "Delivered key systems that achieved absolute 99.99% system uptime through high-traffic Black Friday transactions."
    ],
    templateId: "modern",
    themeColor: "#0f172a",
    fontFamily: "font-sans",
    language: "en"
  }
};

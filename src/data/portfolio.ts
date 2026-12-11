export interface ProjectPreviewScreen {
  title: string;
  badge: string;
  metrics: { label: string; value: string }[];
  rows: string[];
}

export interface PortfolioProject {
  name: string;
  slug: string;
  type: string;
  deployed: boolean;
  deploymentLabel: string;
  description: string;
  technologies: string[];
  github: string | null;
  liveDemo: string | null;
  proof: string[];
  caseStudy: {
    problem: string;
    solution: string;
    impact: string;
  };
  screens: ProjectPreviewScreen[];
  screenshots: string[];
}

export const portfolio = {
  name: "Richemmae V. Bigno",
  initials: "RB",
  role: "Full-Stack Software Developer · 4th-Year BS Information Technology Student",
  introduction:
    "I build scalable full-stack web applications, REST APIs, and workflow automations—backed by a solid foundation in systems administration, networking, and information security.",
  email: "richemmae@gmail.com",
  phone: "+63 949 741 2507",
  location: "Cebu City, Philippines",
  resumeHref: "/resume.pdf",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/rmcky0" },
    { label: "LinkedIn", href: "https://linkedin.com/in/richemmae-bigno" }
  ],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ],
  education: {
    degree: "B.S. in Information Technology",
    school: "Cebu Institute of Technology – University",
    dates: "August 2023 – Present",
    secondary: {
      track: "Senior High School – STEM Strand",
      school: "Cebu Institute of Technology – University",
      dates: "2021 – 2023"
    }
  },
  honors: [
    "PhilNITS Fundamental IT Engineer (FE) Passer (Apr 2026)",
    "EY GDS ServiceNow Hackathon 2.0 Champion — Team HackAnton",
    "DOST-SEI Merit Scholar",
    "AWS Academy — Cloud Foundations, Architecting & Generative AI",
    "IBM SkillsBuild — AI & Cybersecurity Fundamentals",
    "CodeChum Certifications — Java OOP (2025) & C Programming (2024)"
  ],
  experience: [
    {
      role: "Software Developer Intern",
      company: "CubeTech Innovations",
      dates: "June 2026 – July 2026",
      description: [
        "Developed frontend features, brand theme customization, and product catalog modules for the SnapServe platform.",
        "Authored end-to-end QA testing documentation and verified UI/UX responsiveness across devices."
      ]
    }
  ],
  projects: [
    {
      name: "DASIGConnect",
      slug: "dasigconnect",
      type: "Capstone project",
      deployed: true,
      deploymentLabel: "Live · Deployed",
      description:
        "A role-based content submission and automated Facebook publishing platform with image watermarking, real-time Supabase auth, and AI-assisted captions.",
      technologies: ["Spring Boot", "React", "Supabase", "PostgreSQL", "Cloudflare R2"],
      github: "https://github.com/dasigconnect-dev/DASIGConnect",
      liveDemo: "https://www.dasigconnect.com",
      proof: ["Live at dasigconnect.com", "Role-based access control", "AI-assisted captions"],
      caseStudy: {
        problem:
          "Content submissions, media preparation, and social publishing often become disconnected steps for campus and community organizations.",
        solution:
          "Built a full-stack platform with a Spring Boot REST API, React frontend, Supabase real-time data and authentication, image watermarking, and automated Facebook publishing.",
        impact:
          "Deployed live in production, connecting content intake, role-based review, and social media publication in one unified workflow."
      },
      screens: [
        {
          title: "Role-Based Submission Queue",
          badge: "dasigconnect.com",
          metrics: [
            { label: "Auth & Data", value: "Supabase RBAC" },
            { label: "Storage", value: "Cloudflare R2" }
          ],
          rows: ["Contributor media upload", "Moderator approval gate", "Real-time status tracking"]
        },
        {
          title: "Watermark & AI Caption Studio",
          badge: "Media Pipeline",
          metrics: [
            { label: "Branding", value: "Auto-watermark" },
            { label: "Drafting", value: "AI Captions" }
          ],
          rows: ["Batch image watermark overlay", "Tone-matched caption generation", "Side-by-side post preview"]
        },
        {
          title: "Automated Facebook Publisher",
          badge: "Live Production",
          metrics: [
            { label: "API", value: "Spring Boot" },
            { label: "Channel", value: "Facebook Page" }
          ],
          rows: ["One-click approved publishing", "Post delivery verification", "PostgreSQL audit archiving"]
        }
      ],
      screenshots: []
    },
    {
      name: "ScholarHub",
      slug: "scholarhub",
      type: "1st place · EY GDS ServiceNow Hackathon",
      deployed: false,
      deploymentLabel: "ServiceNow build · Not publicly hosted",
      description:
        "An end-to-end scholarship lifecycle management system built natively on ServiceNow handling application, evaluation, and awarding workflows.",
      technologies: ["ServiceNow", "UI Builder", "Flow Designer", "Custom Scripting"],
      github: null,
      liveDemo: null,
      proof: ["1st Place Champion", "Team HackAnton"],
      caseStudy: {
        problem:
          "Scholarship programs coordinate application intake, eligibility evaluation, committee reviews, and awarding across fragmented spreadsheets.",
        solution:
          "Built both frontend and backend workflows natively inside ServiceNow using UI Builder, Flow Designer automations, and custom scripting.",
        impact:
          "Delivered a complete scholarship lifecycle platform under hackathon conditions and won 1st Place Champion at the EY GDS ServiceNow Hackathon 2.0."
      },
      screens: [
        {
          title: "Applicant Workspace",
          badge: "UI Builder",
          metrics: [
            { label: "Platform", value: "ServiceNow" },
            { label: "Intake", value: "Guided Forms" }
          ],
          rows: ["Requirement checklist & uploads", "Real-time application tracker", "Automated intake notifications"]
        },
        {
          title: "Evaluation & Review Flow",
          badge: "Flow Designer",
          metrics: [
            { label: "Routing", value: "Auto-triage" },
            { label: "Scoring", value: "Rubric-based" }
          ],
          rows: ["Automated eligibility screening", "Evaluator assignment queues", "Multi-stage approval triggers"]
        },
        {
          title: "Awarding & Lifecycle Board",
          badge: "Champion Build",
          metrics: [
            { label: "Result", value: "1st Place" },
            { label: "Records", value: "Unified Table" }
          ],
          rows: ["Finalist decision dashboard", "Award confirmation dispatch", "Renewal & compliance tracking"]
        }
      ],
      screenshots: []
    },
    {
      name: "RevnU",
      slug: "revnu",
      type: "Full-stack web & mobile app",
      deployed: false,
      deploymentLabel: "Web + Android · Source on GitHub",
      description:
        "A cross-platform restaurant sales, expense, and payroll tracker pairing a React & Spring Boot web dashboard with a native Kotlin Android companion app.",
      technologies: ["Spring Boot", "React", "TypeScript", "Supabase", "PostgreSQL", "Kotlin"],
      github: "https://github.com/rmcky0/IT342_RevnU_G4_Bigno",
      liveDemo: null,
      proof: ["Web + Android clients", "Cross-platform sync"],
      caseStudy: {
        problem:
          "Restaurant sales, daily expenses, and staff payroll need to stay synchronized across back-office desktop and on-floor mobile workflows.",
        solution:
          "Built a Spring Boot REST API, React TypeScript web application, and Supabase-backed PostgreSQL storage alongside a native Kotlin Android companion app.",
        impact:
          "Extends platform accessibility across desktop and Android devices so teams can log transactions and review financial records anywhere."
      },
      screens: [
        {
          title: "Sales & Expense Dashboard",
          badge: "React + TS Web",
          metrics: [
            { label: "Backend", value: "Spring Boot" },
            { label: "Database", value: "Supabase PG" }
          ],
          rows: ["Daily revenue vs. expense cashflow", "Category breakdown ledger", "Shift transaction summaries"]
        },
        {
          title: "Staff Payroll Manager",
          badge: "Operations",
          metrics: [
            { label: "Cycles", value: "Automated" },
            { label: "Access", value: "Role-based" }
          ],
          rows: ["Attendance & rate calculation", "Deductions and payout logs", "Period financial summaries"]
        },
        {
          title: "Native Android Companion",
          badge: "Kotlin App",
          metrics: [
            { label: "Client", value: "Android Native" },
            { label: "Sync", value: "REST API" }
          ],
          rows: ["On-the-go expense logging", "Real-time balance updates", "Shared auth with web dashboard"]
        }
      ],
      screenshots: []
    },
    {
      name: "JobConnect",
      slug: "jobconnect",
      type: "Career & recruitment platform",
      deployed: false,
      deploymentLabel: "Full-stack build · Source on GitHub",
      description:
        "A student career and job-finder hub connecting graduates with verified employers through role-based dashboards, skill matching, and resume uploads.",
      technologies: ["Django", "Python", "PostgreSQL", "Supabase", "JavaScript", "HTML & CSS"],
      github: "https://github.com/rmcky0/CSIT327-G1-JobConnect",
      liveDemo: null,
      proof: ["Student, Employer & Admin roles", "Supabase S3 storage"],
      caseStudy: {
        problem:
          "Students and recent graduates need a trusted, centralized hub to discover verified job openings, upload resumes, and track applications.",
        solution:
          "Developed a Django and Supabase platform with dedicated portals for applicants, employers, and administrators plus S3-compatible resume and media storage.",
        impact:
          "Streamlines campus-to-career recruitment by uniting employer verification, skill-based job search, and application management in one web app."
      },
      screens: [
        {
          title: "Applicant Career Hub",
          badge: "Student Portal",
          metrics: [
            { label: "Framework", value: "Django 4.2" },
            { label: "Files", value: "Supabase S3" }
          ],
          rows: ["Skill-based job search & filters", "PDF resume & profile management", "Application status tracking"]
        },
        {
          title: "Employer Recruitment Suite",
          badge: "Employer Portal",
          metrics: [
            { label: "Database", value: "PostgreSQL" },
            { label: "Pipeline", value: "Candidate Review" }
          ],
          rows: ["Job posting & role requirements", "Applicant shortlist & resume view", "Direct candidate updates"]
        },
        {
          title: "Admin Verification Console",
          badge: "Governance",
          metrics: [
            { label: "Security", value: "Role-Based" },
            { label: "Moderation", value: "Verified Listings" }
          ],
          rows: ["Employer account verification", "Job listing moderation queue", "Platform activity overview"]
        }
      ],
      screenshots: []
    },
    {
      name: "estuudy",
      slug: "estuudy",
      type: "Learning platform",
      deployed: false,
      deploymentLabel: "In development · Source on GitHub",
      description:
        "A mobile-first study platform for Nihongo flashcards, timed practice exams, course file organization, and academic grade tracking.",
      technologies: ["NestJS", "Prisma", "React", "Neon PostgreSQL", "Cloudflare R2"],
      github: "https://github.com/rmcky0/estuudy",
      liveDemo: null,
      proof: ["Nihongo study tools", "Mobile-first architecture"],
      caseStudy: {
        problem:
          "Language flashcards, mock exams, lecture files, and grade calculators are often scattered across separate apps.",
        solution:
          "Built a mobile-first study workspace combining Nihongo flashcard decks, practice exams, R2 file storage, and grade computation.",
        impact:
          "Gives students one organized hub for daily review and term progress, powered by NestJS, Prisma, Neon PostgreSQL, and Cloudflare R2."
      },
      screens: [
        {
          title: "Nihongo Flashcard Decks",
          badge: "Mobile-First UI",
          metrics: [
            { label: "Mode", value: "Active Recall" },
            { label: "API", value: "NestJS + Prisma" }
          ],
          rows: ["Kana & vocabulary study decks", "Mastery progress indicators", "Quick mobile review sessions"]
        },
        {
          title: "Practice Exam Workspace",
          badge: "Assessment",
          metrics: [
            { label: "Database", value: "Neon Postgres" },
            { label: "Feedback", value: "Instant Score" }
          ],
          rows: ["Timed quiz & mock exam runs", "Question breakdown & review", "Attempt history analytics"]
        },
        {
          title: "Course Files & Grade Tracker",
          badge: "Study Hub",
          metrics: [
            { label: "Storage", value: "Cloudflare R2" },
            { label: "Standing", value: "Term GPA" }
          ],
          rows: ["Subject folder organization", "Weighted grade computation", "Target score projections"]
        }
      ],
      screenshots: []
    },
    {
      name: "SAKTO",
      slug: "sakto",
      type: "Higher education",
      deployed: false,
      deploymentLabel: "ServiceNow build · Not publicly hosted",
      description:
        "An AI-assisted higher-education internship placement portal built natively on ServiceNow for matching students with partner companies.",
      technologies: ["ServiceNow", "Service Portal", "UI Builder", "Flow Designer"],
      github: null,
      liveDemo: null,
      proof: ["AI-assisted matching", "Native ServiceNow build"],
      caseStudy: {
        problem:
          "Students and university coordinators need a structured path from internship openings to skill-aligned placements and approvals.",
        solution:
          "Built an AI-assisted placement portal natively on ServiceNow using Service Portal, UI Builder, and Flow Designer.",
        impact:
          "Brings internship discovery, competency matching, and coordinator endorsement workflows together inside ServiceNow."
      },
      screens: [
        {
          title: "Student Internship Portal",
          badge: "Service Portal",
          metrics: [
            { label: "Matching", value: "AI-Assisted" },
            { label: "Focus", value: "Higher Ed" }
          ],
          rows: ["Skill & course profile setup", "Partner company directory", "Placement status timeline"]
        },
        {
          title: "AI Placement Recommendation",
          badge: "Smart Triage",
          metrics: [
            { label: "Fit Score", value: "Role Alignment" },
            { label: "Engine", value: "ServiceNow" }
          ],
          rows: ["Competency-to-role matching", "Preferred track filtering", "Student shortlist generation"]
        },
        {
          title: "Coordinator Endorsement Flow",
          badge: "Flow Designer",
          metrics: [
            { label: "Approvals", value: "Automated" },
            { label: "Docs", value: "MOA & Logs" }
          ],
          rows: ["Faculty coordinator review", "Document verification checks", "Placement roster reporting"]
        }
      ],
      screenshots: []
    }
  ] satisfies PortfolioProject[],
  skills: [
    {
      category: "Backend & AI/data",
      items: ["Python", "Java", "Spring Boot", "NestJS", "Django", "REST APIs", "SQL"]
    },
    {
      category: "Frontend & mobile",
      items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Kotlin", "HTML & CSS"]
    },
    {
      category: "Cloud & databases",
      items: ["PostgreSQL", "Supabase", "Neon", "MySQL", "AWS", "Cloudflare R2"]
    },
    {
      category: "Platforms & tools",
      items: ["ServiceNow", "UI Builder", "Flow Designer", "Prisma", "Git & GitHub", "Figma"]
    }
  ]
};

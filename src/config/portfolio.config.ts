import { DeveloperProfile, NavItem } from '@/types/portfolio.types';

export const portfolioConfig: DeveloperProfile = {
  name: "Umamaheshwari PV Bhat",
  preferredName: "Uma",
  degree: "B.E. in Computer Science & Engineering",
  college: "BMS College of Engineering",
  department: "Computer Science and Engineering",
  graduationYear: 2028,
  location: {
    city: "Bengaluru",
    country: "India",
    timezone: "Asia/Kolkata",
    label: "Bengaluru, India (IST)"
  },
  interests: [
    "Software Development",
    "Application Development",
    "AI-Integrated Applications",
    "Full-Stack Development",
    "UI/UX & Creative Engineering",
    "Intelligent Software Systems",
    "Algorithmic Problem Solving"
  ],
  status: {
    availableForHire: true,
    availabilityBadge: "Open to Internships & Research Collaborations",
    currentFocus: "Architecting Intelligent Systems & High-Fidelity UI",
    currentProject: "Resumetric & Studio System Architecture",
    responseTime: "< 24 Hours"
  },
  hero: {
    preHeadline: "THE DIGITAL ENGINEERING STUDIO · 2026-2028",
    headlineStart: "Architecting",
    headlineHighlight: "Intelligent Systems",
    headlineEnd: "& Interactive Realities.",
    subheadline: "Computer Science & Engineering student at the convergence of software engineering, artificial intelligence, and tactile user experience design. Building software that bridges algorithmic depth with refined digital craft.",
    animatedRoles: [
      "Software Developer",
      "Full-Stack Developer",
      "AI Application Developer",
      "Creative Technologist",
      "UI/UX Explorer"
    ],
    ctaPrimary: {
      label: "Explore My Projects",
      href: "#projects"
    },
    ctaSecondary: {
      label: "Let's Connect",
      href: "#contact"
    },
    ctaResume: {
      label: "View Résumé",
      url: "", // Configurable: empty string triggers the elegant fallback modal in Part 1
      isAvailable: false,
      fallbackMessage: "Umamaheshwari's updated engineering résumé is available upon direct request or via Part 10 interactive preview."
    }
  },
  about: {
    sectionTag: "ABOUT",
    headline: "Engineering with curiosity,",
    headlineHighlight: "clarity & intent.",
    profileImage: "/profile.jpg",
    introParagraphs: [
      "I'm Umamaheshwari PV Bhat, a Computer Science and Engineering student at BMS College of Engineering in Bengaluru, graduating in 2028.",
      "I enjoy building thoughtful digital products that sit at the intersection of solid software engineering, AI-integrated workflows, and expressive interactive interfaces. Rather than treating code and design as separate phases, I learn best by shipping real systems end-to-end—testing ideas, refining architectures, and obsessing over the details users actually feel."
    ],
    interactiveInfo: [
      {
        id: "college",
        label: "Institution",
        value: "BMS College of Engineering",
        detail: "Pursuing undergraduate studies in Computer Science & Engineering in Bengaluru.",
        icon: "building"
      },
      {
        id: "degree",
        label: "Program",
        value: "B.E. — Computer Science",
        detail: "Focused on core algorithms, software systems, data structures, and applied AI.",
        icon: "graduation"
      },
      {
        id: "graduation",
        label: "Expected Graduation",
        value: "Class of 2028",
        detail: "Actively seeking internships, open-source collaborations, and engineering challenges.",
        icon: "calendar"
      },
      {
        id: "location",
        label: "Base",
        value: "Bengaluru, India",
        detail: "Operating in IST (UTC+5:30), immersed in India's primary technology ecosystem.",
        icon: "map-pin"
      },
      {
        id: "direction",
        label: "Current Direction",
        value: "AI + Full-Stack Systems",
        detail: "Exploring how language models, clean APIs, and responsive UIs combine into cohesive products.",
        icon: "compass"
      },
      {
        id: "interests",
        label: "Focus Areas",
        value: "Product & Creative Eng",
        detail: "Software architecture, interactive web experiences, developer tools, and UI/UX craft.",
        icon: "sparkles"
      }
    ],
    currentlyExploring: [
      {
        id: "ai-apps",
        topic: "AI-Powered Applications",
        status: "experimenting",
        description: "Integrating LLM pipelines, structured outputs, and semantic analysis into practical user-facing software.",
        icon: "brain",
        technologies: ["Python", "FastAPI", "NLP", "Prompt Systems"],
        relatedProject: "Resumetric"
      },
      {
        id: "fullstack",
        topic: "Full-Stack Development",
        status: "learning",
        description: "Designing end-to-end TypeScript applications with clean API contracts, relational schemas, and resilient state.",
        icon: "layers",
        technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        relatedProject: "MealMatrix"
      },
      {
        id: "ui-ux",
        topic: "UI/UX & Interaction Design",
        status: "experimenting",
        description: "Crafting fluid motion, accessible layouts, and tactile component systems that make software feel alive.",
        icon: "sparkles",
        technologies: ["Tailwind CSS", "Framer Motion", "Figma"]
      },
      {
        id: "software-eng",
        topic: "Software Engineering",
        status: "learning",
        description: "Practicing modular architecture, clean separation of concerns, and maintainable codebases.",
        icon: "code",
        technologies: ["TypeScript", "Git", "System Design"]
      },
      {
        id: "dsa",
        topic: "Data Structures & Algorithms",
        status: "learning",
        description: "Strengthening algorithmic thinking, complexity analysis, and problem-solving fundamentals.",
        icon: "cpu",
        technologies: ["C++", "Python", "Problem Solving"]
      },
      {
        id: "mobile-dev",
        topic: "Mobile Application Development",
        status: "interested",
        description: "Exploring cross-platform mobile architectures and spatial, gesture-driven user experiences.",
        icon: "smartphone",
        technologies: ["React Native", "Firebase"],
        relatedProject: "VIHAARA"
      }
    ],
    philosophy: [
      {
        id: "p1",
        index: "01",
        statement: "Build to understand.",
        subtext: "Reading documentation starts the mental model; writing and breaking real code completes it."
      },
      {
        id: "p2",
        index: "02",
        statement: "Learn by shipping.",
        subtext: "Finished, imperfect prototypes teach infinitely more than endless theoretical planning."
      },
      {
        id: "p3",
        index: "03",
        statement: "Design with intention.",
        subtext: "Every spacing token, transition curve, and contrast ratio should serve clarity."
      },
      {
        id: "p4",
        index: "04",
        statement: "Solve the actual problem.",
        subtext: "Technology is a means—start from user friction, not from the trendiest framework."
      },
      {
        id: "p5",
        index: "05",
        statement: "Keep experimenting.",
        subtext: "Curiosity across boundaries—from algorithms to shaders—is where original work happens."
      }
    ],
    snapshot: {
      role: "Computer Science Engineering Student",
      college: "BMS College of Engineering",
      location: "Bengaluru, India",
      education: "B.E. Computer Science & Engineering",
      graduation: "2028",
      interests: [
        "Software Development",
        "AI Applications",
        "Web Development",
        "Product Design"
      ]
    },
    interestedInBuilding: [
      {
        id: "intelligent-apps",
        title: "Intelligent Applications",
        shortTag: "AI · WORKFLOWS",
        whyItInterestsMe: "Combining deterministic software engineering with probabilistic AI opens up workflows that adapt to humans instead of forcing rigid inputs.",
        problemsToSolve: "Information overload, manual document parsing, and personalized decision support.",
        technologies: ["Python", "FastAPI", "NLP", "React"],
        relatedProject: "Resumetric"
      },
      {
        id: "web-experiences",
        title: "Web Experiences",
        shortTag: "INTERACTIVE · WEB",
        whyItInterestsMe: "The browser is the most accessible canvas in computing—capable of both editorial typography and real-time 3D graphics.",
        problemsToSolve: "Static, lifeless web interfaces that fail to communicate craft or engage curiosity.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"]
      },
      {
        id: "developer-tools",
        title: "Developer Tools",
        shortTag: "DX · SYSTEMS",
        whyItInterestsMe: "Tools that make engineers faster and clearer amplify every other piece of software built with them.",
        problemsToSolve: "Repetitive boilerplate, opaque debugging, and fragmented configuration workflows.",
        technologies: ["TypeScript", "CLI Tooling", "Vite"]
      },
      {
        id: "productivity-systems",
        title: "Productivity Systems",
        shortTag: "PLANNING · LOGIC",
        whyItInterestsMe: "Good planning software turns daily complexity into calm, structured execution.",
        problemsToSolve: "Decision fatigue in everyday routines, nutrition tracking, and resource allocation.",
        technologies: ["TypeScript", "Next.js", "PostgreSQL", "Node.js"],
        relatedProject: "MealMatrix"
      },
      {
        id: "data-driven-apps",
        title: "Data-Driven Applications",
        shortTag: "ANALYTICS · INSIGHT",
        whyItInterestsMe: "Raw datasets rarely create change on their own—clear visual storytelling and thoughtful modeling turn numbers into action.",
        problemsToSolve: "Understanding patterns in student wellbeing, sentiment trends, and multi-factor metrics.",
        technologies: ["Python", "Scikit-Learn", "Data Visualization"],
        relatedProject: "Student Mental Health Analytics"
      },
      {
        id: "interactive-interfaces",
        title: "Interactive Interfaces",
        shortTag: "UI/UX · MOTION",
        whyItInterestsMe: "Micro-interactions, spatial navigation, and responsive feedback transform utility software into memorable experiences.",
        problemsToSolve: "Clunky multi-step navigation and unintuitive travel or discovery flows.",
        technologies: ["React Native", "Spatial UI", "Firebase"],
        relatedProject: "VIHAARA"
      }
    ]
  },
  socials: {
    github: "https://github.com/umamaheshwaripvbhat",
    linkedin: "https://linkedin.com",
    email: "mailto:umamaheshwaripvbhat2005@gmail.com",
    phone: "+91 9845956405",
    twitter: "https://twitter.com"
  },
  certificates: [
    {
      id: "ibm-ai",
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM SkillsBuild",
      date: "Sep 26, 2026",
      category: "AI & Automation",
      fileUrl: "/certificates/Umamaheshwari PV Bhat1WN24CS309.pdf",
      fileType: "pdf",
      verifyUrl: "https://www.credly.com/badges/feec264c-c9d9-45d8-86b3-cb5b6c15344c"
    },
    {
      id: "uipath-agentic",
      title: "Agentic Automation Training",
      issuer: "UiPath",
      date: "2026",
      category: "AI & Automation",
      fileUrl: "/certificates/Agentic Automation.pdf",
      fileType: "pdf"
    },
    {
      id: "redhat-rh124",
      title: "Red Hat System Administration I (RH124 - RHA)",
      issuer: "Red Hat (40 Credit Hours)",
      date: "Dec 10, 2025",
      category: "Systems & Linux",
      fileUrl: "/certificates/CourseAttendance20251210-30-zpy5yk.pdf",
      fileType: "pdf",
      verifyUrl: "https://www.credly.com/badges/3d07d391-7e76-4830-b7b4-e47ed14d0c11"
    },
    {
      id: "redhat-rh104",
      title: "Getting Started with Linux Fundamentals (RH104)",
      issuer: "Red Hat (16 Credit Hours)",
      date: "Nov 04, 2025",
      category: "Systems & Linux",
      fileUrl: "/certificates/CourseAttendance20251104-31-g6jqxq.pdf",
      fileType: "pdf",
      verifyUrl: "https://www.credly.com/badges/e01532a8-f844-4412-b3e5-6924ba24b94f"
    },
    {
      id: "nsdc-web",
      title: "Web Design & Development",
      issuer: "NSDC · Skill India Digital Hub",
      date: "Dec 15, 2025",
      category: "Web & Git",
      fileUrl: "/certificates/certificate_0e985123-f259-488a-9a41-a316980ea081.pdf",
      fileType: "pdf"
    },
    {
      id: "infosys-git-foundation",
      title: "TechA Git Foundation Certification",
      issuer: "Infosys Springboard",
      date: "May 25, 2026",
      category: "Web & Git",
      fileUrl: "/certificates/Infosis.pdf",
      fileType: "pdf"
    },
    {
      id: "infosys-mastering-git",
      title: "Mastering Git",
      issuer: "Infosys Springboard",
      date: "2026",
      category: "Web & Git",
      fileUrl: "/certificates/mastering git.pdf",
      fileType: "pdf"
    },
    {
      id: "infosys-project-git",
      title: "Project on Git",
      issuer: "Infosys Springboard",
      date: "2026",
      category: "Web & Git",
      fileUrl: "/certificates/project on git.pdf",
      fileType: "pdf"
    },
    {
      id: "kaggle-python",
      title: "Python Programming",
      issuer: "Kaggle",
      date: "2025",
      category: "Programming",
      fileUrl: "/certificates/Umamaheshwari P V Bhat - Python.png",
      fileType: "image"
    }
  ],
  resumeSummary: {
    education: [
      { degree: "B.E. in Computer Science & Engineering", institution: "BMS College of Engineering, Bengaluru", year: "Expected 2028" },
      { degree: "Class XII (State Board)", institution: "Deeksha Centre for Learning", year: "2024" },
      { degree: "Class X (ICSE)", institution: "Acharya Patashala Public School", year: "2022" }
    ],
    certifications: [
      "Python — Kaggle",
      "Artificial Intelligence Fundamentals — IBM SkillsBuild",
      "Agentic Automation Training — UiPath",
      "Web Design & Development — NSDC / Skill India Digital Hub",
      "TechA Git Foundation & Mastering Git — Infosys Springboard",
      "Red Hat Linux Fundamentals (RH104) & System Admin I (RH124) — Training"
    ],
    languages: ["English", "Kannada", "Tulu", "Malayalam", "Hindi"]
  },
  studio: {
    workflow: {
      tag: "PROCESS · HOW I BUILD",
      title: "From Problem Framing to Shipped Software.",
      subtitle: "An intentional, async-friendly engineering workflow designed for clarity, rapid iteration, and clean execution.",
      steps: [
        {
          step: "01",
          title: "Problem Discovery & Architecture",
          subtitle: "System framing before syntax",
          description: "Break down the core user problem, define data models and API boundaries, and sketch the component hierarchy so every line of code has a clear purpose.",
          deliverables: ["Requirement Breakdown", "Schema & State Design", "Interface Wireframes"]
        },
        {
          step: "02",
          title: "Rapid Prototyping & Engineering",
          subtitle: "Type-safe full-stack implementation",
          description: "Build modular, accessible frontend interfaces in React & TypeScript paired with structured backend or AI workflows—shipping working slices early.",
          deliverables: ["Modular Components", "API / AI Integration", "Responsive Layouts"]
        },
        {
          step: "03",
          title: "Refinement, Motion & Polish",
          subtitle: "Performance, contrast & tactile feel",
          description: "Audit edge cases, keyboard accessibility, and visual rhythm. Add purposeful Framer Motion or WebGL interactions without sacrificing 60fps speed.",
          deliverables: ["Accessibility Audit", "Motion Tuning", "Clean Documentation"]
        }
      ]
    },
    scope: {
      tag: "CAPABILITIES · FOCUS MATRIX",
      title: "What I Focus On & Where I Contribute.",
      subtitle: "Clear alignment on the engineering domains I actively build in versus areas I collaborate with specialists on.",
      data: {
        includedTitle: "Active Engineering Focus",
        includedSubtitle: "Areas I build, prototype, and study hands-on",
        includedItems: [
          "Interactive React & TypeScript Web Applications",
          "AI-Integrated Workflows & LLM-Powered Tools",
          "Full-Stack Product Prototypes (Node.js / Python / SQL)",
          "Design Systems, Micro-Interactions & Motion UI",
          "Data-Driven Dashboards & Visual Analytics",
          "Responsive, Accessible Mobile-First Interfaces"
        ],
        excludedTitle: "Outside My Current Scope",
        excludedSubtitle: "Areas I don't claim mastery in yet",
        excludedItems: [
          "Legacy Enterprise ERP / Mainframe Maintenance",
          "Large-Scale Multi-Region Kubernetes Infrastructure",
          "Low-Level Embedded Firmware & Kernel Drivers",
          "Traditional Print Media & Offline Branding Suites"
        ]
      }
    },
    collaboration: {
      tag: "OPPORTUNITIES · ENGAGEMENT MODES",
      title: "Ways We Can Work Together.",
      subtitle: "Whether you're hiring an engineering intern, forming a hackathon team, or building an early-stage product.",
      modes: [
        {
          id: "internship",
          tierTag: "MODE 01 · INTERNSHIPS",
          title: "Software & AI Engineering Intern",
          availability: "Open for 2026–2028 Cycles",
          description: "Join product engineering teams to ship frontend features, full-stack services, or AI-integrated workflows while learning from senior mentors.",
          highlights: [
            "Strong foundation in TypeScript, React & Python",
            "Comfortable with async Git/GitHub workflows",
            "Fast learner focused on clean, maintainable PRs",
            "Based in Bengaluru (IST) · Open to hybrid or remote"
          ],
          ctaLabel: "Discuss Internship",
          featured: true
        },
        {
          id: "research",
          tierTag: "MODE 02 · HACKATHONS & LABS",
          title: "Research & Hackathon Collaborator",
          availability: "Active Student Builder",
          description: "Partner on student-led research, AI prototypes, and timed hackathons where rapid UI execution meets algorithmic problem solving.",
          highlights: [
            "End-to-end UI/UX + frontend lead capability",
            "Experience scoping MVP architectures under deadlines",
            "Enthusiastic about HealthTech, EdTech & AI tooling"
          ],
          ctaLabel: "Team Up"
        },
        {
          id: "product",
          tierTag: "MODE 03 · CREATIVE TECH",
          title: "Interactive Web & UI Collaborations",
          availability: "Project-Based",
          description: "Collaborate on expressive web experiences, interactive portfolios, data visualizations, or early-stage product prototypes.",
          highlights: [
            "Tailwind CSS, Framer Motion & Three.js fundamentals",
            "Editorial typography & dark/light theme systems",
            "Iterative design-to-code feedback loops"
          ],
          ctaLabel: "Start a Conversation"
        }
      ]
    },
    faq: {
      tag: "TELEMETRY · FAQ",
      title: "Frequently Asked Questions.",
      subtitle: "Direct answers about my background, availability, timezone, and engineering approach.",
      items: [
        {
          id: "faq-1",
          question: "What is your current academic status and graduation timeline?",
          answer: "I am pursuing a B.Tech in Computer Science and Engineering at BMS College of Engineering in Bengaluru, India, with an expected graduation in 2028."
        },
        {
          id: "faq-2",
          question: "Are you available for internships or remote collaborations?",
          answer: "Yes. I am actively open to software engineering internships, AI application development roles, and collaborative student or startup projects—both in Bengaluru and remotely across global timezones (IST / UTC+5:30)."
        },
        {
          id: "faq-3",
          question: "What is your primary tech stack?",
          answer: "On the frontend, I work primarily with React, TypeScript, Tailwind CSS, Framer Motion, and Three.js. For backend and AI workflows, I use Node.js, Python, FastAPI, PostgreSQL, and Firebase."
        },
        {
          id: "faq-4",
          question: "How do you balance design and engineering?",
          answer: "I treat UI/UX and software architecture as one continuous loop. Clear component boundaries and type safety make interfaces reliable, while thoughtful typography, spacing, and motion make them memorable."
        },
        {
          id: "faq-5",
          question: "What projects are you currently focusing on?",
          answer: "I am focusing on Resumetric (AI-assisted resume telemetry), MealMatrix (intelligent dietary planning), VIHAARA (immersive travel navigation), and Student Mental Health Analytics."
        }
      ]
    }
  },
  plannedProjects: [
    {
      id: "medfind",
      title: "MedFind",
      category: "Mobile HealthTech & Location",
      tagline: "Medicine availability platform helping users locate medicines, nearby pharmacies, and healthcare facilities with freshness-aware reporting and multilingual access.",
      tags: ["React Native", "Expo", "OpenStreetMap", "AI-Assisted"]
    },
    {
      id: "resumetric",
      title: "Resumetric",
      category: "AI Resume & Interview Prep",
      tagline: "AI-supported resume analysis, ATS-style assessment, skill-gap identification, and mock interview workflows with personalized feedback.",
      tags: ["React", "FastAPI", "SQLite", "LLM / RAG", "OCR"]
    },
    {
      id: "vihaara",
      title: "VIHAARA",
      category: "Time-Based Discovery",
      tagline: "Personalized mini-itineraries based on available time, location, preferences, and travel constraints.",
      tags: ["Travel Tech", "Location UI", "Experience Design"]
    },
    {
      id: "mealmatrix",
      title: "MealMatrix",
      category: "Smart Cooking & Planning",
      tagline: "Recipe discovery using available ingredients, intelligent meal planning, and grocery organization.",
      tags: ["Recipe Engine", "Meal Planning", "Product Design"]
    }
  ]
};

export const navigationItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home", part: 1 },
  { id: "about", label: "About", href: "#about", part: 2 },
  { id: "projects", label: "Projects", href: "#projects", part: 3 },
  { id: "certificates", label: "Certificates", href: "#certificates", part: 4 },
  { id: "journey", label: "Journey", href: "#journey", part: 5 },
  { id: "contact", label: "Contact", href: "#contact", part: 6 }
];

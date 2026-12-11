/**
 * Single source of truth for your portfolio.
 * Replace the sample MCA fresher details below with your own information.
 */

export const portfolioData = {
  personal: {
    name: "Aarav Sharma",
    initials: "AS",
    role: "Frontend & UI/UX Developer",
    tagline:
      "MCA final-semester student crafting warm, accessible, and responsive web interfaces that feel effortless to use.",
    availability: "Open to Frontend / UI-UX Internships & Full-Time Fresher Roles",
    location: "Bengaluru, India (Open to Remote & Relocation)",
    email: "aarav.sharma.dev@example.com",
    resumeUrl: "#resume", // Replace with your hosted PDF resume link, e.g. "/Aarav_Sharma_Resume.pdf"
    socials: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      dribbble: "https://dribbble.com/yourusername",
    },
  },

  about: {
    headline: "Bridging computer science fundamentals with human-centered design.",
    bio: [
      "I'm currently in the final semester of my Master of Computer Applications (MCA), where my focus has evolved from writing backend logic to obsessively refining the screens people actually touch.",
      "I believe great frontend engineering is equal parts empathy and craft: semantic HTML, predictable state, crisp typography, and micro-interactions that guide users without getting in their way.",
    ],
    highlights: [
      { label: "Degree", value: "MCA (Final Sem)" },
      { label: "Focus", value: "React & UI/UX" },
      { label: "Graduation", value: "May 2026" },
      { label: "Availability", value: "Immediate" },
    ],
  },

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "National Institute of Technology / Your University",
      period: "2024 – 2026 (Final Semester)",
      score: "8.8 CGPA",
      coursework: [
        "Human-Computer Interaction",
        "Web Technologies",
        "Software Engineering",
        "Database Management Systems",
      ],
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Your Undergraduate College",
      period: "2021 – 2024",
      score: "8.6 CGPA",
      coursework: ["Data Structures", "UI Design Basics", "Object-Oriented Programming"],
    },
  ],

  skills: [
    {
      category: "Frontend Engineering",
      description: "Building fast, accessible, component-driven interfaces.",
      items: [
        "React 19",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5 & Semantic Markup",
        "CSS3 / Tailwind CSS",
        "Responsive & Mobile-First Design",
      ],
    },
    {
      category: "UI/UX & Visual Craft",
      description: "Designing clear flows before writing a single line of code.",
      items: [
        "Figma (Auto-Layout & Components)",
        "Wireframing & Prototyping",
        "Design Systems & Tokens",
        "WCAG Accessibility (a11y)",
        "Micro-interactions",
        "Usability Testing",
      ],
    },
    {
      category: "Tools & Workflow",
      description: "Collaborating cleanly in modern product teams.",
      items: [
        "Git & GitHub",
        "Vite",
        "REST APIs & Fetch",
        "Chrome DevTools",
        "Vercel / Netlify",
        "VS Code",
      ],
    },
  ],

  projects: [
    {
      id: "campus-flow",
      title: "CampusFlow — Student Placement & Event Hub",
      shortDesc:
        "Redesigned a cluttered college placement portal into a calm, mobile-first dashboard with one-click drive registration.",
      tags: ["React", "Tailwind CSS", "Figma", "UX Case Study"],
      role: "UI/UX Designer & Frontend Lead (MCA Minor Project)",
      duration: "6 Weeks",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/campus-flow",
      accent: "from-orange-500/15 via-amber-500/10 to-transparent",
      caseStudy: {
        problem:
          "Students in our MCA department missed placement deadlines because the legacy portal buried upcoming drives inside nested tables and wasn't usable on mobile phones.",
        decisions: [
          "Replaced 4-level navigation with a priority 'Action Required' card at the top of the dashboard.",
          "Introduced clear status badges (Open, Applied, Shortlisted) using color + icon pairs for color-blind accessibility.",
          "Reduced drive registration from 5 screens to a single slide-over confirmation drawer.",
        ],
        outcome:
          "Tested with 18 classmates: average task time to find and apply for a drive dropped from 2m 10s to 24s.",
        beforeAfter: {
          beforeTitle: "Legacy Portal (Before)",
          beforePoints: [
            "Dense 9-column HTML table requiring horizontal scroll on mobile",
            "No deadline countdown or status filtering",
            "Generic 'Click Here' links with low contrast (#999 on #FFF)",
          ],
          afterTitle: "CampusFlow Redesign (After)",
          afterPoints: [
            "Card-based responsive layout with instant search & eligibility filter",
            "Urgency indicators ('Closes in 2 days') + 1-click resume attach",
            "WCAG AA contrast compliant in both Light & Dark themes",
          ],
        },
      },
    },
    {
      id: "focus-grove",
      title: "FocusGrove — Calm Study & Pomodoro Workspace",
      shortDesc:
        "An approachable browser workspace combining a distraction-free timer, task queue, and ambient sound mixer.",
      tags: ["React", "LocalStorage", "Accessibility", "Micro-interactions"],
      role: "Solo Designer & Developer",
      duration: "3 Weeks",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/focus-grove",
      accent: "from-emerald-500/15 via-teal-500/10 to-transparent",
      caseStudy: {
        problem:
          "Most Pomodoro apps feel either overly gamified or sterile, causing cognitive clutter when students just want to start a 25-minute coding session.",
        decisions: [
          "Designed a warm, low-contrast-glare surface palette to reduce eye strain during late-night MCA exam prep.",
          "Added full keyboard shortcuts (Space to pause, R to reset) and ARIA live announcements for screen readers.",
          "Kept onboarding zero-friction: opens directly into a ready-to-start session with zero sign-up wall.",
        ],
        outcome:
          "98 Lighthouse Accessibility & Performance score; used daily by 25+ peers during semester project sprints.",
        beforeAfter: {
          beforeTitle: "Initial Wireframe (Before)",
          beforePoints: [
            "Timer, analytics charts, settings, and task list all visible at once",
            "Sharp neon borders that fatigued eyes in dark rooms",
            "Mouse-only controls",
          ],
          afterTitle: "FocusGrove UI (After)",
          afterPoints: [
            "Progressive disclosure: secondary controls fade back while timer runs",
            "Warm neutral surfaces with gentle SVG progress ring",
            "Full keyboard navigation + persistent local session history",
          ],
        },
      },
    },
    {
      id: "quick-invoice",
      title: "BillCraft — Freelancer Invoice & Receipt Builder",
      shortDesc:
        "A clean, print-ready invoice generator with live preview, tax calculation, and customizable brand accents.",
      tags: ["React", "CSS Print Media", "UI Systems", "Form UX"],
      role: "Frontend Developer & UX Designer",
      duration: "4 Weeks",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/billcraft",
      accent: "from-sky-500/15 via-indigo-500/10 to-transparent",
      caseStudy: {
        problem:
          "First-time freelancers struggle with clunky spreadsheet templates that break alignment when exported to PDF.",
        decisions: [
          "Built a split-screen editor with real-time A4 paper preview so users never guess how the PDF will look.",
          "Implemented smart inline validation and automatic GST/tax subtotal math to prevent calculation errors.",
          "Created dedicated `@media print` stylesheets for crisp, zero-dependency PDF export.",
        ],
        outcome:
          "Eliminated layout shifts on PDF export and cut invoice creation time under 90 seconds.",
        beforeAfter: {
          beforeTitle: "Traditional Form Flow (Before)",
          beforePoints: [
            "Multi-step form where users only see the final invoice after clicking 'Generate'",
            "Manual tax math and confusing field labels",
            "Broken page breaks when printing from browser",
          ],
          afterTitle: "BillCraft Split-View (After)",
          afterPoints: [
            "Instant live A4 preview synced keystroke-by-keystroke",
            "Auto-calculated totals with clear inline error hints",
            "Pixel-accurate `@media print` PDF output in one click",
          ],
        },
      },
    },
  ],

  certifications: [
    {
      title: "Google UX Design Professional Certificate",
      issuer: "Coursera / Google",
      year: "2025",
    },
    {
      title: "Responsive Web Design & JavaScript Algorithms",
      issuer: "freeCodeCamp",
      year: "2024",
    },
  ],
};

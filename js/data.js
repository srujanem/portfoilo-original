/**
 * ============================================================================
 * ORBIT PORTFOLIO — SINGLE SOURCE OF TRUTH (js/data.js)
 * ============================================================================
 * Personalize your entire portfolio AND printable resume by editing this file.
 * Every section (Hero, About, Skills, Projects, Timeline, Achievements,
 * Testimonials, Blog, Contact, and resume.html) reads directly from here.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // ── 1. PERSONAL PROFILE & META ─────────────────────────────────────────────
  profile: {
    firstName: "Srujan",
    lastName: "EM",
    fullName: "Srujan EM",
    initials: "SE",
    brandName: "SRUJAN.ORBIT",
    role: "CS Student & Full-Stack Developer",
    typewriterRoles: [
      "CS Student",
      "Full-Stack Developer",
      "AI & Web Builder",
      "Open Source Learner"
    ],
    tagline:
      "Computer Science student building practical web apps, AI-powered tools, and clean user interfaces — turning ideas into real-world software.",
    availability: "Open to internships & collaborations",
    location: "Sringeri, India",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST (UTC+5:30)",
    coordinates: "13.42° N • 75.25° E",
    email: "srujanem222@gmail.com",
    website: "https://github.com/srujanem",
    avatar: "assets/images/avatar.jpg",
    resumeUrl: "resume.html",
    // Optional: Add your Formspree endpoint (e.g. "https://formspree.io/f/yourid")
    // Leave empty to run the built-in interactive demo launch experience.
    formEndpoint: "",
    socials: [
      {
        name: "GitHub",
        handle: "@srujanem",
        url: "https://github.com/srujanem",
        icon: "github"
      },
      {
        name: "LinkedIn",
        handle: "in/srujan-em-10092b336",
        url: "https://www.linkedin.com/in/srujan-em-10092b336",
        icon: "linkedin"
      }
    ]
  },

  // ── 2. ABOUT ME ────────────────────────────────────────────────────────────
  about: {
    eyebrow: "01 / ABOUT THE PILOT",
    heading: "CS student building AI-powered ideas through code & prompting.",
    paragraphs: [
      "I'm Srujan EM, a Computer Science student from Sringeri, India with 3 years of coding experience. I love exploring how AI/ML models can be built, guided, and integrated through thoughtful prompting to solve everyday problems.",
      "From campus utilities to AI voice and authentication experiments, I enjoy learning by building real projects—combining curiosity, clean web interfaces, and hands-on experimentation."
    ],
    highlights: [
      { label: "Years Coding", value: 3, suffix: "+" },
      { label: "Projects Built", value: 2, suffix: "+" },
      { label: "Tech Learning", value: 2, suffix: "+" },
      { label: "GitHub Contributions", value: 423, suffix: "" }
    ],
    interests: [
      { icon: "📮", label: "Stamp Collection" },
      { icon: "🤖", label: "AI/ML Prompting" },
      { icon: "💻", label: "Building Projects" },
      { icon: "🧩", label: "Open Source" }
    ]
  },

  // ── 3. SKILLS & TECH STACK ─────────────────────────────────────────────────
  skills: {
    eyebrow: "02 / ORBITAL SKILL MATRIX",
    heading: "Technologies & tools in my active orbit.",
    subheading:
      "Hover over any orbiting node to inspect what I'm using and learning, or filter by domain.",
    categories: ["All", "AI & Prompting", "Frontend", "Backend", "Tools & DevOps", "Soft Skills"],
    // orbitRing: 1 (inner), 2 (middle), 3 (outer) — Soft Skills appear in cards/matrix
    items: [
      {
        id: "prompting",
        name: "AI / ML Prompting",
        short: "Prompt",
        category: "AI & Prompting",
        level: 88,
        years: "2 yrs",
        orbitRing: 1,
        color: "#A78BFA",
        note: "Designing structured prompts, guiding AI/ML models, and building AI-assisted workflows."
      },
      {
        id: "typescript",
        name: "TypeScript",
        short: "TS",
        category: "Frontend",
        level: 78,
        years: "2 yrs",
        orbitRing: 1,
        color: "#3178C6",
        note: "Building interactive web apps such as Smartcampus360 and Campus-Navigator."
      },
      {
        id: "html",
        name: "HTML5",
        short: "HTML",
        category: "Frontend",
        level: 85,
        years: "3 yrs",
        orbitRing: 1,
        color: "#E34F26",
        note: "Semantic page structure and clean web interfaces for tools like voice-check."
      },
      {
        id: "css",
        name: "CSS3",
        short: "CSS",
        category: "Frontend",
        level: 82,
        years: "3 yrs",
        orbitRing: 2,
        color: "#38BDF8",
        note: "Responsive styling, layouts, and modern UI polish for web projects."
      },
      {
        id: "python",
        name: "Python",
        short: "Python",
        category: "Backend",
        level: 80,
        years: "2 yrs",
        orbitRing: 2,
        color: "#FFD43B",
        note: "Used for AI/ML experiments and backend logic such as ai-shield-auth."
      },
      {
        id: "git",
        name: "Git & GitHub",
        short: "Git",
        category: "Tools & DevOps",
        level: 84,
        years: "3 yrs",
        orbitRing: 3,
        color: "#F05032",
        note: "Version control, project collaboration, and maintaining public repositories."
      },
      {
        id: "latex",
        name: "LaTeX (TeX)",
        short: "TeX",
        category: "Tools & DevOps",
        level: 74,
        years: "1 yr",
        orbitRing: 3,
        color: "#00E0FF",
        note: "Academic documentation and structured project reports."
      }
    ],
    softSkills: [
      {
        name: "AI-Assisted Problem Solving",
        level: 90,
        desc: "Breaking down real-world ideas into clear prompts and iterative prototypes."
      },
      {
        name: "Fast Learning",
        level: 88,
        desc: "Picking up new tools, frameworks, and concepts quickly through hands-on projects."
      },
      {
        name: "Curiosity & Creativity",
        level: 92,
        desc: "Exploring new ways to apply AI/ML in campus and everyday applications."
      },
      {
        name: "Collaboration",
        level: 85,
        desc: "Sharing code on GitHub and working smoothly with teammates on student projects."
      }
    ]
  },

  // ── 4. FEATURED PROJECTS ───────────────────────────────────────────────────
  projects: {
    eyebrow: "03 / FEATURED MISSIONS",
    heading: "Selected projects & experiments.",
    subheading:
      "Click either card to inspect the Problem → Solution → Role breakdown and explore the source code on GitHub.",
    categories: ["All", "Web", "AI"],
    items: [
      {
        id: "campus-navigator",
        title: "Campus-Navigator",
        category: "Web",
        featured: true,
        year: "2026",
        pitch:
          "Interactive campus navigation web app built with TypeScript to help students and visitors easily find buildings, departments, and key locations.",
        image: "assets/images/project-orbit-docs.jpg",
        metric: "TypeScript Web App",
        stack: ["TypeScript", "HTML5", "CSS3", "Git"],
        liveUrl: "https://github.com/srujanem/Campus-Navigator",
        githubUrl: "https://github.com/srujanem/Campus-Navigator",
        caseStudy: {
          problem:
            "New students and visitors often struggle to locate specific buildings, labs, and departments across a large campus.",
          solution:
            "Built a clean, browser-based navigation app in TypeScript that organizes campus locations clearly so users can find their way quickly.",
          role:
            "Creator & Developer — planned the app structure, built the interface, and published the repository on GitHub.",
          highlights: [
            "Clean TypeScript codebase focused on easy campus discovery",
            "Simple, student-friendly interface designed for quick lookups",
            "Open-source repository hosted at github.com/srujanem/Campus-Navigator"
          ]
        }
      },
      {
        id: "voice-check",
        title: "voice-check",
        category: "AI",
        featured: true,
        year: "2026",
        pitch:
          "AI audio detection web app that distinguishes between AI-generated voices and real human voices.",
        image: "assets/images/project-synthwave.jpg",
        metric: "AI vs Human Audio",
        stack: ["AI/ML Prompting", "HTML5", "CSS3", "Git"],
        liveUrl: "https://github.com/srujanem/voice-check",
        githubUrl: "https://github.com/srujanem/voice-check",
        caseStudy: {
          problem:
            "As synthetic AI voices become more realistic, it is increasingly difficult for everyday users to tell whether an audio clip is human or AI-generated.",
          solution:
            "Created voice-check, a lightweight web project aimed at helping users distinguish between AI voices and human voices.",
          role:
            "Creator & Developer — guided the concept and build workflow with AI/ML prompting and published the project on GitHub.",
          highlights: [
            "Focused on practical AI vs. human voice differentiation",
            "Lightweight web-based interface built with HTML & CSS",
            "Open-source repository hosted at github.com/srujanem/voice-check"
          ]
        }
      }
    ]
  },

  // ── 5. EXPERIENCE & EDUCATION TIMELINE ─────────────────────────────────────
  timeline: {
    eyebrow: "04 / FLIGHT LOG",
    heading: "Education & learning journey.",
    subheading: "The milestones shaping my Computer Science and AI journey.",
    items: [
      {
        type: "education",
        period: "2024 — 2028 (3rd Year)",
        role: "B.E in Computer Science & Engineering",
        organization: "Mangalore Institute of Technology and Engineering (MITE)",
        location: "CGPA: 8.54 / 10.0",
        badge: "Education",
        achievements: [
          "Currently in 3rd year, focusing on Computer Science fundamentals, web technologies, and AI/ML prompting.",
          "Building practical student projects like Campus-Navigator and voice-check hosted on GitHub.",
          "Active learner exploring modern AI-assisted development workflows and open-source collaboration."
        ]
      }
    ]
  },

  // ── 6. ACHIEVEMENTS, CERTIFICATIONS & CODING METRICS ───────────────────────
  achievements: {
    eyebrow: "05 / ORBITAL HONORS & TELEMETRY",
    heading: "Certifications, awards & GitHub activity.",
    subheading: "Verified academic certifications, competition awards, and coding activity.",
    badges: [
      {
        title: "Computer Vision — NPTEL Elite",
        issuer: "IIT Kharagpur / SWAYAM (NPTEL)",
        date: "Jul–Oct 2026",
        icon: "sparkles",
        accent: "#7C5CFF",
        detail: "12-week Elite course • Score: 60% (Assignments: 22.81/25, Proctored Exam: 36.75/75) • Roll No: NPTEL26CS158S1074200642.",
        credentialUrl: "https://nptel.ac.in"
      },
      {
        title: "2nd Prize — Creative Minds: Modeling Mathematical Concepts",
        issuer: "MITE Dept. of Mathematics & ISTE Chapter",
        date: "Mar 2025",
        icon: "trophy",
        accent: "#00E0FF",
        detail: "Certificate of Excellence on International Mathematics Day 2025 at MITE, Moodabidri.",
        credentialUrl: "assets/images/cert-creative-minds.jpg"
      }
    ],
    codingStats: {
      github: {
        username: "srujanem",
        totalContributions: 423,
        currentStreak: 12,
        longestStreak: 28,
        repositories: 7,
        starsEarned: 1
      },
      dsa: {
        platform: "LeetCode & Codeforces",
        handle: "alex_mercer",
        totalSolved: 642,
        totalAvailable: 3200,
        easy: { solved: 218, total: 820 },
        medium: { solved: 336, total: 1700 },
        hard: { solved: 88, total: 680 },
        contestRating: 2048,
        topPercentile: "Top 2.1%",
        badgeLabel: "Knight / Candidate Master"
      }
    }
  },

  // ── 7. TESTIMONIALS & WRITING ──────────────────────────────────────────────
  testimonials: [
    {
      quote:
        "Alex has that rare blend of deep systems clarity and an artist's eye for interaction design. He rebuilt our core dashboard into something customers genuinely brag about.",
      author: "Priya Nair",
      role: "VP of Engineering, NovaScale Labs",
      initials: "PN",
      accent: "#7C5CFF"
    },
    {
      quote:
        "Hands down the fastest engineer I've collaborated with from Figma spec to production. His attention to micro-interactions and Lighthouse performance is unmatched.",
      author: "Daniel Kowalski",
      role: "Staff Product Designer, Hyperion",
      initials: "DK",
      accent: "#00E0FF"
    },
    {
      quote:
        "When our launch needed a show-stopping interactive 3D showcase under a tight 3-week deadline, Alex delivered 60fps magic with clean, maintainable code.",
      author: "Maya Lin",
      role: "Co-Founder, Lumina AI",
      initials: "ML",
      accent: "#FF6B9D"
    },
    {
      quote:
        "During our hackathon finals, Alex architected the backend streaming graph and frontend UI simultaneously while keeping the whole team calm and focused.",
      author: "Rohan Verma",
      role: "ML Engineer & Hackathon Teammate",
      initials: "RV",
      accent: "#38BDF8"
    },
    {
      quote:
        "Every pull request from Alex reads like a well-edited essay — thoughtful abstractions, thorough Playwright tests, and zero regressions.",
      author: "Elena Rostova",
      role: "Principal Engineer, CloudGrid",
      initials: "ER",
      accent: "#A78BFA"
    }
  ],

  articles: [
    {
      id: "webgl-60fps",
      title: "Engineering 60fps Interactive 3D Graphics in the Browser Without Bloating Your Bundle",
      platform: "Dev.to",
      date: "Nov 2026",
      readTime: "6 min read",
      tags: ["Canvas 3D", "Performance", "Math"],
      excerpt:
        "How perspective projection matrices, painter's depth sorting, and DPR-aware rendering let you build hypnotic 3D visuals in under 10KB of JavaScript.",
      body: [
        "Rich interactive 3D graphics often come with a hidden tax: megabyte-heavy bundles, slow first contentful paint, and scorching laptop fans. Yet most portfolio hero visuals and telemetry globes don't actually require a full AAA physics engine.",
        "By combining a subdivided icosahedron with clean 3×3 Euler rotation matrices, perspective projection, and painter's algorithm z-sorting, you can render glowing holographic geometry and occluded particle rings at a locked 60fps across desktop and mobile.",
        "Three practical rules keep frame times under 4ms: (1) Cap devicePixelRatio to 2 to avoid rendering 9× pixels on high-density displays; (2) Pause animation loops automatically using IntersectionObserver when the canvas scrolls off-screen; and (3) Always honor prefers-reduced-motion so motion-sensitive visitors get a calm, crisp still frame."
      ]
    },
    {
      id: "glassmorphism-systems",
      title: "Designing Accessible Dark-Mode Glassmorphism That Actually Passes Contrast Audits",
      platform: "Hashnode",
      date: "Sep 2026",
      readTime: "5 min read",
      tags: ["UI Systems", "CSS", "Accessibility"],
      excerpt:
        "Translucent frosted surfaces look futuristic until busy backgrounds ruin text legibility. Here is the layered token system I use in production.",
      body: [
        "Glassmorphism gets a bad reputation when designers slap backdrop-filter: blur(12px) onto low-opacity white cards over bright gradients and hope for the best. Good dark-mode glass relies on disciplined surface layering.",
        "Start with a rich deep-space canvas (#0A0E1A rather than pure #000000) so translucent surfaces retain tonal depth. Give cards a dark translucent tint (rgba(17, 24, 46, 0.68)) rather than bright white alpha, pair them with 1px luminous gradient top-edge borders that mimic overhead light, and enforce WCAG AA 4.5:1 contrast on body text.",
        "Finally, elevate interactive cards on hover by subtly brightening border luminance and shifting radial spotlight highlights rather than cranking drop-shadow opacity — it keeps dark UIs crisp instead of muddy."
      ]
    },
    {
      id: "crdt-multiplayer",
      title: "Inside Sub-30ms Multiplayer State: Lessons From Building OrbitDocs With Yjs",
      platform: "Medium",
      date: "Jul 2026",
      readTime: "8 min read",
      tags: ["Distributed Systems", "CRDT", "WebSockets"],
      excerpt:
        "Practical patterns for syncing spatial canvases, ephemeral cursor awareness, and offline edits without last-write-wins data loss.",
      body: [
        "When two users drag connected nodes and edit nested text blocks at the exact same millisecond, naive REST patching quickly collapses into clobbered state. Conflict-Free Replicated Data Types (CRDTs) invert that complexity by making concurrent operations mathematically commutative.",
        "In OrbitDocs, we separate persistent document mutations (Y.Map & Y.Text synced to PostgreSQL snapshots) from high-frequency ephemeral awareness states (live cursor coordinates and selection halos broadcast purely over Redis Pub/Sub).",
        "Combining quad-tree spatial culling on the client with binary WebSocket frame batching allowed 40 simultaneous editors on a 1,000-node canvas to stay under 30ms perceived sync latency."
      ]
    }
  ],

  // ── 8. CONTACT ─────────────────────────────────────────────────────────────
  contact: {
    eyebrow: "07 / OPEN COMMS CHANNEL",
    heading: "Let's build something extraordinary together.",
    subheading:
      "Have an ambitious product idea, an open engineering role, or a creative collaboration in mind? Drop a transmission below and I'll reply within 24 hours.",
    projectTypes: [
      "Full-Time Role",
      "Freelance Project",
      "Technical Consultation",
      "Open Source / Collab"
    ]
  }
};

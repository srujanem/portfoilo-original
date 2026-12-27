/**
 * ============================================================================
 * ORBIT PORTFOLIO — SINGLE SOURCE OF TRUTH (js/data.js)
 * ============================================================================
 * Personalize your entire portfolio AND printable resume by editing this file.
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
    role: "CS Student & AI/ML Enthusiast",
    typewriterRoles: [
      "CS Student",
      "AI/ML Prompt Builder",
      "Web Developer",
      "State-Level Athlete"
    ],
    tagline:
      "Computer Science student building practical web apps and AI-powered tools through code and prompting — turning ideas into real-world software.",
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
      "I'm Srujan EM, a 3rd-year Computer Science & Engineering student from Sringeri, India with 3 years of coding experience. I enjoy building AI/ML models and applications through structured prompting to solve everyday problems.",
      "Outside of academics and coding, I am a State-Level Athlete and an avid stamp collector — bringing the same discipline, curiosity, and focus to every project I build."
    ],
    highlights: [
      { label: "Years Coding", value: 3, suffix: "+" },
      { label: "Featured Projects", value: 2, suffix: "" },
      { label: "Tech Learning", value: 2, suffix: "+" },
      { label: "GitHub Contributions", value: 423, suffix: "" }
    ],
    interests: [
      { icon: "🏃", label: "State-Level Athletics" },
      { icon: "📮", label: "Stamp Collection" },
      { icon: "🤖", label: "AI/ML Prompting" },
      { icon: "💻", label: "Building Projects" }
    ]
  },

  // ── 3. SKILLS & TECH STACK ─────────────────────────────────────────────────
  skills: {
    eyebrow: "02 / ORBITAL SKILL MATRIX",
    heading: "Technologies & tools in my active orbit.",
    subheading:
      "Hover over any orbiting node to inspect what I use and am learning, or filter by domain.",
    categories: ["All", "AI & Prompting", "Frontend", "Backend", "Tools & DevOps", "Soft Skills"],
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
        note: "Used to build interactive web projects such as Campus-Navigator."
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
        note: "Used for AI/ML experiments and backend scripting."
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
        name: "Discipline & Focus",
        level: 92,
        desc: "Built through state-level athletics training and carried into engineering work."
      },
      {
        name: "Fast Learning",
        level: 88,
        desc: "Picking up new tools and concepts quickly through hands-on projects."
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
    heading: "Selected projects.",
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

  // ── 5. EDUCATION TIMELINE ──────────────────────────────────────────────────
  timeline: {
    eyebrow: "04 / FLIGHT LOG",
    heading: "Education & learning journey.",
    subheading: "The academic path shaping my Computer Science and AI journey.",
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
          "Built practical student projects including Campus-Navigator and voice-check hosted on GitHub.",
          "Secured 2nd prize in 'Creative Minds: Modeling Mathematical Concepts' on International Mathematics Day 2025."
        ]
      },
      {
        type: "education",
        period: "Pre-University (PUC)",
        role: "Pre-University Course (PUC / 12th)",
        organization: "State Board",
        location: "Percentage: 93.16%",
        badge: "Education",
        achievements: [
          "Completed Pre-University Course with a strong score of 93.16%.",
          "Built a solid foundation in mathematics, physics, and analytical problem-solving."
        ]
      },
      {
        type: "education",
        period: "10th Standard",
        role: "10th Standard (State Board / SSLC)",
        organization: "State Board",
        location: "Percentage: 95.36%",
        badge: "Education",
        achievements: [
          "Graduated 10th State Board with distinction, scoring 95.36%."
        ]
      }
    ]
  },

  // ── 6. ACHIEVEMENTS, CERTIFICATIONS & GITHUB ACTIVITY ──────────────────────
  achievements: {
    eyebrow: "05 / ORBITAL HONORS & TELEMETRY",
    heading: "Certifications, achievements & GitHub activity.",
    subheading: "Verified certifications, competition awards, athletics, and GitHub contributions.",
    badges: [
      {
        title: "Computer Vision — NPTEL Elite",
        issuer: "IIT Kharagpur / SWAYAM (NPTEL)",
        date: "Jul–Oct 2026",
        icon: "sparkles",
        accent: "#7C5CFF",
        detail:
          "12-week Elite course • Consolidated score: 60% (Assignments: 22.81/25, Proctored Exam: 36.75/75) • Roll No: NPTEL26CS158S1074200642.",
        credentialUrl: "https://nptel.ac.in"
      },
      {
        title: "2nd Prize — Creative Minds: Modeling Mathematical Concepts",
        issuer: "MITE Dept. of Mathematics & ISTE Chapter",
        date: "Mar 2025",
        icon: "trophy",
        accent: "#00E0FF",
        detail:
          "Certificate of Excellence on International Mathematics Day 2025 at Mangalore Institute of Technology & Engineering, Moodabidri.",
        credentialUrl: "assets/images/cert-creative-minds.jpg"
      },
      {
        title: "State-Level Athlete",
        issuer: "State-Level Athletics",
        date: "Sports Achievement",
        icon: "star",
        accent: "#FF6B9D",
        detail:
          "Competed at the state level in athletics, demonstrating strong discipline, perseverance, and competitive focus.",
        credentialUrl: ""
      }
    ],
    codingStats: {
      github: {
        username: "srujanem",
        totalContributions: 423,
        repositories: 7,
        starsEarned: 1
      },
      dsa: null
    }
  },

  // ── 7. TESTIMONIALS & WRITING (Hidden when empty) ──────────────────────────
  testimonials: [],
  articles: [],

  // ── 8. CONTACT ─────────────────────────────────────────────────────────────
  contact: {
    eyebrow: "06 / OPEN COMMS CHANNEL",
    heading: "Let's build something together.",
    subheading:
      "Have an internship opportunity, project idea, or collaboration in mind? Send a message below and I'll get back to you.",
    projectTypes: [
      "Internship Opportunity",
      "Project Collaboration",
      "AI / Web Idea",
      "General Inquiry"
    ]
  }
};

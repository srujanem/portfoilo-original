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
      "CS Student @ MITE",
      "AI/ML Prompt Builder",
      "Full-Stack Web Builder",
      "State-Level Long Jumper"
    ],
    tagline:
      "3rd-year Computer Science student building AI-powered web applications, indoor spatial navigation tools, and clean digital interfaces.",
    availability: "Open to internships & collaborations",
    location: "Sringeri, India",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST (UTC+5:30)",
    coordinates: "13.42° N • 75.25° E",
    email: "srujanem222@gmail.com",
    website: "https://github.com/srujanem",
    avatar: "assets/images/avatar.jpg",
    resumeUrl: "resume.html",
    // Connected via FormSubmit AJAX directly to srujanem222@gmail.com
    formEndpoint: "https://formsubmit.co/ajax/srujanem222@gmail.com",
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
      "I'm Srujan EM, a 3rd-year Computer Science & Engineering student at MITE (CGPA 8.54) from Sringeri, India with 3 years of coding experience. With a strong foundation in C/C++, Java, Data Structures & Algorithms, and SQL, I love building AI/ML-driven applications through structured prompting and modern web stacks.",
      "Outside of coding, I am a State-Level Athlete in Long Jump and an avid stamp collector — bringing athletic discipline, curiosity, and focus to every engineering problem I tackle."
    ],
    highlights: [
      { label: "Years Coding", value: 3, suffix: "+" },
      { label: "Featured Projects", value: 2, suffix: "" },
      { label: "Core Skills", value: 11, suffix: "" },
      { label: "GitHub Contributions", value: 454, suffix: "" }
    ],
    interests: [
      { icon: "🏃", label: "State-Level Long Jump" },
      { icon: "📮", label: "Stamp Collection" },
      { icon: "🤖", label: "AI/ML Prompting" },
      { icon: "💻", label: "Building Web Apps" }
    ]
  },

  // ── 3. SKILLS & TECH STACK ─────────────────────────────────────────────────
  skills: {
    eyebrow: "02 / ORBITAL SKILL MATRIX",
    heading: "Technologies & CS fundamentals in my orbit.",
    subheading:
      "Hover over any orbiting node to inspect what I work with across core CS, AI/ML, and web development.",
    categories: [
      "All",
      "Programming & Core CS",
      "AI & ML",
      "Frontend",
      "Database & Tools",
      "Soft Skills"
    ],
    items: [
      // Ring 1 — Core Languages & DSA
      {
        id: "cpp",
        name: "C / C++",
        short: "C/C++",
        category: "Programming & Core CS",
        level: 85,
        years: "3 yrs",
        orbitRing: 1,
        color: "#38BDF8",
        note: "Core systems programming, memory fundamentals, and algorithmic problem solving."
      },
      {
        id: "java",
        name: "Java",
        short: "Java",
        category: "Programming & Core CS",
        level: 82,
        years: "2.5 yrs",
        orbitRing: 1,
        color: "#F97316",
        note: "Object-oriented programming, modular application design, and academic projects."
      },
      {
        id: "dsa",
        name: "Data Structures & Algorithms",
        short: "DSA",
        category: "Programming & Core CS",
        level: 84,
        years: "2.5 yrs",
        orbitRing: 1,
        color: "#22D3A8",
        note: "Graph search (A*), trees, hashing, recursion, and time/space complexity analysis."
      },
      {
        id: "prompting",
        name: "AI / ML Prompting",
        short: "Prompt",
        category: "AI & ML",
        level: 90,
        years: "2 yrs",
        orbitRing: 1,
        color: "#A78BFA",
        note: "Designing structured prompts, guiding AI/ML models, and building agentic workflows."
      },

      // Ring 2 — AI & Frontend Web
      {
        id: "python",
        name: "Python",
        short: "Python",
        category: "AI & ML",
        level: 82,
        years: "2 yrs",
        orbitRing: 2,
        color: "#FFD43B",
        note: "AI/ML scripting, Flask backend APIs, and computer vision experimentation."
      },
      {
        id: "cv",
        name: "Computer Vision",
        short: "Vision",
        category: "AI & ML",
        level: 78,
        years: "1 yr",
        orbitRing: 2,
        color: "#FF6B9D",
        note: "NPTEL Elite certified (IIT Kharagpur) in image processing and visual recognition."
      },
      {
        id: "typescript",
        name: "TypeScript & React",
        short: "TS",
        category: "Frontend",
        level: 80,
        years: "2 yrs",
        orbitRing: 2,
        color: "#3178C6",
        note: "Interactive SPAs and spatial web interfaces such as Smart Navigator."
      },
      {
        id: "htmlcss",
        name: "HTML5 & CSS3",
        short: "Web",
        category: "Frontend",
        level: 86,
        years: "3 yrs",
        orbitRing: 2,
        color: "#E34F26",
        note: "Semantic markup, responsive layouts, and modern dark-mode interfaces."
      },

      // Ring 3 — Database & Developer Tools
      {
        id: "sql",
        name: "SQL / DBMS",
        short: "SQL",
        category: "Database & Tools",
        level: 83,
        years: "2 yrs",
        orbitRing: 3,
        color: "#60A5FA",
        note: "Relational schema design, joins, normalization, and structured query writing."
      },
      {
        id: "git",
        name: "Git & GitHub",
        short: "Git",
        category: "Database & Tools",
        level: 85,
        years: "3 yrs",
        orbitRing: 3,
        color: "#F05032",
        note: "Version control, branching workflows, and open-source project hosting."
      },
      {
        id: "latex",
        name: "LaTeX (TeX)",
        short: "TeX",
        category: "Database & Tools",
        level: 75,
        years: "1 yr",
        orbitRing: 3,
        color: "#00E0FF",
        note: "Technical documentation and clean academic report typesetting."
      }
    ],
    softSkills: [
      {
        name: "AI-Assisted Problem Solving",
        level: 90,
        desc: "Breaking down real-world ideas into clear prompts, algorithms, and working prototypes."
      },
      {
        name: "Athletic Discipline & Grit",
        level: 94,
        desc: "Honed as a State-Level Long Jump athlete — consistent effort and composure under pressure."
      },
      {
        name: "Fast Learning",
        level: 88,
        desc: "Picking up new languages, CS concepts, and frameworks quickly through hands-on builds."
      },
      {
        name: "Team Collaboration",
        level: 86,
        desc: "Sharing clean repositories on GitHub and collaborating effectively on college projects."
      }
    ]
  },

  // ── 4. FEATURED PROJECTS ───────────────────────────────────────────────────
  projects: {
    eyebrow: "03 / FEATURED MISSIONS",
    heading: "Selected projects & live deployments.",
    subheading:
      "Both projects are deployed live with real UI screenshots — click any card for the full Problem → Solution → Role case study.",
    categories: ["All", "Web", "AI"],
    items: [
      {
        id: "smart-navigator",
        title: "Smart Navigator",
        category: "Web",
        featured: true,
        year: "2026",
        pitch:
          "Photo-based indoor positioning & 3D architectural digital twin platform using DINOv2 visual geometry, signboard OCR, and A* turn-by-turn routing.",
        image: "assets/images/real-campus-navigator.jpg",
        metric: "Live on Vercel",
        stack: ["TypeScript", "React", "Three.js 3D Twin", "DINOv2 Vision & OCR", "A* Routing", "Tailwind CSS"],
        liveUrl: "https://smart-navigator-vert.vercel.app/",
        githubUrl: "https://github.com/srujanem/smart-navigator",
        caseStudy: {
          problem:
            "GPS stops at the front door of large campuses and hospitals, while BLE beacons and QR stickers are expensive to install and maintain.",
          solution:
            "Built Smart Navigator, a zero-hardware indoor positioning platform that fuses DINOv2 visual geometry with signboard OCR on a single photo — launching interactive 3D glass architectural twins, street-view turn chevrons, and multi-language voice guidance.",
          role:
            "Creator & Developer — engineered the TypeScript/React + 3D Digital Twin frontend, Map Creator studio, and vision-assisted A* indoor routing pipeline, deployed live on Vercel.",
          highlights: [
            "Zero-hardware photo localization ('Snap one photo') powered by DINOv2 visual geometry & OCR",
            "Interactive 3D Glass Architectural Twin with Cyber/Day/X-Ray modes and A* route visualization",
            "Includes Map Creator & Admin Studio plus 5-language voice guidance — live at smart-navigator-vert.vercel.app"
          ]
        }
      },
      {
        id: "voice-check",
        title: "voice-check (AuthGuard)",
        category: "AI",
        featured: true,
        year: "2026",
        pitch:
          "AI voice and synthetic media detection web platform designed to distinguish AI-generated voice clones from real human voices.",
        image: "assets/images/real-voice-check.jpg",
        metric: "Live on Vercel",
        stack: ["AI/ML Prompting", "Python", "Flask", "HTML5", "CSS3", "JavaScript"],
        liveUrl: "https://voicecheck-swart.vercel.app",
        githubUrl: "https://github.com/srujanem/voice-check",
        caseStudy: {
          problem:
            "Rapid advances in synthetic voice cloning make it difficult for everyday users to verify whether an audio clip or media sample is genuinely human or AI-generated.",
          solution:
            "Built VoiceCheck (AuthGuard), a web-based forensic verification interface supporting audio drops, quick AI vs. human sample testing, and Python/Flask ML analysis endpoints.",
          role:
            "Creator & Developer — designed the responsive forensic scanner UI through AI/ML prompting, wired media analysis workflows, and deployed the live app on Vercel.",
          highlights: [
            "Drag-and-drop scanner interface with built-in AI Voice & synthetic media quick samples",
            "Clean, zero-bloat HTML/CSS/JS frontend paired with a Python/Flask backend architecture",
            "Deployed live at voicecheck-swart.vercel.app"
          ]
        }
      }
    ]
  },

  // ── 5. EDUCATION TIMELINE ──────────────────────────────────────────────────
  timeline: {
    eyebrow: "04 / FLIGHT LOG",
    heading: "Education & academic track record.",
    subheading: "Consistent academic excellence from school through Computer Science engineering.",
    items: [
      {
        type: "education",
        period: "2024 — 2028 (3rd Year)",
        role: "B.E in Computer Science & Engineering",
        organization: "Mangalore Institute of Technology and Engineering (MITE)",
        location: "CGPA: 8.54 / 10.0",
        badge: "B.E CSE",
        achievements: [
          "3rd-year undergraduate building strong foundations in Data Structures & Algorithms, DBMS/SQL, OOP in Java & C++, and Computer Vision.",
          "Built and deployed practical AI & web projects including Smart Navigator and voice-check.",
          "Won 2nd Prize in 'Creative Minds: Modeling Mathematical Concepts' on International Mathematics Day 2025."
        ]
      },
      {
        type: "education",
        period: "Pre-University (PUC / 12th)",
        role: "Pre-University Course (Science)",
        organization: "Creative PU College, Karkala",
        location: "Percentage: 93.16%",
        badge: "PUC • 93.16%",
        achievements: [
          "Graduated with distinction scoring 93.16% in the Karnataka Pre-University Board examinations.",
          "Developed strong analytical skills across Mathematics, Physics, and Computer Science."
        ]
      },
      {
        type: "education",
        period: "10th Standard (SSLC)",
        role: "Secondary School Leaving Certificate (10th State Board)",
        organization: "Jnana Bharathi Vidya Kendra, Sringeri",
        location: "Percentage: 95.36%",
        badge: "10th • 95.36%",
        achievements: [
          "Graduated with top honors scoring 95.36% in the Karnataka State Board SSLC examinations."
        ]
      }
    ]
  },

  // ── 6. ACHIEVEMENTS, CERTIFICATIONS & GITHUB ACTIVITY ──────────────────────
  achievements: {
    eyebrow: "05 / ORBITAL HONORS & TELEMETRY",
    heading: "Certifications, achievements & GitHub activity.",
    subheading: "Click 'View Credential' on my certificates to inspect the verified documents directly.",
    badges: [
      {
        title: "Computer Vision — NPTEL Elite",
        issuer: "IIT Kharagpur / SWAYAM (NPTEL)",
        date: "Jul–Oct 2026",
        icon: "sparkles",
        accent: "#7C5CFF",
        detail:
          "12-week Elite certification • Score: 60% (Assignments: 22.81/25, Proctored Exam: 36.75/75) • Roll No: NPTEL26CS158S1074200642.",
        previewImage: "assets/images/cert-nptel-cv.jpg",
        credentialUrl: "assets/certificates/nptel-computer-vision.pdf"
      },
      {
        title: "2nd Prize — Creative Minds: Modeling Mathematical Concepts",
        issuer: "MITE Dept. of Mathematics & ISTE Chapter",
        date: "Mar 2025",
        icon: "trophy",
        accent: "#00E0FF",
        detail:
          "Awarded Certificate of Excellence on International Mathematics Day 2025 at MITE, Moodabidri.",
        previewImage: "assets/images/cert-creative-minds.jpg",
        credentialUrl: "assets/images/cert-creative-minds.jpg"
      },
      {
        title: "State-Level Athlete — Long Jump",
        issuer: "State-Level Athletics Championship",
        date: "Long Jump",
        icon: "star",
        accent: "#FF6B9D",
        detail:
          "Represented and competed at the state level in Long Jump athletics, combining physical discipline, explosive focus, and competitive spirit.",
        credentialUrl: ""
      }
    ],
    codingStats: {
      github: {
        username: "srujanem",
        totalContributions: 454,
        repositories: 9,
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
      "Have an internship opportunity, project collaboration, or idea to discuss? Drop a message below — it delivers directly to srujanem222@gmail.com.",
    projectTypes: [
      "Internship Opportunity",
      "Project Collaboration",
      "AI / Web Idea",
      "General Inquiry"
    ]
  }
};

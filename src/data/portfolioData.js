export const portfolioData = {
  personalInfo: {
    name: "Shanu P",
    title: "Software Developer | Full Stack Web Developer",
    tagline: "Building high-performance, modular web applications with precision and clean code.",
    location: "Kochi, Kerala, India",
    email: "shanualr20@gmail.com",
    phone: "+91 9567711612",
    github: "https://github.com/Shanu-sp",
    linkedin: "https://www.linkedin.com/in/shanu-p-636b57303",
    repoUrl: "https://github.com/Shanu-sp/portfolio_shanu",
    profileImage: "/shanu_hero.jpg",
    formalImage: "/shanu_formal.jpg",
    resumeUrl: "/resume.pdf",
    formspreeId: "xzdnrnel" // Replace with your Formspree Form ID (e.g., "xqnqejyy")
  },
  bio: {
    heading: "Crafting High-Performance Web Applications and Modular Systems",
    summary: "Junior Full Stack Developer with hands-on experience contributing to feature-rich web applications and modules using Python, Django, React.js, FastAPI, PostgreSQL, and REST APIs.",
    description: "Proficient in modern software development workflows for codebase analysis, solution planning, implementation, debugging, and productivity optimization. Dedicated to building clean, reusable UI components and robust backend architectures."
  },
  experience: [
    {
      company: "Bheemverse Innovation Pvt. Ltd.",
      role: "Junior Full Stack Developer",
      type: "AI-Assisted Web Solutions Startup",
      period: "06/2026 – Present",
      location: "Kochi, Kerala",
      bullets: [
        "Contributing to the development and enhancement of web application modules across HR, Project Management, and Sales features.",
        "Delivering end-to-end module development using modern software development workflows from requirement analysis to testing.",
        "Developing full-stack features using Python, React.js, FastAPI, PostgreSQL, REST APIs, SQLAlchemy, and Alembic.",
        "Building reusable React components integrated with existing backend microservices following modern component-driven architecture.",
        "Collaborating in Agile teams using Git, code reviews, and iterative development to deliver scalable, maintainable code."
      ]
    },
    {
      company: "Concentrix",
      role: "Customer Support Executive - AIX",
      type: "Global Technology & Services Leader",
      period: "03/2024 – 10/2024",
      location: "Bengaluru, India",
      bullets: [
        "Handled customer issues using CRM tools, ensuring timely resolution under strict SLA deadlines.",
        "Managed high-volume queries in fast-paced environments, applying structured analytical troubleshooting.",
        "Collaborated with internal engineering teams to escalate and resolve complex platform edge cases."
      ]
    }
  ],
  projects: [
    {
      id: "wanderly",
      title: "Wanderly - Travels For You",
      category: "Frontend Web Application",
      period: "2026",
      description: "A responsive travel landing page built with Semantic HTML5, CSS3 Custom Properties, and interactive ES6+ components.",
      detailedDescription: "A modern, responsive travel landing page designed and built as a technical assignment. Implements all 7 core sections (Header/Nav, Hero, Destinations, Packages, Benefits, CTA Banner, Footer) using a clean vanilla architecture. Features a 2-in-1 destination spotlight & trip planner modal with custom date-range validation, fluid responsive design via CSS clamp(), and custom smooth scroll offsets.",
      tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design", "Form Validation", "Modal UI"],
      metrics: "100% Core Requirement Compliance",
      link: "https://github.com/Shanu-sp/Travel_website_tek",
      liveLink: "https://wanderly-travels-for-you.vercel.app"
    },
    {
      id: "docmind",
      title: "DocMind Live",
      category: "AI & Document Intelligence",
      period: "2026 – Present",
      description: "DocMind Live is a production-ready AI document reader featuring React, Django REST Framework, Google Gemini, Supabase PostgreSQL, and Google OAuth.",
      detailedDescription: "A live, production-ready AI-powered document intelligence platform built with a React frontend (live on Vercel) and an SSL-secured Django REST Framework backend (hosted on Render). It features Google OAuth sign-in for secure user authentication and uses a Supabase PostgreSQL database connected via Connection Pooler to handle high-concurrency requests. The platform enables users to upload PDF, DOCX, and TXT files, extract and analyze document content, generate AI summaries, and chat with documents via Google Gemini.",
      tags: ["React", "Django DRF", "Supabase PostgreSQL", "Google Gemini", "Google OAuth", "Vercel & Render"],
      metrics: "Live Production Platform",
      link: "https://github.com/Shanu-sp/Docmind-ai-assistant",
      liveLink: "https://docmind-ai-assistant.vercel.app"
    },
    {
      id: "shoestore",
      title: "Shoestore E-Commerce Platform",
      category: "Full-Stack Web Application",
      period: "2025",
      description: "Full-stack e-commerce app built with Django and MySQL, featuring session-based cart management, database-driven product catalogs, and secure authentication.",
      tags: ["Python", "Django", "MySQL", "JavaScript", "Bootstrap", "REST API"],
      metrics: "Session Cart & Dynamic Auth",
      link: "https://github.com/Shanu-sp"
    },
    {
      id: "personal-portfolio",
      title: "React Personal Portfolio",
      category: "Frontend & Micro-Interactions",
      period: "2026",
      description: "Ultra-dark glassmorphic portfolio featuring Dynamic Island floating navigation, 360-degree laser conic spotlight buttons, and interactive toast modals.",
      tags: ["React.js", "Vite", "Glassmorphism", "CSS Modules", "Framer Motion"],
      metrics: "Divesh Borse Aesthetic",
      link: "https://github.com/Shanu-sp/portfolio_shanu"
    },
    {
      id: "instagram-ui",
      title: "Instagram UI Architecture Clone",
      category: "Frontend UI Engineering",
      period: "2025",
      description: "Responsive user interface clone of Instagram focusing on CSS Flexbox/Grid alignment, post feed layouts, and high-fidelity component structures.",
      tags: ["HTML5", "CSS3", "Flexbox", "Responsive Design"],
      metrics: "Pixel-Focused Layout",
      link: "https://github.com/Shanu-sp"
    },
    {
      id: "air-quality-iot",
      title: "IoT Environmental Air Quality Monitor",
      category: "Hardware & IoT Analytics",
      period: "2022",
      description: "Real-time air quality monitoring system using MQ135 and MQ7 sensors for gas detection, integrated with ThingSpeak IoT platform for cloud analytics.",
      tags: ["IoT", "Sensors (MQ135/MQ7)", "ThingSpeak", "Data Visualization"],
      metrics: "Real-Time Sensor Telemetry",
      link: "https://github.com/Shanu-sp"
    }
  ],
  skills: {
    programming: ["Python", "JavaScript (ES6+)", "HTML5", "CSS3", "SQL"],
    frontend: ["React.js", "Component Architecture", "Responsive Web Design", "REST API Integration", "Bootstrap"],
    backend: ["Django", "Django REST Framework", "FastAPI", "PostgreSQL", "MySQL", "SQLAlchemy ORM", "Alembic"],
    agenticAI: ["Agentic AI Workflows", "Prompt Engineering", "AI-Assisted Debugging", "Solution Planning", "System Documentation"],
    tools: ["Git", "GitHub", "Postman", "VS Code", "Vite", "Agile / Scrum"]
  },
  education: [
    {
      degree: "BE - Electronics and Communication Engineering",
      institution: "Dhanalakshmi Srinivasan College of Engineering (Anna University)",
      period: "09/2018 – 07/2022",
      location: "Coimbatore, India"
    }
  ],
  certifications: [
    "Advanced Python Fullstack Development - IPCS Global (2024 - 2025)",
    "Automation System Engineering - IPCS Global (2023 - 2024)"
  ]
};

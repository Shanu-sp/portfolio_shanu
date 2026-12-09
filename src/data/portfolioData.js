export const portfolioData = {
  personalInfo: {
    name: "Shanu SP",
    title: "Software Developer | Full Stack Web Developer",
    tagline: "Building high-performance, modular web applications with precision and clean code.",
    location: "Kerala | Bangalore | Chennai | Hyderabad | Coimbatore | Pune | Mumbai",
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
      company: "Aditi LLC",
      role: "Software Developer",
      type: "Aditi Bizsols Platform",
      period: "08/2026 – Present",
      location: "Columbia, Maryland, USA",
      bullets: [
        "Contributed to the development and enhancement of the Aditi Bizsols platform, implementing new features and improving existing functionalities.",
        "Developed and integrated REST APIs and external third-party services to extend platform capabilities and enable seamless system communication.",
        "Built and enhanced application modules, business workflows, and reusable components to support evolving business requirements.",
        "Implemented frontend and backend enhancements, ensuring reliable integration between application components and backend services.",
        "Analysed requirements, debugged issues, and delivered feature improvements focused on application functionality, maintainability, and performance."
      ]
    },
    {
      company: "Bheemverse Innovation Pvt. Ltd.",
      role: "Junior Full Stack Developer",
      type: "AI-Assisted Web Solutions Startup",
      period: "06/2026 – 08/2026",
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
      company: "IPCS Global",
      role: "Python Full Stack Trainee",
      type: "Advanced Python Full Stack Development Training",
      period: "6 Months (2024 – 2025)",
      location: "Perinthalmanna, Kerala",
      bullets: [
        "Completed 6 months of structured training in Advanced Python Full Stack Development, covering frontend and backend development.",
        "Gained practical knowledge of Python, Object-Oriented Programming, Django, React.js, and database integration.",
        "Developed hands-on experience building web application features and integrating frontend interfaces with backend services.",
        "Practised REST API development, application architecture, debugging, and full-stack development workflows."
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
      id: "califnco-purewater",
      title: "Califnco PureWater – E-Commerce Ecosystem",
      category: "E-Commerce & AI Automation",
      period: "2026",
      description: "Complete water purifier e-commerce ecosystem featuring a React Native (Expo) mobile app, React/Vite Firebase admin dashboard, Cashfree payments, and Make.com AI Instagram automation.",
      detailedDescription: "Developed a complete water purifier e-commerce ecosystem consisting of a React Native mobile application, a web-based admin dashboard, and an AI-powered social media automation workflow. Built the mobile application using React Native (Expo) and TypeScript, supporting Customer and Dealer experiences with role-based access, 50+ products, wholesale pricing, bulk ordering, shopping cart, checkout, and order management. Developed a React and Vite-based admin dashboard integrated with Firebase Authentication and Cloud Firestore for dealer approval, order management, and real-time data synchronization. Integrated Cashfree Sandbox for test payments, Cloudinary for product image hosting, and OpenStreetMap with Nominatim for map-based address selection. Engineered a scheduled AI-powered Instagram automation workflow using Make.com and Cloudflare Workers AI to generate product images, captions, and hashtags and automatically publish content to the @califncoaquapure Instagram Business account.",
      tags: ["React Native", "Expo", "TypeScript", "React", "Vite", "Firebase Authentication", "Cloud Firestore", "Vercel APIs", "Cashfree Sandbox", "Cloudinary", "OpenStreetMap", "Nominatim", "Make.com", "Cloudflare Workers AI", "Instagram Graph API"],
      metrics: "End-to-End Mobile Commerce & AI Automation Platform",
      link: "https://github.com/Shanu-sp/califnco-water-purifier",
      liveLink: "https://admin-sigma-six-8ohujn3yn2.vercel.app",
      additionalLinks: [
        {
          label: "Android APK",
          url: "https://drive.google.com/file/d/1abxD__4Po8sJbXn5nqYnDDbRlaMDFiVO/view?usp=drivesdk"
        },
        {
          label: "Instagram",
          url: "https://www.instagram.com/califncoaquapure/"
        }
      ]
    },
    {
      id: "docmind",
      title: "DocMind – Advanced RAG-Powered Document Intelligence Platform",
      category: "AI & Document Intelligence",
      period: "2026 – Present",
      description: "AI-powered document intelligence platform with a Retrieval-Augmented Generation (RAG) architecture using React, Django REST Framework, Supabase PostgreSQL (pgvector + HNSW), and Google Gemini.",
      detailedDescription: "DocMind is an AI-powered document intelligence platform enhanced with an advanced Retrieval-Augmented Generation (RAG) architecture. Built using React and Django REST Framework, the platform enables users to upload PDF, DOCX, and TXT documents, extract and process content, generate AI summaries, and interact with documents through context-aware AI conversations. Implemented a RAG pipeline featuring recursive semantic text chunking with page-level provenance, 768-dimensional embedding generation via Google Gemini (gemini-embedding-001), vector indexing in Supabase PostgreSQL using pgvector with HNSW cosine similarity indexing, conversational query condensation, and context-grounded response generation with source citations via Google Gemini. The platform uses Supabase PostgreSQL for persistent data storage and Google OAuth for authentication, with the frontend and backend deployed through Vercel and Render.",
      tags: ["React", "Django REST Framework", "Python", "Supabase PostgreSQL", "pgvector", "HNSW Index", "Retrieval-Augmented Generation (RAG)", "Vector Embeddings", "Semantic Search", "Google Gemini", "Google OAuth", "Vercel", "Render"],
      metrics: "Advanced Retrieval-Augmented Generation Architecture",
      link: "https://github.com/Shanu-sp/Docmind-ai-assistant",
      liveLink: "https://docmind-ai-assistant.vercel.app"
    },
    {
      id: "shoestore",
      title: "Shoestore E-Commerce Platform",
      category: "Full-Stack Web Application",
      period: "2025 – 2026",
      description: "Full-stack branded footwear e-commerce platform built with modular Django MVT, atomic order checkout, email OTP auth, and a Light/Dark UI.",
      detailedDescription: "Full-stack branded footwear e-commerce platform built with modular Django MVT architecture, featuring a service-layer session cart with size/stock validation, atomic order checkout (select_for_update), dynamic offers & promo coupons, hardened email OTP auth, customized Django Admin, and a Light/Dark theme engine with progressive async catalog loading.",
      tags: ["Python", "Django", "SQLite", "HTML5 / CSS3", "JavaScript (ES6 + Fetch)", "Bootstrap 5", "django-allauth"],
      metrics: "Modular Django MVT, Atomic Checkout & Light/Dark UI",
      link: "https://github.com/Shanu-sp"
    },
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

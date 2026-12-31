// All site content lives here. Edit this file to update the portfolio.

const GH = "https://github.com/iMuhammadAbdullahAwan";

// Where the site will live. Set NEXT_PUBLIC_SITE_URL when you deploy
// (e.g. https://your-domain.com) so search engines get the right links.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://imuhammadabdullahawan.github.io").replace(/\/$/, "");

export const profile = {
  name: "Muhammad Abdullah Awan",
  shortName: "Abdullah",
  initials: "MA",
  roles: [
    "Backend Engineer",
    "Full-Stack Developer",
    "AI / ML Engineer",
    "Laravel & CI4 Developer",
  ],
  tagline: "Software Engineer | Backend & AI/ML",
  intro:
    "Software engineer from Azad Kashmir, Pakistan, with over a year of professional backend experience. I build secure, scalable systems with PHP, Laravel, CodeIgniter 4 and Python, and bring AI into real products.",
  quote: "I'm not defined by my stack. I'm defined by the problems I choose to solve.",
  location: "Muzaffarabad, Azad Jammu & Kashmir, Pakistan",
  city: "Muzaffarabad",
  region: "Azad Jammu & Kashmir",
  country: "Pakistan",
  about: [
    "I'm a Software Engineering graduate (UAJK, 2026) with over a year of professional backend engineering. I build REST APIs, authentication and role-based access control, and database-driven systems in PHP (CodeIgniter 4, Laravel) and Python, and I ship the React and Next.js interfaces on top of them.",
    "I hold three IBM Professional Certificates in AI Engineering, Generative AI Engineering and AI Development, and I co-authored an NLP study on Roman Urdu-to-Urdu script conversion, accepted by Global Scientific Journal in 2026.",
    "I want to apply machine learning, NLP and generative AI to intelligent software, with a special interest in healthcare technology. I also run LLMs on my own Linux server with Ollama.",
  ],
  facts: [
    { label: "Based in", value: "Muzaffarabad, AJK" },
    { label: "Experience", value: "1+ year backend, full-time" },
    { label: "Degree", value: "BS Software Engineering · CGPA 3.49" },
    { label: "Certified", value: "3 IBM AI Professional Certificates" },
  ],
  languages: ["Urdu (native)", "Hindko / Pahari (native)", "English (professional)", "Arabic (learning)"],
  // Leave a field empty ("") to hide it.
  contact: {
    whatsapp: "923160865324", // international format, no + or spaces
    whatsappDisplay: "+92 316 0865324",
    whatsappMessage: "Hi Abdullah, I found you through your portfolio website and I would like to get in touch.",
    email: "",
    linkedin: "https://www.linkedin.com/in/muhammad-abdullah-awan",
    github: GH,
    x: "https://x.com/IAmAbdullahAwan",
  },
  resumeUrl: "", // e.g. "/resume.pdf" after adding the file to /public
};

export const whatsappLink = (message: string = profile.contact.whatsappMessage) =>
  `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const skillGroups = [
  {
    title: "Backend",
    icon: "server",
    items: ["PHP", "CodeIgniter 4", "Laravel", "Python", "FastAPI", "Django", "Node.js", "REST APIs", "MVC", "JWT", "RBAC", "WebSockets"],
  },
  {
    title: "Frontend",
    icon: "layout",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Alpine.js", "WordPress", "HTML5", "CSS3"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["MySQL", "MariaDB", "PostgreSQL", "SQLite", "MongoDB", "Relational design", "Query optimization"],
  },
  {
    title: "ML & Deep Learning",
    icon: "brain",
    items: ["TensorFlow", "Keras", "PyTorch", "scikit-learn", "Neural networks", "Model evaluation", "Computer Vision"],
  },
  {
    title: "Generative AI & NLP",
    icon: "sparkles",
    items: ["LLMs", "Transformers", "RAG", "LangChain", "Embeddings", "Prompt engineering", "Transliteration", "Ollama"],
  },
  {
    title: "Tools & DevOps",
    icon: "cloud",
    items: ["Git & GitHub", "Postman", "Linux servers", "Docker", "cPanel", "IONOS", "Vercel", "Netlify"],
  },
] as const;

export const marquee = [
  "CodeIgniter 4", "Laravel", "FastAPI", "Django", "Next.js", "React", "TypeScript",
  "Tailwind CSS", "PostgreSQL", "MySQL", "Python", "PHP", "LangChain", "HuggingFace",
  "PyTorch", "TensorFlow", "scikit-learn", "Docker", "REST APIs", "JWT", "MongoDB", "Ollama",
];

export const services = [
  {
    title: "Backend Engineering",
    icon: "server",
    text: "Secure, well-structured APIs and services with clean data models, authentication, role-based access and solid logging.",
  },
  {
    title: "Full-Stack Web Apps",
    icon: "layers",
    text: "End-to-end products with Laravel, CodeIgniter 4, FastAPI or Django on the back and React or Next.js on the front.",
  },
  {
    title: "AI Integration",
    icon: "sparkles",
    text: "LLM, NLP and computer vision features added to web apps using OpenAI, HuggingFace, LangChain and self-hosted models.",
  },
  {
    title: "Frontend Engineering",
    icon: "layout",
    text: "Responsive, fast interfaces with React, Next.js and Tailwind CSS that feel polished on every screen size.",
  },
  {
    title: "Cloud & Deployment",
    icon: "cloud",
    text: "Git workflows, Docker, CI/CD and deployment to Linux servers, Vercel, Netlify and Railway.",
  },
] as const;

export const experience = [
  {
    role: "Junior Backend Developer (Full-time)",
    company: "CodeXentric",
    period: "Sep 2025 – Oct 2026",
    place: "On-site",
    points: [
      "Developed backend modules with PHP, CodeIgniter 4, MVC architecture and MySQL.",
      "Built client and project management, quotation, invoicing, payment and collaboration features.",
      "Implemented authentication, role-based access control, notifications and third-party integrations.",
      "Worked with frontend developers to integrate backend services and APIs.",
    ],
    tags: ["CodeIgniter 4", "PHP", "MySQL", "RBAC", "REST"],
  },
  {
    role: "Web Developer Intern",
    company: "CodeXentric",
    period: "Jul 2025 – Sep 2025",
    place: "On-site",
    points: [
      "Worked across frontend and backend with React.js, PHP and CodeIgniter 4.",
      "Built interface components, connected them to backend APIs, and helped with debugging and testing.",
    ],
    tags: ["React", "PHP", "CodeIgniter 4"],
  },
  {
    role: "Frontend Developer Intern",
    company: "AuseDev",
    period: "Dec 2024 – Mar 2025",
    place: "",
    points: [
      "Built responsive interfaces and reusable components with React.js, Next.js, JavaScript, HTML5 and CSS3.",
      "Customized website themes on a no-code platform.",
    ],
    tags: ["React", "Next.js", "JavaScript"],
  },
  {
    role: "Web Developer (Part-time)",
    company: "Roomy, early-stage startup",
    period: "May 2024 – Aug 2024",
    place: "Muzaffarabad",
    points: [
      "Contributed to technology evaluation, product planning and solution validation.",
      "Explained technical possibilities and limits to non-technical teammates.",
    ],
    tags: ["Product planning", "Web"],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "2024 – Present",
    place: "Remote",
    points: [
      "Built and deployed client websites and custom WordPress themes for businesses in KSA and the UAE.",
      "Building I Love Developer Tools, a Laravel platform of client-side developer utilities.",
    ],
    tags: ["Laravel", "WordPress", "Tailwind", "Hosting"],
  },
];

export type ProjectCategory = "Backend" | "Full-Stack" | "AI / Research" | "Frontend" | "Freelance";

export const projects: {
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  highlights?: string[];
  featured?: boolean;
  github?: string;
  live?: string;
  year?: string;
  accent: string; // tailwind gradient classes
}[] = [
  {
    title: "HealthSphere",
    description:
      "Final-year project: a healthcare app. I built the backend APIs and application logic serving its mobile client, with JWT authentication, and handled deployment and hosting.",
    category: "Backend",
    tags: ["CodeIgniter 4", "PHP", "MySQL", "JWT", "IONOS"],
    highlights: ["JWT auth with mobile token handling", "Deployed and hosted on IONOS"],
    featured: true,
    year: "2025 – 2026",
    github: `${GH}/healthsphere-backend`,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "Easy-OBE",
    description:
      "Backend APIs for a multi-institution Outcome-Based Education platform: programs, courses, semesters, enrollments, CLO/PLO mapping, assessments, rubrics, results and GPA/CGPA calculation.",
    category: "Backend",
    tags: ["CodeIgniter 4", "JWT", "RBAC", "MySQL", "React/Vite"],
    highlights: ["Custom JWT auth & dynamic RBAC with data scoping", "Audit and error logging", "Reusable search, filter, sort & pagination"],
    featured: true,
    year: "2026",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "ClientRamp",
    description:
      "Multi-domain agency management SaaS for clients, projects, quotations, invoices and payments, with AI task generation and configurable AI providers.",
    category: "Full-Stack",
    tags: ["CodeIgniter 4", "MySQL", "React", "AI / LLMs"],
    highlights: ["AI task generation", "Configurable AI provider integration"],
    featured: true,
    accent: "from-cyan-500 to-blue-500",
  },
  {
    title: "DiveWell",
    description:
      "Backend APIs for a diving talent assessment platform: athlete assessment workflows, station scoring, norm tables, coach evaluations and PDF certificates.",
    category: "Backend",
    tags: ["CodeIgniter 4", "MySQL", "TCPDF", "REST API"],
    highlights: ["Scoring engine with norm tables", "Generated PDF certificates"],
    featured: true,
    accent: "from-sky-500 to-indigo-500",
  },
  {
    title: "I Love Developer Tools",
    description:
      "A platform of fast, privacy-first developer utilities (JSON formatter, validator and minifier, encoders, generators) that run fully in the browser, built as a modular Laravel monolith.",
    category: "Full-Stack",
    tags: ["Laravel", "Alpine.js", "Tailwind 4", "Vite"],
    highlights: ["100% client-side tools", "Tool registry & versioning"],
    featured: true,
    year: "2026",
    live: "https://ilovedevelopertools.se-batch-2022.com",
    accent: "from-pink-500 to-rose-500",
  },
  {
    title: "Roman Urdu → Urdu Script Conversion",
    description:
      "Co-authored computational study evaluating approaches to convert Roman Urdu text into Urdu script, an applied multilingual transliteration problem. Accepted by Global Scientific Journal (2026).",
    category: "AI / Research",
    tags: ["NLP", "Python", "Transliteration", "Research"],
    featured: true,
    year: "2026",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    title: "Shopping MMT",
    description:
      "Business management system for inventory, sales, returns, expenses and servicing, with five permission-based roles, auto-synced customer balances and PDF invoices.",
    category: "Full-Stack",
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
    highlights: ["5 role-based user types", "Auto-synced balances & stock"],
    featured: true,
    github: `${GH}/shoppingmmt`,
    accent: "from-teal-500 to-cyan-500",
  },
  {
    title: "Nest",
    description:
      "Short-term rental platform, similar to Airbnb, connecting property owners with travelers renting apartments, houses, villas and unique spaces.",
    category: "Full-Stack",
    tags: ["MERN", "React", "Express", "MongoDB"],
    featured: true,
    github: `${GH}/Nest`,
    accent: "from-orange-500 to-red-500",
  },
  {
    title: "SaveIt",
    description: "Backend for organizing files, folders and client projects, with move, trash and restore.",
    category: "Backend",
    tags: ["CodeIgniter 4", "PHP", "MVC"],
    accent: "from-amber-500 to-orange-500",
  },
  {
    title: "Travel Itinerary Generator",
    description: "Tourism app that produces downloadable PDF travel itineraries.",
    category: "Backend",
    tags: ["CodeIgniter 4", "PHP", "PDF"],
    accent: "from-sky-500 to-cyan-500",
  },
  {
    title: "Future United",
    description: "WordPress portfolio site for a construction company in Saudi Arabia.",
    category: "Freelance",
    tags: ["WordPress"],
    live: "https://www.future-united.com",
    year: "2024",
    accent: "from-slate-500 to-zinc-500",
  },
  {
    title: "HomeMaintenance.ae",
    description: "Frontend and a custom WordPress theme for a home maintenance service in the UAE.",
    category: "Freelance",
    tags: ["WordPress", "Custom theme"],
    live: "https://homemaintenance.ae",
    year: "2024",
    accent: "from-sky-500 to-cyan-500",
  },
  {
    title: "Atifinity",
    description: "Custom WordPress theme, hosting and deployment.",
    category: "Freelance",
    tags: ["WordPress", "Hosting"],
    live: "https://atifinity.com",
    year: "2024",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "UniLearn",
    description: "Learning management app with outcomes management, assessment tools and student tracking.",
    category: "Frontend",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    github: `${GH}/unilearn`,
    accent: "from-blue-500 to-indigo-500",
  },
  {
    title: "Expense Tracker",
    description: "React app to record and manage expenses with validated forms.",
    category: "Frontend",
    tags: ["React", "TypeScript", "Zod"],
    github: `${GH}/Expanse-Tracker-`,
    live: "https://expansestrackers.netlify.app/",
    accent: "from-yellow-500 to-amber-500",
  },
  {
    title: "Realtor Clone",
    description: "Real estate listing platform with authentication and a realtime database.",
    category: "Frontend",
    tags: ["React", "Firebase", "Tailwind"],
    github: `${GH}/realtor-react-clone`,
    live: "https://realtor-clone-react.netlify.app/",
    accent: "from-lime-500 to-green-500",
  },
];

export const education = [
  {
    degree: "BS Software Engineering",
    school: "University of Azad Jammu & Kashmir (UAJK)",
    period: "2022 – 2026",
    note: "CGPA 3.49 / 4.00. Coursework: Machine Learning, NLP, Computer Vision, Data Structures, Database Systems, Software Architecture, Cloud Computing, Information Security.",
  },
  {
    degree: "HSSC, Pre-Engineering",
    school: "Paramount School and Model Science College, Chellah",
    period: "2020 – 2022",
    note: "AJK BISE Mirpur · 977 / 1100 (88.82%)",
  },
  {
    degree: "SSC, Science",
    school: "Paramount School and Model Science College, Chellah",
    period: "2018 – 2020",
    note: "AJK BISE Mirpur · 894 / 1100 (81.27%)",
  },
];

export const certifications = [
  { title: "IBM AI Developer Professional Certificate", issuer: "IBM · Coursera", date: "Jun 2025", href: "https://coursera.org/verify/professional-cert/WK7OQ6KK42P0" },
  { title: "IBM Generative AI Engineering Professional Certificate", issuer: "IBM · Coursera", date: "May 2025", href: "https://coursera.org/verify/professional-cert/4CBV4OAVAK7N" },
  { title: "IBM AI Engineering Professional Certificate", issuer: "IBM · Coursera", date: "Mar 2025", href: "https://coursera.org/verify/professional-cert/5WAJ8JTVX8P7" },
  { title: "Laravel From Scratch", issuer: "Packt · Coursera", date: "Aug 2026", href: "https://coursera.org/verify/OVQLZNCM0EZA" },
  { title: "How to Write a Research Paper", issuer: "HEC Pakistan · Coursera", date: "Feb 2025", href: "https://coursera.org/verify/ZTNQBP3DMD7S" },
];

export const awards = [
  { title: "State Talent Scholarship, Azad Jammu & Kashmir", issuer: "Government of AJK · PKR 35,000", date: "Sep 2026" },
  { title: "Prime Minister's Laptop Scheme", issuer: "Government of Pakistan · merit-based on 5th & 6th semester results", date: "2025" },
];

export const research = [
  {
    title: "Roman Urdu-to-Urdu Script Conversion System",
    kind: "Co-authored with Engr. Ghulam Rabbani Butt (UAJK) · Accepted, Global Scientific Journal, 2026",
  },
  { title: "Machine Learning, NLP & Computer Vision", kind: "Kaggle projects and course notebooks", href: `${GH}/Machine-Learning-SE-3105` },
];

export const researchInterests = [
  "Machine Learning", "Deep Learning", "NLP", "Generative AI & LLMs", "RAG", "Computer Vision", "Vision-Language Models", "Robotics & Embodied AI",
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

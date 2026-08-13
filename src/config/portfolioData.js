// Portfolio Data Configuration Module
// Customized specifically for Sandeep Raina
import sandeepPhoto from '../assets/sandeep_photo.jpg';

export const portfolioData = {
  profile: {
    name: "Sandeep Raina",
    title: "Full-Stack Developer & SOC Security Enthusiast",
    typingRoles: [
      "Full-Stack Developer (MERN / Next.js) ⚡",
      "TypeScript & GraphQL Architect 🚀",
      "Security & SOC Operations Fundamentals 🛡️",
      "RESTful API & Auth Specialist 🔑"
    ],
    bio: "Full-Stack Developer skilled in the MERN stack, Next.js, and TypeScript, with experience building secure REST/GraphQL APIs and JWT authentication. Building strong foundations in SOC operations (log analysis, network fundamentals, and SIEM tools) to apply secure-coding practices to modern web applications and SOC Analyst L1 roles.",
    photoUrl: sandeepPhoto,
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    email: "sandeep.rainakvs0405@gmail.com",
    phone: "+91-6006462360",
    location: "Pune / Jammu, India",
    status: "Open to Full-Stack & SOC L1 Roles",
    resumeUrl: "#"
  },

  stats: [
    { label: "B.Tech Engineering", value: "2025", icon: "Award" },
    { label: "Full-Stack Projects", value: "5+", icon: "Code2" },
    { label: "Github & Commits", value: "100%", icon: "GitCommit" },
    { label: "Certifications", value: "2", icon: "Users" }
  ],

  skillCategories: [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend & UI" },
    { id: "backend", label: "Backend & APIs" },
    { id: "security", label: "Security & SOC" },
    { id: "tools", label: "Tools & DB" }
  ],

  skills: [
    { name: "React.js & Next.js", level: 92, category: "frontend", icon: "Atom" },
    { name: "TypeScript & JavaScript", level: 90, category: "frontend", icon: "FileCode2" },
    { name: "Tailwind CSS & Chakra UI", level: 92, category: "frontend", icon: "Palette" },
    { name: "Redux & State Management", level: 85, category: "frontend", icon: "Layers" },
    { name: "Node.js & Express.js", level: 88, category: "backend", icon: "Server" },
    { name: "GraphQL & REST APIs", level: 88, category: "backend", icon: "Network" },
    { name: "JWT Auth & bcrypt", level: 90, category: "backend", icon: "Code" },
    { name: "MongoDB & Mongoose", level: 88, category: "tools", icon: "Database" },
    { name: "Java & MySQL", level: 82, category: "backend", icon: "Code" },
    { name: "SIEM Basics (Wazuh/ELK)", level: 80, category: "security", icon: "Zap" },
    { name: "Wireshark & Nmap", level: 82, category: "security", icon: "Network" },
    { name: "OWASP Top 10 & Log Analysis", level: 85, category: "security", icon: "Zap" },
    { name: "Git, GitHub & VS Code", level: 92, category: "tools", icon: "GitBranch" },
    { name: "Postman, Vercel & Render", level: 88, category: "tools", icon: "Container" }
  ],

  projectCategories: ["All", "Full Stack", "MERN", "Next.js & GraphQL"],

  projects: [
    {
      id: 1,
      title: "Project Management System (B2B)",
      category: "Next.js & GraphQL",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      description: "Full-stack B2B project management application featuring Role-Based Access Control (RBAC) for Admin & Employee roles, persistent user sessions, and interactive dashboards.",
      tags: ["Next.js", "TypeScript", "GraphQL", "MongoDB", "Express.js", "Chakra UI", "Tailwind CSS"],
      githubLink: "https://github.com",
      demoLink: "https://example.com",
      highlights: [
        "Role-Based Access Control (RBAC) for Admin & Employee access.",
        "Secure bcrypt authentication & environment-based admin validation.",
        "MongoDB schemas with Mongoose and GraphQL API workflows for project & employee updates."
      ]
    },
    {
      id: 2,
      title: "Expense Tracker with Data Visualization",
      category: "MERN",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
      description: "Secure full-stack expense tracking web application leveraging MERN stack with RESTful CRUD endpoints and interactive spending visualization.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Recharts", "JWT"],
      githubLink: "https://github.com",
      demoLink: "https://example.com",
      highlights: [
        "JWT authentication & bcrypt password hashing for secure authorization.",
        "RESTful CRUD APIs with search and category filtering.",
        "Interactive Recharts dashboard visualizing expense trends."
      ]
    }
  ],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "Drittle Tech",
      period: "March 2024 – April 2024",
      location: "Remote",
      description: "Engineered responsive UI components for a Doctor Appointment Booking System using React.js in an Agile developer workflow.",
      achievements: [
        "Developed modular, reusable UI components reducing code duplication.",
        "Enhanced mobile and desktop responsiveness via component-based architecture.",
        "Optimized React render performance to cut page render time.",
        "Collaborated with dev team in Agile sprints to deliver features on schedule."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Engineering",
      institution: "AISSMS IOIT, Pune",
      period: "2021 – 2025",
      details: "Focusing on Full-Stack Web Development, Data Structures & Algorithms, Network Fundamentals, and Software Engineering."
    },
    {
      degree: "Class XII, CBSE",
      institution: "Kendriya Vidyalaya Bantalab, Jammu",
      period: "2020 – 2021",
      details: "Completed Higher Secondary Education with focus on Physics, Chemistry, and Mathematics."
    }
  ],

  certifications: [
    {
      title: "Alpha DSA with Java",
      issuer: "Apna College",
      description: "In-depth Data Structures & Algorithms training in Java covering Arrays, Linked Lists, Trees, Graphs, and Dynamic Programming."
    },
    {
      title: "React Development Course",
      issuer: "Udemy",
      description: "Mastery of modern React.js, Hooks, State Management, Component Lifecycle, and Responsive UI Design."
    }
  ],

  testimonials: [
    {
      quote: "Sandeep demonstrated great dedication, fast learning agility, and clean code practices during his internship on our React frontend app.",
      author: "Drittle Tech Lead",
      title: "Engineering Team",
      avatar: sandeepPhoto
    }
  ]
};

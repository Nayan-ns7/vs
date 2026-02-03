import React from 'react';
import { Code2, Database, Layout, Palette, Server, Smartphone } from 'lucide-react';
import { Experience, Project, Skill } from './types';

export const RESUME_DATA = `
Name: Vishwas Sharma
Role: Senior Full Stack Web Developer
Experience: 5+ years
Location: San Francisco, CA (Open to Remote)
Summary: Passionate developer specializing in React, Node.js, and AI integration. I build scalable, user-centric web applications with a focus on performance and aesthetics.

Skills:
- Frontend: React, TypeScript, Tailwind CSS, Next.js, Framer Motion
- Backend: Node.js, Express, Python, PostgreSQL, MongoDB
- AI/ML: Google Gemini API, OpenAI API, LangChain
- Tools: Docker, AWS, Git, Figma

Experience:
1. Senior Frontend Engineer at TechFlow Solutions (2022-Present)
   - Led migration of legacy dashboard to Next.js, improving load times by 40%.
   - Mentored 3 junior developers.
   - Integrated AI-powered analytics features.

2. Web Developer at Creative Pulse (2020-2022)
   - Developed 15+ client websites using React and Shopify.
   - Implemented CI/CD pipelines reducing deployment time by 50%.

3. Junior Developer at StartUp Inc (2018-2020)
   - Assisted in building RESTful APIs.
   - Created responsive UI components.

Projects:
1. "Nebula Chat" - Real-time AI chat application.
2. "EcoTrack" - Sustainability monitoring dashboard.
3. "DevFolio" - Open source portfolio template.

Contact:
Email: vishwas.sharma@example.com
LinkedIn: linkedin.com/in/vishwas-sharma
GitHub: github.com/vishwas-sharma
`;

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Nebula AI Chat",
    description: "A real-time chat application integrating Google Gemini for intelligent conversations and code assistance.",
    tags: ["React", "Gemini API", "Tailwind", "Node.js"],
    image: "https://picsum.photos/800/600?random=1",
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "EcoTrack Dashboard",
    description: "Sustainability monitoring platform helping companies track and reduce their carbon footprint with data visualization.",
    tags: ["TypeScript", "D3.js", "Supabase"],
    image: "https://picsum.photos/800/600?random=2",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "CryptoVault",
    description: "Secure cryptocurrency portfolio tracker with real-time market data updates and biometric authentication.",
    tags: ["React Native", "Firebase", "Redux"],
    image: "https://picsum.photos/800/600?random=3",
    link: "#",
    github: "#"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "TechFlow Solutions",
    period: "2022 - Present",
    description: [
      "Architected the main client-facing dashboard using Next.js and React Query.",
      "Reduced bundle size by 35% through code splitting and tree shaking optimizations.",
      "Implemented a comprehensive design system used across 4 different products."
    ]
  },
  {
    id: 2,
    role: "Web Developer",
    company: "Creative Pulse",
    period: "2020 - 2022",
    description: [
      "Collaborated with designers to translate Figma mockups into pixel-perfect code.",
      "Built custom e-commerce solutions using Shopify and Headless CMS.",
      "Optimized SEO performance, resulting in a 25% increase in organic traffic."
    ]
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "StartUp Inc",
    period: "2018 - 2020",
    description: [
      "Maintained legacy codebases and fixed critical production bugs.",
      "Participated in daily stand-ups and agile sprint planning sessions.",
      "Developed internal tools to automate manual data entry tasks."
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", icon: <Code2 className="w-6 h-6" />, level: 95 },
  { name: "TypeScript", icon: <Layout className="w-6 h-6" />, level: 90 },
  { name: "Node.js", icon: <Server className="w-6 h-6" />, level: 85 },
  { name: "UI/UX Design", icon: <Palette className="w-6 h-6" />, level: 80 },
  { name: "Database Design", icon: <Database className="w-6 h-6" />, level: 75 },
  { name: "Mobile Dev", icon: <Smartphone className="w-6 h-6" />, level: 70 },
];

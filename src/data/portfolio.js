export const personalInfo = {
  name: 'Rajat Yadav',
  title: 'Full Stack Developer',
  email: 'rajaty2930@gmail.com',
  phone: '+91-9837837902',
  location: 'Greater Noida, Uttar Pradesh, India',
  linkedin: 'https://www.linkedin.com/in/rajatydv2930',
  instagram: 'https://www.instagram.com/r.ajat_ydv/',
  github: 'https://github.com/rajatydv001',
  resume: '/Rajat_resume.pdf',
  resumeFilename: 'Rajat_Yadav_Full_Stack_Developer_Resume.pdf',
};

export const resumeOptimizer = {
  title: 'AI Resume Optimizer',
  demoLink: 'https://ai-resume-optimizer-hazel.vercel.app/',
  summary: 'An AI-assisted workflow for comparing a resume against a job description, reviewing ATS feedback, and exporting revisions.',
  implementation: 'I used OpenRouter for model access, Next.js for the application, and Prisma with PostgreSQL to store resume versions and analysis history.',
};

export const currentProject = {
  title: 'DineFlow',
  status: 'Currently building',
  summary: 'I’m building a QR ordering platform for restaurants. Guests will be able to scan a code at their table to browse the menu and place an order.',
  scope: 'The restaurant workflow covers the kitchen order queue, table management, and billing.',
  githubLink: 'https://github.com/rajatydv001/DineFlow',
};

export const projects = [
  {
    id: 1,
    title: 'AI Spend Audit',
    category: 'Full-stack SaaS',
    image: 'ai-spend-audit',
    story: 'A workspace for teams to audit AI spending, explore analytics, and export PDF reports.',
    implementation: 'I designed the PostgreSQL schema and REST APIs, implemented team accounts and role-based access, and integrated Stripe subscriptions and OpenAI recommendations.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth.js', 'Stripe', 'OpenAI API'],
    demoLink: 'https://ai-spend-audit-rouge.vercel.app',
    githubLink: 'https://github.com/rajatydv001/ai-spend-audit',
  },
  {
    id: 8,
    title: 'Mall of America',
    category: 'Interactive sales presentation',
    image: 'mall-of-america',
    story: 'A responsive, single-page sales presentation with scroll-driven animation and section transitions.',
    implementation: 'I built the presentation as a series of reusable components using Next.js, Framer Motion, GSAP, and Lenis.',
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'GSAP', 'Lenis'],
    demoLink: 'https://frontend-wine-chi-26.vercel.app',
    githubLink: 'https://github.com/rajatydv001/mall-of-america-sales-deck',
  },
  {
    id: 3,
    title: 'NectarNest',
    category: 'E-commerce storefront',
    image: 'nectar-nest',
    story: 'A responsive storefront with product browsing, filters, product details, and cart management.',
    implementation: 'I built reusable React components, connected the storefront to REST APIs, and improved its SEO.',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    demoLink: 'https://nectar-nest-gray.vercel.app/',
    githubLink: 'https://github.com/rajatydv001/nectar-nest',
  },
  {
    id: 2,
    title: 'LeadFlow Pro',
    category: 'Lead enrichment workflow',
    image: 'leadflow-pro',
    story: 'A lead intake workflow that combines company data lookup and web research into a branded PDF report.',
    implementation: 'I developed the workflow with Python, Flask, React, and the Clearbit API.',
    techStack: ['Python', 'Flask', 'React', 'Clearbit API'],
    demoLink: 'https://leadflow-pro-orpin.vercel.app',
    githubLink: 'https://github.com/rajatydv001/leadflow-pro',
  },
  {
    id: 7,
    title: 'Customer Churn Prediction',
    category: 'Business analytics',
    image: 'customer-churn',
    story: 'Customer churn analysis focused on what drives churn and how retention trends change.',
    techStack: [],
    githubLink: 'https://github.com/rajatydv001/Churn_Prediction_Project',
  },
];

export const experience = [
  {
    company: 'SDLC Corp',
    role: 'Full Stack Developer',
    location: 'Noida, India',
    period: 'Jan 2025 – Present',
    startDate: '2025-01-01',
    highlights: [
      'Translated Figma designs into responsive e-commerce and CRM interfaces using React.js, Next.js, TypeScript, and Tailwind CSS.',
      'Built 15+ reusable components, including tables, forms, modals, and dashboard widgets, contributing to approximately 30% faster new-page development.',
      'Integrated 20+ REST API endpoints with validation, pagination, centralized error handling, and client-side caching.',
      'Implemented authentication, protected routes, role-based access, and state management with Redux Toolkit, Context API, and custom hooks.',
      'Applied code splitting, lazy loading, image optimization, and memoization, and worked with testing, CI/CD, and Vercel deployment.',
    ],
  },
  {
    company: 'Stanza Living',
    role: 'Business Analyst Intern',
    location: 'Greater Noida, India',
    period: 'Jun 2023 – Dec 2023',
    highlights: [
      'Analyzed customer churn, supply and demand trends, and business KPIs using SQL and Advanced Excel.',
      'Built dashboards to identify churn drivers and retention trends, and presented findings to cross-functional stakeholders.',
    ],
  },
];

export const education = [
  { degree: 'MBA – Business Analytics', period: '2023 – 2025', detail: 'CGPA 6.73/10' },
  { degree: 'BBA – Marketing', period: '2020 – 2023' },
];

export const stackCategories = [
  { title: 'Frontend', items: 'React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Redux Toolkit, Context API, Hooks, App Router, SSR, SSG, ISR' },
  { title: 'Backend and data', items: 'Node.js, Express.js, Python, Flask, REST APIs, SQL, PostgreSQL, MongoDB, Prisma, NextAuth.js, JWT, OAuth, RBAC' },
  { title: 'AI engineering', items: 'Claude Code, MCP toolchains, agent-driven development, context engineering, OpenAI API, AI recommendations' },
  { title: 'Payments', items: 'Stripe API, subscriptions, webhooks' },
  { title: 'Engineering', items: 'API design, HLD and LLD fundamentals, scalability, caching, rate limiting, SOLID' },
  { title: 'Testing and delivery', items: 'Jest, React Testing Library, Postman, Git, GitHub, Vite, ESLint, CI/CD, Vercel, Agile/Scrum' },
];

export const certificates = [
  {
    title: 'Full Stack Developer Course',
    description: 'Learned how front-end interfaces and back-end services work together in a web application.',
    issuer: 'Simplilearn SkillUp',
    category: 'Full Stack Development',
    credentialId: '10691420',
    featured: true,
  },
  {
    title: 'Namaste JavaScript',
    description: 'Learned how JavaScript executes code, including scope, closures, the event loop, and promises.',
    issuer: 'NamasteDev.com',
    category: 'JavaScript',
    credentialId: '6B9EEF551956E7E863C168E684B',
  },
  {
    title: 'Namaste React',
    description: 'Learned to build reusable components, manage state with hooks and Redux, and test interfaces with React Testing Library.',
    issuer: 'NamasteDev.com',
    category: 'React.js',
    credentialId: '6B9EEF551956E7E863C168E61D5',
  },
  {
    title: 'Getting Started with NodeJS',
    description: 'Learned how to run JavaScript on the server and organize Node.js code into modules.',
    issuer: 'Simplilearn',
    category: 'Node.js',
    credentialId: '10690783',
  },
  {
    title: 'JavaScript Essential Training',
    description: 'Practiced using functions, arrays, and objects, and learned to make web pages interactive through the DOM.',
    issuer: 'LinkedIn Learning',
    category: 'JavaScript',
    date: 'February 2026',
    credentialId: '08f44b1684e6197828fed0074ec11a7be2fa9dc62e4b1d512c1d58515cf9281c',
  },
  {
    title: 'Learning Git and GitHub',
    description: 'Learned to track changes with commits, manage branches, and collaborate through pull requests on GitHub.',
    issuer: 'LinkedIn Learning',
    category: 'Git / GitHub',
    date: 'February 2026',
    credentialId: 'c8c8b7d5cd4df81e70cc4e0f3c9f2b5e2f53f1a0681fbcc1c516def207010fac',
  },
];

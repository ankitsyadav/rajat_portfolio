import { certificates, currentProject, education, experience, personalInfo, projects, resumeOptimizer, stackCategories } from './portfolio.js';

const source = (id, label, href, keywords, fact, excerpt = fact) => ({ id, label, href, keywords, fact, excerpt });

export const profileSources = [
  source('profile', 'About Rajat', '#about', 'who bio introduction introduce summary profile location based kaun',
    'Rajat Yadav is a full stack developer based in Greater Noida, India. He builds responsive interfaces, integrates REST APIs, and develops web apps with authentication, databases, and AI features.'),
  source('languages', 'Technical stack', '#stack', 'language languages coding programming kaunsi konsi kis language bhasha',
    'Rajat has worked with JavaScript (NectarNest), TypeScript (AI Spend Audit, Mall of America, and SDLC Corp), Python (LeadFlow Pro), and SQL (Stanza Living). He also uses HTML and CSS for web interfaces.'),
  ...stackCategories.map(({ title, items }, index) => source(`stack-${index}`, title, '#stack',
    `${title} ${items.split(', ').map((item) => item.replace(/\./g, ' ')).join(' ')} ${items}`,
    `Rajat’s documented ${title.toLowerCase()} skills include ${items}.`)),
  ...experience.map(({ company, role, period, location, highlights }, index) => source(
    `job-${index}`, company, '#experience',
    `${company} ${role} job work internship experience employed employment company ${index === 0 ? 'sdlc figma rbac roles components performance api' : 'stanza excel churn dashboard analyst'}`,
    `${company} — ${role}, ${location} (${period}).\n${highlights.join('\n')}`)),
  source('ai-tooling', 'AI engineering skills', '#stack', 'claude code mcp openrouter llm ai engineering tooling model provider',
    'Rajat lists Claude Code and MCP toolchains for agent-driven development. In his projects, he used the OpenAI API for recommendations in AI Spend Audit and OpenRouter for resume analysis in AI Resume Optimizer.'),
  source('education', 'Education', '#education', 'education study studies university degree college mba bba galgotias cgpa qualification graduate padhai',
    `Rajat studied at Galgotias University in Greater Noida. ${education.map(({ degree, period, detail }) => `${degree} (${[period, detail].filter(Boolean).join(', ')}).`).join(' ')}`),
  source('certificates', 'Certifications', '#certifications', 'certificate certificates certification certifications courses training',
    certificates.map(({ title, issuer }) => `${title} (${issuer})`).join(', ') + '.'),
  ...projects.map(({ id, title, image, demoLink, githubLink, story, implementation, techStack }) => source(
    `project-${id}`, title, demoLink || githubLink,
    `${title} ${image.replaceAll('-', ' ')} ${techStack.join(' ')} ${({ 1: 'saas stripe billing payments openai auth rbac prisma', 8: 'animations scroll motion', 3: 'storefront ecommerce cart', 2: 'python flask lead enrichment clearbit', 7: 'churn retention analytics' })[id]}`,
    [`${title}. ${story}`, implementation, techStack.length && `Stack: ${techStack.join(', ')}.`].filter(Boolean).join(' '), implementation || story)),
  source('optimizer', resumeOptimizer.title, resumeOptimizer.demoLink, 'ai resume optimizer ats openrouter llm models model resume job description',
    `${resumeOptimizer.title}. ${resumeOptimizer.summary} ${resumeOptimizer.implementation}`),
  source('dineflow', currentProject.title, currentProject.githubLink, 'dineflow restaurant qr order ordering building current project',
    `${currentProject.title} is in development. ${currentProject.summary} ${currentProject.scope}`),
  source('applied-ai', 'Applied AI projects', '#ai-projects', 'ai applied artificial intelligence llm model projects genai generative chatbot',
    `Rajat built AI Spend Audit, which uses the OpenAI API for AI-spend recommendations, and AI Resume Optimizer, which uses OpenRouter for resume and job-description analysis. ${resumeOptimizer.implementation}`),
  source('work', 'Selected work', '#projects', 'project projects portfolio demos work built ai apps applications examples',
    'Rajat’s projects include AI Spend Audit (AI spending analytics), AI Resume Optimizer (resume analysis), Mall of America (interactive sales deck), NectarNest (e-commerce), and LeadFlow Pro (lead enrichment). DineFlow, his QR ordering platform, is in development.'),
  source('availability', 'Work with Rajat', '#contact', 'open availability available freelance freelancing hire jobs hiring role roles',
    'Rajat is open to AI Engineer and full stack software engineering roles, and available for freelance projects. Use Message Rajat in the chat or email him through the contact section.'),
  source('contact', 'Contact', '#contact', 'hire hiring recruiter reach contact linkedin email github resume cv download',
    `You can email Rajat at ${personalInfo.email}, connect on LinkedIn, or download his resume from the contact section.`),
];

const ignored = new Set('a an the is are was what which how have has did does do he his him i my me you your about tell rajat yadav ka ki ke hai hain ne ko kya mera mujhe usne with in on at of to for and or can any use used using worked work experience projects project make built build details more kaha kahan par mein me kis kaam kiya kra kiye batao please want know production used work works'.split(' '));
const words = (text) => text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? [];

export const unknownReply = {
  answer: 'I couldn’t find an answer in Rajat’s public resume or portfolio. Try asking about a language, project, employer, certification, or his education.',
  sourceIds: [],
  mode: 'lookup',
};

export function retrieveProfileSources(question, previousQuestion = '') {
  const query = words(question).join(' ');
  if (/\b(salary|ctc|password|private|age|religion|relationship|salary expectation|notice period|date of birth)\b/.test(query)) return [];
  const topics = [...new Set(words(question).filter((word) => !ignored.has(word)))];
  if (/^(tell me more|more details|aur batao)$/.test(query) && previousQuestion) {
    return retrieveProfileSources(previousQuestion);
  }
  if (previousQuestion && /^(and |aur |what about |how about )/.test(query)
    && /\b(stack|technology|technologies|languages|role|responsibilities|usme|isme)\b/.test(query)) {
    return retrieveProfileSources(previousQuestion);
  }
  const matched = profileSources.map((entry) => {
    const keywords = new Set(words(entry.keywords));
    const label = words(entry.label).join(' ');
    const score = topics.filter((word) => keywords.has(word)).length;
    const boost = label.length > 3 && ` ${query} `.includes(` ${label} `) ? 3 : 0;
    const projectEvidence = score && entry.id.startsWith('project-') && /\b(python|flask|clearbit)\b/.test(query) ? 1 : 0;
    return { entry, score: score + boost + projectEvidence };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);

  let entries = matched.slice(0, 1).map(({ entry }) => entry);
  if (/\b(open to work|freelanc\w*|available for work|available for projects|is rajat available)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'availability');
  } else if (/\b(languages?|programming|coding|bhasha)\b/.test(query) && !matched.some(({ entry, score }) => entry.id.startsWith('project-') && score >= 4)) {
    entries = profileSources.filter(({ id }) => id === 'languages');
  } else if (/^(what (has|did) (he|rajat) build|what (is|are) (his|rajat s) projects|projects|portfolio|show (me )?(his )?projects)$/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'work');
  } else if (/\b(built with ai|ai projects|ai experience|applied ai|genai projects|any ai project|koi ai project|ai mein kya banaya)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'applied-ai');
  } else if (/\b(claude code|mcp|ai tools|model providers|model provider)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'ai-tooling');
  } else if (/\b(work experience|professional experience|employment history|where has (he|rajat) worked)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id.startsWith('job-'));
  } else if (/^(what are (his|rajat s) (technical )?skills|skills|what tech does (rajat|he) use|rajat ko kya aata hai)$/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'languages' || id === 'stack-0' || id === 'stack-1');
  } else if (/\b(where (is|does) (he|rajat) (based|live)|rajat kahan se hai|location)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'profile');
  } else if (/\b(who is rajat|tell me about rajat|introduce yourself)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'profile');
  }
  return entries;
}

function summarizeSource(entry, question) {
  const query = words(question).join(' ');
  const job = experience.find(({ company }) => company === entry.label);
  if (job) {
    const { company, role, period, highlights } = job;
    return `${company} — ${role} (${period}).\n${highlights.slice(0, 2).map((highlight) => `• ${highlight}`).join('\n')}`;
  }
  if (entry.id === 'applied-ai') {
    return '• AI Spend Audit uses the OpenAI API to recommend ways for teams to manage AI spending.\n• AI Resume Optimizer uses OpenRouter to compare a resume with a job description and surface ATS feedback.';
  }
  const project = projects.find(({ id }) => entry.id === `project-${id}`);
  if (project && /\b(stack|technologies|technology|libraries|frameworks|tools)\b/.test(query) && project.techStack.length) {
    return `${project.title} uses ${project.techStack.join(', ')}.`;
  }
  if (project?.id === 2 && /\bpython\b/.test(query)) {
    return 'Rajat used Python and Flask in LeadFlow Pro to build its lead enrichment workflow. It combines company lookup, web research, and branded PDF reports.';
  }
  if (project) {
    return [`${project.title}: ${project.story}`, project.implementation].filter(Boolean).join('\n\n');
  }
  return entry.fact;
}

export function findProfileAnswer(question, previousQuestion = '') {
  const parts = question.split(/\s+(?:and|aur)\s+(?=(?:what|where|which|how|kya|kahan)\b)/i);
  if (parts.length > 1) {
    const replies = parts.map((part) => findProfileAnswer(part));
    return {
      answer: replies.map(({ answer }) => answer).join('\n\n'),
      sourceIds: [...new Set(replies.flatMap(({ sourceIds }) => sourceIds))],
      mode: 'lookup',
    };
  }
  const entries = retrieveProfileSources(question, previousQuestion);
  if (entries.length === 3 && entries[0].id === 'languages') {
    return {
      answer: 'Rajat’s core stack is React, Next.js, TypeScript, Node.js, and PostgreSQL. He used Python and Flask in LeadFlow Pro and applied the OpenAI API in AI Spend Audit.',
      sourceIds: ['languages', 'project-2', 'project-1'],
      mode: 'lookup',
    };
  }
  return entries.length ? {
    answer: entries.map((entry) => summarizeSource(entry, question)).join('\n\n'),
    sourceIds: entries.map(({ id }) => id),
    mode: 'lookup',
  } : unknownReply;
}

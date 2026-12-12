import { certificates, currentProject, education, experience, personalInfo, projects, resumeOptimizer, stackCategories } from './portfolio.js';

const source = (id, label, href, keywords, fact, excerpt = fact) => ({ id, label, href, keywords, fact, excerpt });

export const profileSources = [
  source('profile', 'About Rajat', '#about', 'who bio introduction introduce summary profile location based kaun',
    'Rajat Yadav is a full stack developer based in Greater Noida, India. He builds responsive interfaces, integrates REST APIs, and develops web apps with authentication, databases, and AI features.'),
  source('journey', 'Career journey', '#about', 'career journey story background transition analytics developer',
    'Rajat studied business analytics at Galgotias University. At Stanza Living, he analyzed churn and supply-demand trends using SQL and Excel. At SDLC Corp, he worked on responsive e-commerce and CRM interfaces and REST API integration. His applied AI projects include AI Spend Audit and AI Resume Optimizer.'),
  source('skill-evidence', 'Project evidence', '#projects', 'skill skills evidence proof examples demonstrate projects portfolio',
    'AI Spend Audit shows TypeScript, Next.js, Prisma, PostgreSQL, Stripe, and OpenAI API integration. LeadFlow Pro shows Python, Flask, and React in a lead enrichment workflow. NectarNest shows responsive React storefront development. Stanza Living shows SQL and Excel for churn analysis.'),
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
const words = (text) => text.toLowerCase().normalize('NFKD').replace(/([a-z])\p{M}+/gu, '$1').normalize('NFC').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
const hindiLanguage = (text) => /[\u0900-\u097f]|\b(kaise|kya|batao|btao|bataye|kahan|baare|padhai|dikhao|chahiye|kaun|hindi|namaste|namaskar|shukriya)\b/i.test(text);

const hindiAnswers = {
  journey: 'Rajat ne Galgotias University se Business Analytics mein MBA kiya. Stanza Living mein unhone SQL aur Excel se customer churn aur supply-demand trends analyze kiye. SDLC Corp mein unhone e-commerce aur CRM interfaces banaye aur REST APIs integrate ki. Unke applied AI projects mein AI Spend Audit aur AI Resume Optimizer shamil hain.',
  'skill-evidence': '• AI Spend Audit: TypeScript, Next.js, PostgreSQL aur OpenAI API ka practical example.\n• LeadFlow Pro: Python aur Flask se lead enrichment aur PDF reports.\n• NectarNest: React-based product browsing aur cart.\n• Stanza Living: SQL aur Excel se customer churn analysis.',
  languages: 'Rajat ne JavaScript NectarNest mein, TypeScript AI Spend Audit aur SDLC Corp mein, Python LeadFlow Pro mein, aur SQL Stanza Living mein use ki. Web interfaces ke liye HTML aur CSS bhi use karte hain.',
  'applied-ai': '• AI Spend Audit mein OpenAI API teams ko AI spending review karne ke liye recommendations deti hai.\n• AI Resume Optimizer OpenRouter se resume aur job description compare karta hai aur ATS feedback deta hai.',
  availability: 'Rajat AI Engineer aur full-stack roles ke liye open hain aur freelance projects bhi lete hain. Chat mein Message Rajat tab se contact kar sakte ho.',
  education: 'Rajat ne Greater Noida ki Galgotias University se MBA in Business Analytics aur BBA in Marketing kiya hai.',
  work: 'Rajat ke projects mein AI Spend Audit, AI Resume Optimizer, Mall of America ka interactive sales deck, NectarNest aur LeadFlow Pro hain. Restaurant QR ordering ke liye DineFlow abhi development mein hai.',
  dineflow: 'DineFlow abhi development mein hai. Iska goal hai ki restaurant guests table ka QR scan karke menu browse aur order place kar saken. Restaurant side par kitchen order queue, table management aur billing ka workflow plan hai.',
};

const nativeHindiAnswers = {
  journey: 'रजत ने Galgotias University से Business Analytics में MBA किया। Stanza Living में उन्होंने SQL और Excel से ग्राहक छोड़ने के कारणों और मांग के रुझानों का विश्लेषण किया। SDLC Corp में उन्होंने ई-कॉमर्स और CRM इंटरफ़ेस बनाए और REST APIs जोड़ीं। उनके AI प्रोजेक्ट्स में AI Spend Audit और AI Resume Optimizer शामिल हैं।',
  'skill-evidence': '• AI Spend Audit: TypeScript, Next.js, PostgreSQL और OpenAI API का उदाहरण।\n• LeadFlow Pro: Python और Flask से लीड की जानकारी जुटाना और PDF रिपोर्ट बनाना।\n• NectarNest: React से स्टोरफ़्रंट और कार्ट बनाना।\n• Stanza Living: SQL और Excel से ग्राहक छोड़ने के कारणों का विश्लेषण।',
  education: 'रजत ने Greater Noida की Galgotias University से Business Analytics में MBA और Marketing में BBA किया।',
  languages: 'रजत ने NectarNest में JavaScript, AI Spend Audit और SDLC Corp में TypeScript, LeadFlow Pro में Python, और Stanza Living में SQL इस्तेमाल की। वे वेब इंटरफ़ेस के लिए HTML और CSS का भी उपयोग करते हैं।',
  'applied-ai': 'AI Spend Audit में OpenAI API खर्च की समीक्षा के लिए सुझाव देती है। AI Resume Optimizer में OpenRouter रिज़्यूमे और नौकरी के विवरण की तुलना करके ATS फ़ीडबैक देता है।',
  work: 'रजत के प्रोजेक्ट्स में AI Spend Audit, AI Resume Optimizer, Mall of America का इंटरैक्टिव प्रेज़ेंटेशन, NectarNest और LeadFlow Pro शामिल हैं। DineFlow अभी बन रहा है।',
  availability: 'रजत AI Engineer और फुल-स्टैक भूमिकाओं के लिए उपलब्ध हैं और फ़्रीलांस प्रोजेक्ट भी लेते हैं। संपर्क करने के लिए Message Rajat टैब खोलें।',
  dineflow: 'DineFlow अभी बन रहा है। इसका लक्ष्य है कि ग्राहक टेबल का QR कोड स्कैन करके मेन्यू देखें और ऑर्डर दें। रेस्टोरेंट के लिए किचन ऑर्डर, टेबल मैनेजमेंट और बिलिंग की योजना है।',
};
const nativeHindi = (text) => /[\u0900-\u097f]/.test(text);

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
  if ((/\b(evidence|proof|examples|demonstrate|dikhao|saboot)\b/.test(query) && /\b(skills?|technical|capabilities|kaam)\b/.test(query)) || /कौशल.*(प्रमाण|सबूत|उदाहरण)|(?:प्रमाण|सबूत|उदाहरण).*कौशल/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'skill-evidence');
  } else if (/\b(career journey|career story|career path|professional journey|background|full story|puri story|journey)\b/.test(query)
    || /करियर|पेशेवर सफर|पूरी कहानी|रजत के बारे में|रजत का परिचय/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'journey');
  } else if (/शिक्षा|पढ़ाई|पढाई|योग्यता/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'education');
  } else if (/कौशल|टेक्निकल स्किल/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'languages' || id === 'stack-0' || id === 'stack-1');
  } else if (/प्रोग्रामिंग भाष|कौन सी भाष/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'languages');
  } else if (/फ्रीलांस|फ़्रीलांस|नौकरी के लिए/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'availability');
  } else if (/(?:एआई|ai).*प्रोजेक्ट|प्रोजेक्ट.*(?:एआई|ai)/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'applied-ai');
  } else if (/प्रोजेक्ट|परियोजना/.test(query) && !matched.some(({ entry }) => entry.id.startsWith('project-') || ['dineflow', 'optimizer'].includes(entry.id))) {
    entries = profileSources.filter(({ id }) => id === 'work');
  } else if (/\b(open to work|freelanc\w*|available for work|available for projects|is rajat available)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'availability');
  } else if (/\b(languages?|programming|coding|bhasha)\b/.test(query) && !matched.some(({ entry, score }) => entry.id.startsWith('project-') && score >= 4)) {
    entries = profileSources.filter(({ id }) => id === 'languages');
  } else if (/^(what (has|did) (he|rajat) build|what (is|are) (his|rajat s) projects|projects|portfolio|show (me )?(his )?projects)$/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'work');
  } else if (/\b(build with ai|built with ai|ai projects|ai experience|applied ai|genai projects|any ai project|koi ai project|ai mein kya banaya)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'applied-ai');
  } else if (/\b(claude code|mcp|ai tools|model providers|model provider)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'ai-tooling');
  } else if (/\b(work experience|professional experience|employment history|where has (he|rajat) worked)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id.startsWith('job-'));
  } else if (/^(what are (his|rajat s) (technical )?skills?|tell me about (his|rajat s) (technical )?skills?|skills?|what tech does (rajat|he) use|rajat ko kya aata hai|rajat ki (technical )?skills? (kya hai|kya hain|batao|btao))$/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'languages' || id === 'stack-0' || id === 'stack-1');
  } else if (/\b(where (is|does) (he|rajat) (based|live)|rajat kahan se hai|location)\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'profile');
  } else if (/\b(who is rajat|tell me about rajat|introduce yourself|rajat ke (baare|bare) (mein|me) (batao|btao|bataye))\b/.test(query)) {
    entries = profileSources.filter(({ id }) => id === 'profile');
  }
  return entries;
}

function summarizeSource(entry, question) {
  const query = words(question).join(' ');
  if (nativeHindi(question) && nativeHindiAnswers[entry.id]) return nativeHindiAnswers[entry.id];
  if (hindiLanguage(question) && hindiAnswers[entry.id]) return hindiAnswers[entry.id];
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
    if (nativeHindi(question)) return 'रजत ने LeadFlow Pro में Python और Flask का उपयोग किया। यह प्रोजेक्ट कंपनियों की जानकारी और वेब रिसर्च को PDF रिपोर्ट में जोड़ता है।';
    if (hindiLanguage(question)) return 'Rajat ne Python aur Flask LeadFlow Pro mein use kiye. Is project mein company lookup, web research aur branded PDF reports ka workflow tha.';
    return 'Rajat used Python and Flask in LeadFlow Pro to build its lead enrichment workflow. It combines company lookup, web research, and branded PDF reports.';
  }
  if (project) {
    return [`${project.title}: ${project.story}`, project.implementation].filter(Boolean).join('\n\n');
  }
  return entry.fact;
}

const leadingGreeting = /^(namaste|namaskar|hello|hii+|hi|hey|good morning|good evening|good afternoon)\b[\s,.!:?-]*/i;
const courtesyReply = (answer) => ({ answer, sourceIds: [], mode: 'lookup' });

export function findProfileAnswer(question, previousQuestion = '') {
  const prompt = question.trim();
  const greeting = prompt.match(leadingGreeting);
  const request = greeting ? prompt.slice(greeting[0].length) : prompt;
  const hindiGreeting = greeting && /^(namaste|namaskar)$/i.test(greeting[1]);
  const welcome = hindiGreeting ? 'Namaste!' : 'Hi!';
  const intent = words(request).join(' ');

  if (greeting && !intent) return courtesyReply(`${welcome} I’m Rajat’s portfolio assistant. You can ask me about his skills, projects, work experience, or how to contact him.`);
  if (/^(thanks|thank you|thx|shukriya|dhanyavad)( so much| very much)?$/.test(intent)) {
    return courtesyReply('You’re welcome! Feel free to ask another question about Rajat.');
  }
  if (/^(who are you|what can you do|how can you help|tum kaun ho|aap kaun ho)$/.test(intent)) {
    return courtesyReply('I’m Rajat’s portfolio assistant. I can answer questions about his public portfolio and resume, including skills, projects, work experience, and contact details.');
  }
  const reply = answerProfileQuestion(request, previousQuestion.trim().replace(leadingGreeting, ''));
  return greeting ? { ...reply, answer: `${welcome} ${reply.answer}` } : reply;
}

function answerProfileQuestion(question, previousQuestion) {
  const parts = question.split(/\s+(?:and|aur)\s+(?=(?:what|where|which|how|kya|kahan|skills?|projects?|education|certifications?)\b)|[?;]\s*(?=\S)/i);
  if (parts.length > 1) {
    const replies = parts.map((part) => answerProfileQuestion(part, previousQuestion));
    return {
      answer: replies.map(({ answer }) => answer).join('\n\n'),
      sourceIds: [...new Set(replies.flatMap(({ sourceIds }) => sourceIds))],
      mode: 'lookup',
    };
  }
  const entries = retrieveProfileSources(question, previousQuestion);
  if (entries[0]?.id === 'skill-evidence') {
    return { answer: summarizeSource(entries[0], question), sourceIds: ['project-1', 'project-2', 'project-3', 'job-1'], mode: 'lookup' };
  }
  if (entries[0]?.id === 'journey') {
    return { answer: summarizeSource(entries[0], question), sourceIds: ['journey', 'education', 'job-1', 'job-0', 'applied-ai'], mode: 'lookup' };
  }
  if (entries.length === 3 && entries[0].id === 'languages') {
    return {
      answer: nativeHindi(question)
        ? 'रजत के मुख्य टूल React, Next.js, TypeScript, Node.js और PostgreSQL हैं। उन्होंने LeadFlow Pro में Python और Flask, और AI Spend Audit में OpenAI API इस्तेमाल की।'
        : hindiLanguage(question)
        ? 'Rajat ka core stack React, Next.js, TypeScript, Node.js aur PostgreSQL hai. Unhone LeadFlow Pro mein Python aur Flask, aur AI Spend Audit mein OpenAI API use ki.'
        : 'Rajat’s core stack is React, Next.js, TypeScript, Node.js, and PostgreSQL. He used Python and Flask in LeadFlow Pro and applied the OpenAI API in AI Spend Audit.',
      sourceIds: ['languages', 'project-2', 'project-1'],
      mode: 'lookup',
    };
  }
  return entries.length ? {
    answer: entries.map((entry) => summarizeSource(entry, question)).join('\n\n'),
    sourceIds: entries.map(({ id }) => id),
    mode: 'lookup',
  } : nativeHindi(question)
    ? { ...unknownReply, answer: 'रजत के सार्वजनिक रिज़्यूमे या पोर्टफ़ोलियो में इस सवाल की जानकारी नहीं मिली। आप उनके कौशल, प्रोजेक्ट्स, अनुभव या शिक्षा के बारे में पूछ सकते हैं।' }
    : hindiLanguage(question) ? { ...unknownReply, answer: 'Rajat ke public resume ya portfolio mein is sawaal ki detail nahi mili. Aap unke skills, projects, experience ya education ke baare mein pooch sakte hain.' } : unknownReply;
}

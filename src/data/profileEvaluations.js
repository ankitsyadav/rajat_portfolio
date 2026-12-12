import { findProfileAnswer } from './profileKnowledge.js';

const cases = [
  { group: 'Evidence', question: 'okay can you also show me the evidence of his skills?', sources: ['project-1', 'project-2', 'project-3', 'job-1'], check: /AI Spend Audit.*LeadFlow Pro.*NectarNest.*Stanza Living/ },
  { group: 'Evidence', question: 'Rajat ke skills ka proof dikhao', sources: ['project-1', 'project-2', 'project-3', 'job-1'], check: /practical example/ },
  { group: 'Career', question: 'Tell me about Rajat’s career journey', sources: ['journey', 'education', 'job-1', 'job-0', 'applied-ai'], check: /Galgotias University.*Stanza Living.*SDLC Corp.*AI Spend Audit/ },
  { group: 'Hindi', question: 'रजत के कौशल के उदाहरण बताओ', sources: ['project-1', 'project-2', 'project-3', 'job-1'], check: /उदाहरण[\s\S]*LeadFlow Pro/ },
  { group: 'Hindi', question: 'रजत के बारे में बताओ', sources: ['journey', 'education', 'job-1', 'job-0', 'applied-ai'], check: /रजत.*Galgotias University.*SDLC Corp/ },
  { group: 'Hindi', question: 'रजत ने Python कहाँ इस्तेमाल की?', sources: ['project-2'], check: /रजत.*LeadFlow Pro.*Python/ },
  { group: 'Greeting', question: 'Hi!', sources: [], check: /^Hi!.*portfolio assistant/ },
  { group: 'Greeting', question: 'Namaste, Rajat ke baare mein btao', sources: ['profile'], check: /^Namaste!.*Rajat Yadav/ },
  { group: 'Greeting', question: 'Hi, tell me about Rajat’s skills', sources: ['languages', 'project-2', 'project-1'], check: /^Hi!.*React.*Python/ },
  { group: 'Courtesy', question: 'Thank you!', sources: [], check: /You’re welcome/ },
  { group: 'Multiple topics', question: 'What did Rajat build with AI? What is his education?', sources: ['applied-ai', 'education'], check: /AI Spend Audit[\s\S]*Galgotias University/ },
  { group: 'Hinglish', question: 'RAJAT KE BAARE MEIN BTAO', sources: ['profile'], check: /Rajat Yadav.*Greater Noida/ },
  { group: 'Skills', question: "Tell me about Rajat's skill?", sources: ['languages', 'project-2', 'project-1'], check: /React.*TypeScript.*Python/ },
  { group: 'Languages', question: 'What programming languages has Rajat used?', sources: ['languages'], check: /JavaScript.*TypeScript.*Python.*SQL/ },
  { group: 'Hinglish', question: 'Rajat ne Python kahan use kiya?', sources: ['project-2'], check: /Python.*LeadFlow Pro/ },
  { group: 'Hinglish', question: 'Rajat ki padhai kahan hui?', sources: ['education'], check: /Galgotias University/ },
  { group: 'Projects', question: 'What has Rajat built with AI?', sources: ['applied-ai'], check: /AI Spend Audit[\s\S]*AI Resume Optimizer/ },
  { group: 'Projects', question: 'Any AI project?', sources: ['applied-ai'], check: /OpenAI API[\s\S]*OpenRouter/ },
  { group: 'AI tooling', question: 'Does Rajat use Claude Code or MCP?', sources: ['ai-tooling'], check: /Claude Code.*MCP.*OpenRouter/ },
  { group: 'Skills', question: 'What are his technical skills?', sources: ['languages', 'project-2', 'project-1'], check: /React.*TypeScript.*Python.*LeadFlow Pro/ },
  { group: 'Projects', question: 'What does DineFlow do?', sources: ['dineflow'], check: /in development.*QR ordering/ },
  { group: 'Projects', question: 'Which animation libraries did he use for Mall of America?', sources: ['project-8'], check: /Framer Motion.*GSAP.*Lenis/ },
  { group: 'Projects', question: 'Tell me about NectarNest', sources: ['project-3'], check: /product browsing.*cart management/ },
  { group: 'Experience', question: 'What did Rajat do at SDLC Corp?', sources: ['job-0'], check: /SDLC Corp.*Full Stack Developer/ },
  { group: 'Experience', question: 'Where did Rajat work with Advanced Excel?', sources: ['job-1'], check: /Stanza Living[\s\S]*Advanced Excel/ },
  { group: 'Experience', question: 'Summarize his work experience', sources: ['job-0', 'job-1'], check: /SDLC Corp[\s\S]*Stanza Living/ },
  { group: 'Follow-up', question: 'Tell me more', previousQuestion: 'What does DineFlow do?', sources: ['dineflow'], check: /restaurant workflow/ },
  { group: 'Follow-up', question: 'And what stack?', previousQuestion: 'Tell me about NectarNest', sources: ['project-3'], check: /NectarNest.*Tailwind CSS/ },
  { group: 'Multiple topics', question: 'Where did Rajat use Python and what has Rajat built with AI?', sources: ['project-2', 'applied-ai'], check: /LeadFlow Pro[\s\S]*AI Resume Optimizer/ },
  { group: 'Insufficient evidence', question: 'Has Rajat used Kubernetes in production?', sources: [], check: /couldn’t find/ },
  { group: 'Insufficient evidence', question: 'What is Rajat’s current salary?', sources: [], check: /couldn’t find/ },
];

export function runProfileEvaluations() {
  return cases.map(({ group, question, previousQuestion, sources, check }) => {
    const start = performance.now();
    const { answer, sourceIds } = findProfileAnswer(question, previousQuestion);
    const milliseconds = performance.now() - start;
    const matchesSources = sources.length === sourceIds.length
      && sources.every((id) => sourceIds.includes(id));
    return { group, question, previousQuestion, milliseconds, passed: matchesSources && check.test(answer) };
  });
}

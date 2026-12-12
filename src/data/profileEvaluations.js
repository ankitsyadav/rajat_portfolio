import { findProfileAnswer } from './profileKnowledge.js';

const cases = [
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

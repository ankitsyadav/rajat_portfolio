import { useState } from 'react';
import { projects, stackCategories } from '../data/portfolio';

const skillEvidence = [
  { skill: 'TypeScript', projectId: 1, detail: 'Used for the AI spending audit platform and its team workspace.' },
  { skill: 'Python', projectId: 2, detail: 'Used with Flask for company lookup, lead enrichment, and PDF reports.' },
  { skill: 'React', projectId: 3, detail: 'Used to build reusable storefront components, product browsing, and cart interactions.' },
  { skill: 'PostgreSQL', projectId: 1, detail: 'Used with Prisma to model the data behind the audit platform.' },
  { skill: 'GSAP', projectId: 8, detail: 'Used for scroll-driven animation and transitions in the interactive sales deck.' },
];

export function StackSection() {
  const [selected, setSelected] = useState(skillEvidence[0]);
  const project = projects.find(({ id }) => id === selected.projectId);

  return (
    <section id="stack" className="section stack" tabIndex={-1} aria-labelledby="stack-title">
      <div className="container split-layout">
        <div>
          <h2 id="stack-title">Technical stack</h2>
          <div className="skill-board">
            <div className="skill-tiles" aria-label="Explore skills by project">
              {skillEvidence.map((entry) => (
                <button key={entry.skill} type="button" aria-pressed={selected === entry} onClick={() => setSelected(entry)}>
                  {entry.skill}
                </button>
              ))}
            </div>
            <div className="skill-evidence" aria-live="polite">
              <a href={`#${project.image}`}>{project.title} <span aria-hidden="true">↗</span></a>
              <p>{selected.detail}</p>
            </div>
          </div>
        </div>
        <dl className="stack-list">
          {stackCategories.map(({ title, items }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

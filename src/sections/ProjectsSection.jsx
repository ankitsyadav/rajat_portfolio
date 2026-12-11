import { useState } from 'react';
import { projects } from '../data/portfolio';

const previewSizes = {
  'ai-spend-audit': [1600, 1032],
  'mall-of-america': [1600, 903],
  'nectar-nest': [1600, 906],
  'leadflow-pro': [1600, 633],
  'customer-churn': [1600, 800],
};

function Project({ project }) {
  const [width, height] = previewSizes[project.image];
  const imagePath = `/projects/${project.image}`;

  return (
    <article className="project" data-project-id={project.id}>
      <div className="project-media">
        <img
          src={`${imagePath}-800.webp`}
          srcSet={`${imagePath}-800.webp 800w, ${imagePath}-1600.webp 1600w`}
          sizes="(max-width: 800px) 92vw, 57vw"
          width={width}
          height={height}
          alt={`${project.title} project preview`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-story">{project.story}</p>
        {project.implementation && <p>{project.implementation}</p>}
        {project.techStack.length > 0 && <p className="project-stack">{project.techStack.join(', ')}</p>}
        <div className="actions">
          {project.demoLink && (
            <a className="text-link" href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>Live demo <span aria-hidden="true">↗</span></a>
          )}
          <a className="text-link" href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="projects" className="section work" tabIndex={-1} aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title">Selected work</h2>
        <div className="project-list">
          {projects.slice(0, 4).map((project) => <Project key={project.id} project={project} />)}
        </div>
        <div className="extra-projects">
          <button type="button" className="button button-outline" aria-expanded={expanded} aria-controls="more-projects" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show fewer projects' : 'View all projects'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
          <div id="more-projects" hidden={!expanded}>
            {expanded && projects.slice(4).map((project) => <Project key={project.id} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

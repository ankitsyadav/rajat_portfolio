import { createElement, useState } from 'react';
import { depthInteraction } from '../components/depthInteraction';
import { currentProject, projects, resumeOptimizer } from '../data/portfolio';

const previewSizes = {
  'ai-spend-audit': [1600, 1032],
  'mall-of-america': [1600, 903],
  'nectar-nest': [1600, 906],
  'leadflow-pro': [1600, 633],
  'customer-churn': [1600, 800],
};

function Project({ project, heading = 'h3' }) {
  const [width, height] = previewSizes[project.image];
  const imagePath = `/projects/${project.image}`;

  return (
    <article className="project depth-card" id={project.image} {...depthInteraction}>
      <div className="project-media">
        <img
          src={`${imagePath}-800.webp`}
          srcSet={`${imagePath}-800.webp 800w, ${imagePath}-1600.webp 1600w`}
          sizes="(max-width: 660px) 92vw, 46vw"
          width={width}
          height={height}
          alt={`${project.title} project preview`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        {createElement(heading, null, project.title)}
        <p className="project-story">{project.story}</p>
        {project.implementation && (
          <details className="project-details">
            <summary>How I built it</summary>
            <p>{project.implementation}</p>
          </details>
        )}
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
        <section className="project-group" id="ai-projects" tabIndex={-1} aria-labelledby="ai-projects-heading">
          <h3 id="ai-projects-heading">Applied AI</h3>
          <div className="project-grid">
            <Project project={projects[0]} heading="h4" />
            <article className="project depth-card" {...depthInteraction} id="optimizer-title" aria-labelledby="optimizer-heading">
              <div className="project-media">
                <img
                  src="/projects/ai-resume-optimizer.webp"
                  width="870"
                  height="737"
                  loading="lazy"
                  decoding="async"
                  alt="AI Resume Optimizer homepage with its resume upload and analysis options"
                />
              </div>
              <div className="project-copy">
                <p className="eyebrow">LLM application</p>
                <h4 id="optimizer-heading">{resumeOptimizer.title}</h4>
                <p className="project-story">{resumeOptimizer.summary}</p>
                <details className="project-details">
                  <summary>How I built it</summary>
                  <p>{resumeOptimizer.implementation}</p>
                </details>
                <div className="actions">
                  <a className="text-link" href={resumeOptimizer.demoLink} target="_blank" rel="noopener noreferrer">Open AI Resume Optimizer <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="project-group" aria-labelledby="product-projects-heading">
          <h3 id="product-projects-heading">Product and web development</h3>
          <div className="project-grid">
            <article className="project depth-card" {...depthInteraction} id="dineflow-title" aria-labelledby="dineflow-heading">
              <figure className="project-media dineflow-media">
                <img
                  src="/projects/dineflow-concept.webp"
                  width="1000"
                  height="667"
                  loading="lazy"
                  decoding="async"
                  alt="Concept illustration of restaurant table ordering with a QR stand and a phone menu"
                />
                <figcaption>QR ordering concept</figcaption>
              </figure>
              <div className="project-copy">
                <p className="eyebrow">{currentProject.status}</p>
                <h4 id="dineflow-heading">{currentProject.title}</h4>
                <p className="project-story">{currentProject.summary}</p>
                <p>{currentProject.scope}</p>
                <div className="actions">
                  <a className="text-link" href={currentProject.githubLink} target="_blank" rel="noopener noreferrer" aria-label="DineFlow on GitHub">GitHub <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
            {projects.slice(1, 4).map((project) => <Project key={project.id} project={project} heading="h4" />)}
          </div>
        </section>
        <div className="extra-projects">
          <button type="button" className="button button-outline" aria-expanded={expanded} aria-controls="more-projects" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show fewer projects' : 'View all projects'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
          <div id="more-projects" className="project-grid" hidden={!expanded}>
            {expanded && projects.slice(4).map((project) => <Project key={project.id} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

import { personalInfo, projects } from '../data/portfolio';

export function HeroSection() {
  const project = projects[0];

  return (
    <section id="home" className="hero container" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-heading">
        <p className="hero-role">{personalInfo.title}</p>
        <h1 id="hero-title">{personalInfo.name}</h1>
      </div>
      <div className="hero-bottom">
        <div className="hero-summary">
          <p>I build web applications across the stack, from React interfaces to Node.js APIs and PostgreSQL databases.</p>
          <div className="actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="button button-outline" href={personalInfo.resume} download={personalInfo.resumeFilename}>Download résumé</a>
            <a className="text-link" href="#contact">Contact</a>
          </div>
        </div>
        <figure className="hero-preview">
          <a href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label="Open AI Spend Audit live demo">
            <img src="/projects/ai-spend-audit-800.webp" width="800" height="516" fetchPriority="high" alt="" />
          </a>
          <figcaption><span>Featured project</span><strong>{project.title}</strong></figcaption>
        </figure>
      </div>
    </section>
  );
}

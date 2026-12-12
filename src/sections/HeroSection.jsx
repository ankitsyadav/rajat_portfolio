import { ResumeDownload } from '../components/ResumeDownload';
import { ProjectCarousel } from '../components/ProjectCarousel';
import { personalInfo } from '../data/portfolio';

export function HeroSection() {
  return (
    <section id="home" className="hero" tabIndex={-1} aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-heading">
          <p className="hero-role">Applied AI <span aria-hidden="true">/</span> Full-stack development</p>
          <h1 id="hero-title">{personalInfo.name}</h1>
          <p className="hero-intro">I build AI workflows for resume analysis and spend auditing. My work spans model integration, application logic, APIs, and PostgreSQL.</p>
          <p className="hero-availability"><a href="#contact">Open to work <span aria-hidden="true">·</span> Available for freelance projects</a></p>
          <div className="actions">
            <a className="button button-primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
            <ResumeDownload />
          </div>
        </div>
        <ProjectCarousel />
      </div>
    </section>
  );
}

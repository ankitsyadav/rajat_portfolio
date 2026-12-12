import { depthInteraction } from '../components/depthInteraction';
import { personalInfo } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="section about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container about-layout">
        <figure className="about-portrait depth-card" {...depthInteraction}>
          <div className="about-portrait-frame">
            <img src="/rajat-portrait.webp" width="400" height="393" loading="lazy" alt="Portrait of Rajat Yadav" />
          </div>
          <figcaption>
            <strong>{personalInfo.name}</strong>
            <span>Greater Noida, India</span>
          </figcaption>
        </figure>
        <div className="about-story">
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            <p>I started in business analytics, where I investigated customer churn and built dashboards at Stanza Living. At SDLC Corp, I turned Figma designs into responsive e-commerce and CRM interfaces and integrated the APIs behind them.</p>
            <p>That mix of analytics and full-stack work shows up in my AI projects. AI Spend Audit uses model recommendations to help teams review spending, and AI Resume Optimizer compares resumes with job descriptions.</p>
          </div>
          <div className="actions about-actions">
            <a className="button button-primary" href="#experience">See my experience</a>
            <a className="text-link" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

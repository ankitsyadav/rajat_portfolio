import { ResumeDownload } from '../components/ResumeDownload';
import { personalInfo } from '../data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="section contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-intro">
            <p className="contact-availability">Open to work · Freelance inquiries welcome</p>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>I’m open to AI engineering and full-stack roles, as well as freelance projects.</p>
            <a className="contact-email" href={`mailto:${personalInfo.email}`}>
              <span><small aria-hidden="true">Email me</small>{personalInfo.email}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-details">
            <div className="contact-profile">
              <img src="/rajat-portrait.webp" alt="" width="56" height="56" loading="lazy" />
              <div><strong>{personalInfo.name}</strong><p>{personalInfo.location}</p></div>
            </div>
            <div className="contact-links">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone} <span aria-hidden="true">↗</span></a>
            </div>
            <ResumeDownload />
          </div>
        </div>
      </div>
    </section>
  );
}

import { personalInfo } from '../data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="section contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>I’m open to full stack, frontend, and software engineering roles.</p>
          <a className="email-link" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
        </div>
        <div className="contact-details">
          <p>{personalInfo.location}</p>
          <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
          <div className="actions">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <a className="button button-outline" href={personalInfo.resume} download={personalInfo.resumeFilename}>Download résumé</a>
        </div>
      </div>
    </section>
  );
}

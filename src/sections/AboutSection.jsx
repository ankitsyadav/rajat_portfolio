import { useEffect, useState } from 'react';
import { depthInteraction } from '../components/depthInteraction';
import { experience, personalInfo } from '../data/portfolio';

const indiaDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

function getExperienceDuration() {
  const [startYear, startMonth, startDay] = experience[0].startDate.split('-').map(Number);
  const [day, month, year] = indiaDate.format(new Date()).split('/').map(Number);
  const completedMonths = Math.max(0, (year - startYear) * 12 + month - startMonth - Number(day < startDay));
  const years = Math.floor(completedMonths / 12);
  const months = completedMonths % 12;
  const yearLabel = years === 1 ? 'year' : 'years';
  const monthLabel = months === 1 ? 'month' : 'months';

  if (!years) return `${months} ${monthLabel}`;
  if (!months) return `${years} ${yearLabel}`;
  return `${years} ${yearLabel} ${months} ${monthLabel}`;
}

export function AboutSection() {
  const [duration, setDuration] = useState(getExperienceDuration);

  useEffect(() => {
    const refresh = () => setDuration(getExperienceDuration());
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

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
            <p>I’m a full-stack developer with <strong>{duration}</strong> of experience. At SDLC Corp, I build responsive e-commerce and CRM interfaces from Figma designs and integrate REST APIs for features like authentication and role-based access.</p>
            <p>My background in business analytics includes analyzing customer churn and building dashboards at Stanza Living. I bring that experience into the AI tools I build, from helping teams review software spend with AI Spend Audit to comparing resumes with job descriptions in AI Resume Optimizer.</p>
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

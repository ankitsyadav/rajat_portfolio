import { education, experience } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="section container split-layout" tabIndex={-1} aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="record-list experience-timeline">
        {experience.map((job) => (
          <article className="record" key={job.company}>
            <p className="eyebrow">{job.period} / {job.location}</p>
            <h3>{job.company}</h3>
            <p className="record-role">{job.role}</p>
            <ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        ))}
        <div className="record" id="education">
          <h3>Education</h3>
          <p className="record-role">Galgotias University</p>
          <dl className="education">
            {education.map(({ degree, period, detail }) => (
              <div key={degree}>
                <dt>{degree}</dt>
                <dd>{period}{detail && ` / ${detail}`}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

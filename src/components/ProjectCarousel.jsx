import { useRef, useState } from 'react';
import { depthInteraction } from './depthInteraction';
import { projects } from '../data/portfolio';

const featured = projects.slice(0, 3);

export function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const active = featured[index];

  function rotate(direction) {
    setIndex((current) => (current + direction + featured.length) % featured.length);
  }

  function finishDrag(event) {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    if (Math.abs(distance) > 35) rotate(distance < 0 ? 1 : -1);
  }

  return (
    <section className="project-carousel" aria-labelledby="carousel-title">
      <h2 id="carousel-title" className="visually-hidden">Explore featured projects</h2>
      <div
        className="carousel-stage"
        aria-hidden="true"
        {...depthInteraction}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={finishDrag}
        onPointerCancel={() => { start.current = null; }}
      >
        <div className="carousel-platform" />
        {featured.map(({ id, title, image }, position) => (
          <div key={id} className="carousel-card" data-position={(position - index + featured.length) % featured.length}>
            <div className="carousel-window"><span /><span /><span /><strong>{title}</strong></div>
            <img src={`/projects/${image}-800.webp`} width="800" height="500" alt="" draggable={false} />
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button type="button" aria-label="Previous project" onClick={() => rotate(-1)}>←</button>
        <div className="carousel-caption" aria-live="polite">
          <a href={active.demoLink} target="_blank" rel="noreferrer">{active.title} <span aria-hidden="true">↗</span></a>
          <span>{active.category}</span>
        </div>
        <button type="button" aria-label="Next project" onClick={() => rotate(1)}>→</button>
      </div>
      <div className="carousel-picker" role="group" aria-label="Select a featured project">
        {featured.map(({ id, title }, position) => (
          <button key={id} type="button" aria-label={title} aria-pressed={position === index} onClick={() => setIndex(position)}>
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="carousel-meta">
        <p>{active.techStack.slice(0, 3).join(' / ')}</p>
        <a href={active.githubLink} target="_blank" rel="noreferrer" aria-label={`View ${active.title} source code`}>
          Source code <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

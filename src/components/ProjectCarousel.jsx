import { useEffect, useRef, useState } from 'react';
import { depthInteraction } from './depthInteraction';
import { currentProject, projects, resumeOptimizer } from '../data/portfolio';

const featured = [
  projects[0],
  { ...currentProject, id: 'dineflow', preview: 'dineflow-concept.webp', detailLink: '#dineflow-title', category: 'Restaurant QR ordering platform' },
  { ...resumeOptimizer, id: 'resume-optimizer', preview: 'ai-resume-optimizer.webp', category: 'LLM application', techStack: ['Next.js', 'OpenRouter', 'PostgreSQL'] },
  ...projects.slice(1),
];

export function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const start = useRef(null);
  const active = featured[index];
  const externalLink = !active.detailLink;

  useEffect(() => {
    if (!autoplay || hovered || focused) return;
    let timer;
    function scheduleSlide() {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(() => {
          setIndex((current) => (current + 1) % featured.length);
        }, 5000);
      }
    }
    scheduleSlide();
    document.addEventListener('visibilitychange', scheduleSlide);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', scheduleSlide);
    };
  }, [autoplay, focused, hovered, index]);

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
    <section
      className="project-carousel"
      aria-labelledby="carousel-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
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
        {featured.map(({ id, title, image, preview, status }, position) => {
          const offset = (position - index + featured.length) % featured.length;
          return (
            <div key={id} className="carousel-card" data-position={offset === featured.length - 1 ? -1 : offset}>
              <div className="carousel-window"><span /><span /><span /><strong>{title}</strong>{status && <small>{status}</small>}</div>
              <img src={`/projects/${preview ?? `${image}-800.webp`}`} loading={position === 0 ? undefined : "lazy"} width="800" height="500" alt="" draggable={false} />
            </div>
          );
        })}
      </div>
      <div className="carousel-controls">
        <button type="button" aria-label="Previous project" onClick={() => rotate(-1)}>←</button>
        <div className="carousel-caption" aria-live={autoplay && !hovered && !focused ? "off" : "polite"}>
          <a href={active.detailLink ?? active.demoLink ?? active.githubLink} target={externalLink ? "_blank" : undefined} rel={externalLink ? "noreferrer" : undefined}>{active.title} <span aria-hidden="true">{externalLink ? "↗" : "↓"}</span></a>
          <span>{active.status && <strong className="carousel-status">{active.status}</strong>}{active.category}</span>
        </div>
        <button type="button" aria-label="Next project" onClick={() => rotate(1)}>→</button>
      </div>
      <div className="carousel-picker" role="group" aria-label="Select a featured project">
        {featured.map(({ id, title }, position) => (
          <button key={id} type="button" aria-label={title} aria-pressed={position === index} onClick={() => setIndex(position)}>
            <span aria-hidden="true" />
          </button>
        ))}
        <button
          className="carousel-autoplay"
          type="button"
          aria-label={autoplay ? "Pause autoplay" : "Start autoplay"}
          onClick={() => setAutoplay(!autoplay)}
        >
          {autoplay ? 'Ⅱ' : '▶'}
        </button>
      </div>
      <div className="carousel-meta">
        <p>{active.techStack?.slice(0, 3).join(' / ')}</p>
        {active.githubLink && <a href={active.githubLink} target="_blank" rel="noreferrer" aria-label={`View ${active.title} source code`}>
          Source code <span aria-hidden="true">↗</span>
        </a>}
      </div>
    </section>
  );
}

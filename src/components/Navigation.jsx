import { useEffect, useRef, useState } from 'react';

const links = [
  ['home', 'Home'],
  ['projects', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['stack', 'Stack'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
];

export function Navigation() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    const updateCurrentSection = () => {
      const threshold = window.innerHeight * 0.35;
      const current = links.findLast(([id]) =>
        document.getElementById(id)?.getBoundingClientRect().top <= threshold,
      );
      const atBottom = window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? 'contact' : current?.[0] ?? 'home');
    };
    updateCurrentSection();
    window.addEventListener('scroll', updateCurrentSection, { passive: true });
    window.addEventListener('resize', updateCurrentSection);
    return () => {
      window.removeEventListener('scroll', updateCurrentSection);
      window.removeEventListener('resize', updateCurrentSection);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 801px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event) => {
      if (!nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="site-header">
      <nav ref={nav} className="container nav-layout" aria-label="Main navigation" onKeyDown={closeOnEscape}>
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span aria-hidden="true">RY</span> Rajat Yadav
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-label={open ? 'Close navigation' : 'Menu'}
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          <span className="menu-toggle-icon" aria-hidden="true" />
        </button>
        <div className="nav-backdrop" aria-hidden="true" data-open={open} onClick={() => {
          setOpen(false);
          toggle.current?.focus();
        }} />
        <ul id="site-links" className="nav-links" data-open={open}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import './styles/main.css';
import { useEffect, useRef, useState } from 'react';
import { ProfileAssistant } from './components/ProfileAssistant';
import { Navigation } from './components/Navigation';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { StackSection } from './sections/StackSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  const pageEnd = useRef(null);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    function updateBottom() {
      setAtBottom(pageEnd.current.getBoundingClientRect().bottom <= window.innerHeight + 1);
    }
    updateBottom();
    window.addEventListener('scroll', updateBottom, { passive: true });
    window.addEventListener('resize', updateBottom);
    return () => {
      window.removeEventListener('scroll', updateBottom);
      window.removeEventListener('resize', updateBottom);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <StackSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <footer ref={pageEnd} className="site-footer">
        <div className="container footer-layout">
          <a className="footer-top" href="#home" aria-label="Back to top" hidden={!atBottom}>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
      <ProfileAssistant />
    </>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section about" tabIndex={-1} aria-labelledby="about-title">
      <div className="container split-layout">
        <h2 id="about-title">About</h2>
        <div className="about-copy">
          <p>I’m a full stack developer based in Greater Noida. At SDLC Corp, I’ve worked on e-commerce and CRM applications, turning Figma designs into responsive interfaces and integrating the APIs behind them.</p>
          <p>My work covers state management, authentication, role-based access, and application performance. Before working as a developer, I analyzed customer churn and built dashboards at Stanza Living.</p>
        </div>
      </div>
    </section>
  );
}

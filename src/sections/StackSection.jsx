import { stackCategories } from '../data/portfolio';

export function StackSection() {
  return (
    <section id="stack" className="section stack" tabIndex={-1} aria-labelledby="stack-title">
      <div className="container split-layout">
        <h2 id="stack-title">Technical stack</h2>
        <dl className="stack-list">
          {stackCategories.map(({ title, items }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

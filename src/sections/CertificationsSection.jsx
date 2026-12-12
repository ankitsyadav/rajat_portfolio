import { certificates } from '../data/portfolio';

export function CertificationsSection() {
  return (
    <section id="certifications" className="section container split-layout" tabIndex={-1} aria-labelledby="certifications-title">
      <h2 id="certifications-title">Certifications</h2>
      <div className="credential-list">
        {certificates.map((certificate) => (
          <details className="credential" key={certificate.credentialId}>
            <summary>
              <span>
                <strong>{certificate.title}</strong>
                <small>{certificate.issuer}</small>
                <span className="credential-description">{certificate.description}</span>
              </span>
              <span className="credential-icon" aria-hidden="true" />
            </summary>
            <p>Credential ID <span>{certificate.credentialId}</span></p>
            {certificate.date && <p>Completed {certificate.date}</p>}
          </details>
        ))}
      </div>
    </section>
  );
}

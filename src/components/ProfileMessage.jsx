import { personalInfo } from '../data/portfolio';

export function ProfileMessage({ hidden }) {
  return (
    <div className="profile-message" hidden={hidden}>
      <div className="profile-message-socials" role="group" aria-label="Social messaging">
        <a href={`https://wa.me/${personalInfo.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
          <span className="message-icon whatsapp-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 11.6a8 8 0 0 1-11.8 7.05L4 20l1.23-4.14A8 8 0 1 1 20 11.6Z" />
              <path d="M9 8.4c.4 3.3 2.24 5.15 5.5 5.6l.75-1.2M9 8.4l1.1-.65" />
            </svg>
          </span>
          WhatsApp
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="message-icon linkedin-icon" aria-hidden="true">in</span>
          LinkedIn
        </a>
        <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer">
          <span className="message-icon instagram-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="4" width="16" height="16" rx="5" />
              <circle cx="12" cy="12" r="3.5" />
              <circle cx="16.6" cy="7.4" r=".9" fill="currentColor" stroke="none" />
            </svg>
          </span>
          Instagram
        </a>
        <a href={`mailto:${personalInfo.email}`}>
          <span className="message-icon email-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </span>
          Email
        </a>
      </div>
    </div>
  );
}

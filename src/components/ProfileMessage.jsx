import { useState } from 'react';
import { personalInfo } from '../data/portfolio';

export function ProfileMessage({ hidden }) {
  const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const useEmailJS = [service, template, publicKey].every((value) => value?.trim() && !/^your[_-]/i.test(value.trim()));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Job opportunity');
  const [message, setMessage] = useState('');
  const [state, setState] = useState('ready');

  async function send(event) {
    event.preventDefault();
    if (state === 'sending' || !name.trim() || !message.trim()) return;

    const sender = name.trim();
    const replyTo = email.trim();
    const note = message.trim();
    const subject = `Portfolio inquiry — ${topic}`;
    const body = useEmailJS ? {
      service_id: service,
      template_id: template,
      user_id: publicKey,
      template_params: {
        name: sender,
        from_name: sender,
        email: replyTo,
        from_email: replyTo,
        reply_to: replyTo,
        title: subject,
        subject,
        message: `${note}\n\nFrom: ${sender}\nReply to: ${replyTo}`,
      },
    } : {
      name: sender,
      email: replyTo,
      topic,
      message: note,
      _subject: subject,
      _honey: new FormData(event.currentTarget).get('_honey'),
    };
    const endpoint = useEmailJS
      ? 'https://api.emailjs.com/api/v1.0/email/send'
      : `https://formsubmit.co/ajax/${personalInfo.email}`;

    setState('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error('Message delivery failed');
      if (!useEmailJS) {
        const result = await response.json();
        if (/activat|confirm/i.test(result?.message ?? '') && ![true, 'true'].includes(result?.success)) {
          setState('activation');
          return;
        }
        if (![true, 'true'].includes(result?.success)) throw new Error('Message delivery failed');
      }
      setMessage('');
      setState('sent');
    } catch {
      setState('failed');
    }
  }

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
      <form className="profile-message-form" onSubmit={send}>

        <input type="text" name="_honey" hidden autoComplete="off" tabIndex={-1} />
        <div className="profile-message-fields">
          <label>Name<input type="text" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} /></label>
          <label>Reply email<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        </div>
        <label>Topic
          <select value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option>Job opportunity</option>
            <option>Freelance project</option>
            <option>Something else</option>
          </select>
        </label>
        <label>Message<textarea rows={2} required maxLength={1500} value={message} onChange={(event) => setMessage(event.target.value)} /></label>
        <div className="profile-message-actions">
          <button className="button button-primary" type="submit" disabled={state === 'sending' || !name.trim() || !message.trim()}>
            {state === 'sending' ? 'Sending…' : 'Send to Rajat'}
          </button>
        </div>
        <p role="status">
          {state === 'sent' && 'Message submitted. Rajat can reply to the email you entered.'}
          {state === 'activation' && 'The form is awaiting inbox activation. Your message is still here.'}
          {state === 'failed' && 'Submission could not be confirmed. Your message is still here. Try again or use the Email link.'}
        </p>
      </form>
    </div>
  );
}

import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';
import { ProfileMessage } from './components/ProfileMessage';
import { personalInfo, projects } from './data/portfolio';

beforeEach(() => {
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test('keeps the resume downloads, primary project links, and contact actions', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Rajat Yadav' })).toBeVisible();
  const downloads = screen.getAllByRole('link', { name: 'Download resume' });
  expect(downloads).toHaveLength(2);
  for (const link of downloads) {
    expect(link).toHaveAttribute('href', '/Rajat_resume.pdf');
    expect(link).toHaveAttribute('download', personalInfo.resumeFilename);
  }
  for (const { title, demoLink, githubLink } of projects.slice(0, 4)) {
    expect(screen.getByRole('link', { name: `${title} live demo`, exact: true })).toHaveAttribute('href', demoLink);
    expect(screen.getByRole('link', { name: `${title} on GitHub` })).toHaveAttribute('href', githubLink);
  }
  expect(screen.getByRole('link', { name: personalInfo.email })).toHaveAttribute('href', `mailto:${personalInfo.email}`);
});

test('reveals and hides the additional portfolio project', async () => {
  const user = userEvent.setup();
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'View all projects' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('link', { name: 'Customer Churn Prediction on GitHub' })).toHaveAttribute('href', projects[4].githubLink);
  await user.click(toggle);
  expect(screen.queryByRole('heading', { name: 'Customer Churn Prediction' })).not.toBeInTheDocument();
});

test('closes the navigation disclosure on Escape and on section selection', async () => {
  const user = userEvent.setup();
  render(<App />);
  const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  const toggle = nav.getByRole('button', { name: 'Menu' });
  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await user.tab();
  expect(nav.getByRole('link', { name: 'Home' })).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await user.click(toggle);
  const work = nav.getByRole('link', { name: 'Work' });
  expect(work).toHaveAttribute('href', '#projects');
  await user.click(work);
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('answers a suggested question with a source when the AI endpoint is unavailable', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
  const showModal = vi.fn(function () { this.setAttribute('open', ''); });
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: showModal });
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: 'Ask Rajat AI, open chat' }));
  await user.click(screen.getByRole('button', { name: 'Programming languages' }));
  const conversation = screen.getByRole('log', { name: 'Conversation' });
  expect(await within(conversation).findByText(/JavaScript \(NectarNest\).*Python \(LeadFlow Pro\)/, { selector: 'p' })).toBeVisible();
  expect(within(conversation).getByRole('link', { name: 'Technical stack' })).toHaveAttribute('href', '#stack');

  await user.click(screen.getByText('Show source excerpts'));
  expect(within(conversation).getByText(/JavaScript \(NectarNest\)/, { selector: 'blockquote' })).toBeVisible();

  await user.type(screen.getByRole('textbox', { name: 'Ask about Rajat' }), 'What is his salary?{Enter}');
  expect(await within(conversation).findByText(/couldn’t find an answer/)).toBeVisible();
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
});

test('updates the live demo and source links when a featured project is selected', async () => {
  const user = userEvent.setup();
  render(<App />);
  const carousel = within(screen.getByRole('region', { name: 'Explore featured projects' }));

  await user.click(carousel.getByRole('button', { name: 'NectarNest' }));

  expect(carousel.getByRole('link', { name: 'NectarNest', exact: true })).toHaveAttribute('href', projects[2].demoLink);
  expect(carousel.getByRole('link', { name: 'View NectarNest source code' })).toHaveAttribute('href', projects[2].githubLink);
});

test('connects an explored skill to its portfolio project', async () => {
  const user = userEvent.setup();
  render(<App />);
  const stack = within(screen.getByRole('region', { name: 'Technical stack' }));

  await user.click(stack.getByRole('button', { name: 'Python' }));

  expect(stack.getByRole('button', { name: 'Python' })).toHaveAttribute('aria-pressed', 'true');
  expect(stack.getByRole('link', { name: 'LeadFlow Pro' })).toHaveAttribute('href', '#leadflow-pro');
  expect(screen.getByRole('heading', { name: 'LeadFlow Pro' }).closest('article')).toHaveAttribute('id', 'leadflow-pro');
});

test('submits a freelance inquiry without including chat history', async () => {
  vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service_test');
  vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template_test');
  vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'test-public-key');
  const send = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', send);
  const user = userEvent.setup();
  render(<ProfileMessage />);

  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Sample Recruiter');
  await user.type(screen.getByRole('textbox', { name: 'Reply email' }), 'recruiter@example.com');
  await user.selectOptions(screen.getByRole('combobox', { name: 'Topic' }), 'Freelance project');
  await user.type(screen.getByRole('textbox', { name: 'Message' }), 'I have a frontend project to discuss.');
  await user.click(screen.getByRole('button', { name: 'Send to Rajat' }));

  expect(await screen.findByText(/Message submitted/)).toBeVisible();
  const [[url, request]] = send.mock.calls;
  expect(url).toBe('https://api.emailjs.com/api/v1.0/email/send');
  expect(JSON.parse(request.body).template_params).toMatchObject({
    reply_to: 'recruiter@example.com',
    subject: 'Portfolio inquiry — Freelance project',
    message: 'I have a frontend project to discuss.\n\nFrom: Sample Recruiter\nReply to: recruiter@example.com',
  });
});

test('submits through FormSubmit when EmailJS uses placeholders and keeps Email separate', async () => {
  vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'your_service_id');
  vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'your_template_id');
  vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'your_public_key');
  const send = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: 'true' }) });
  vi.stubGlobal('fetch', send);
  const user = userEvent.setup();
  render(<ProfileMessage />);

  expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${personalInfo.email}`);
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Sample Recruiter');
  await user.type(screen.getByRole('textbox', { name: 'Reply email' }), 'recruiter@example.com');
  await user.type(screen.getByRole('textbox', { name: 'Message' }), 'I have a role to discuss.');
  await user.click(screen.getByRole('button', { name: 'Send to Rajat' }));

  expect(await screen.findByText(/Message submitted/)).toBeVisible();
  const [[url, request]] = send.mock.calls;
  expect(url).toBe(`https://formsubmit.co/ajax/${personalInfo.email}`);
  expect(JSON.parse(request.body)).toMatchObject({
    email: 'recruiter@example.com',
    message: 'I have a role to discuss.',
  });
});

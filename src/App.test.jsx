import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';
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
});

test('keeps the résumé downloads, primary project links, and contact actions', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Rajat Yadav' })).toBeVisible();
  const downloads = screen.getAllByRole('link', { name: 'Download résumé' });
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

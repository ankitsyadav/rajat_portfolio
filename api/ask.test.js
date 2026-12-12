import { afterEach, expect, test, vi } from 'vitest';

const env = { OPENROUTER_API_KEY: 'sk-or-mock' };

async function ask(answerRequest, question) {
  const response = { setHeader() {}, status() { return this; }, json(body) { return body; } };
  return answerRequest({ method: 'POST', headers: {}, body: { question } }, response, env);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  vi.resetModules();
});

test('reuses a sourced response before contacting OpenRouter again', async () => {
  const { answerRequest } = await import('./ask.js');
  const provider = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ choices: [{ message: { content: '{"answer":"Python in LeadFlow Pro.","sourceIds":["project-2"]}' } }] }),
  });
  vi.stubGlobal('fetch', provider);
  const question = 'Where did Rajat use Python?';

  expect((await ask(answerRequest, question)).mode).toBe('generated');
  expect((await ask(answerRequest, question)).mode).toBe('generated');
  expect(provider).toHaveBeenCalledTimes(1);
});

test('respects Retry-After and resumes provider requests once the cooldown expires', async () => {
  vi.useFakeTimers();
  const { answerRequest } = await import('./ask.js');
  const provider = vi.fn().mockResolvedValue({
    ok: false,
    status: 429,
    headers: { get: () => '30' },
  });
  vi.stubGlobal('fetch', provider);
  const question = 'Where did Rajat use Python?';

  expect((await ask(answerRequest, question)).mode).toBe('lookup');
  vi.advanceTimersByTime(29_000);
  expect((await ask(answerRequest, question)).mode).toBe('lookup');
  expect(provider).toHaveBeenCalledTimes(1);

  vi.advanceTimersByTime(1100);
  await ask(answerRequest, question);
  expect(provider).toHaveBeenCalledTimes(2);
});

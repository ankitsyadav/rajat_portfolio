import { useId, useRef, useState } from 'react';
import { ProfileMessage } from './ProfileMessage';
import { findProfileAnswer, profileSources } from '../data/profileKnowledge';

const suggestions = [
  { label: 'AI projects', question: 'What has Rajat built with AI?' },
  { label: 'Programming languages', question: 'What languages has Rajat used?' },
  { label: 'Skills with examples', question: 'Can you show evidence of Rajat’s skills?' },
  { label: 'Career journey', question: 'What is Rajat’s career journey?' },
];

export function ProfileAssistant() {
  const assistantRef = useRef(null);
  const inputId = useId();
  const historyRef = useRef(null);
  const inputRef = useRef(null);
  const activeRequest = useRef(null);
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState([]);
  const [pending, setPending] = useState(false);
  const [messageMode, setMessageMode] = useState(false);

  async function ask(value) {
    const prompt = value.trim();
    if (!prompt || activeRequest.current) return;
    const request = new AbortController();
    activeRequest.current = request;
    const previousQuestion = turns.at(-1)?.question ?? '';
    const answer = findProfileAnswer(prompt, previousQuestion);
    setQuestion('');
    setPending(true);
    setTurns((history) => [...history, { question: prompt }]);
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt, previousQuestion }),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(11500)]),
      });
      const reply = response.ok ? await response.json() : null;
      finish(request, typeof reply?.answer === 'string' && Array.isArray(reply.sourceIds) ? reply : answer);
    } catch {
      finish(request, answer);
    }
  }

  function startNewChat() {
    activeRequest.current?.abort();
    activeRequest.current = null;
    setQuestion('');
    setTurns([]);
    setPending(false);
    inputRef.current?.focus();
  }

  function finish(request, reply) {
    if (activeRequest.current !== request) return;
    activeRequest.current = null;
    setTurns((history) => history.map((turn, index) => index === history.length - 1 ? { ...turn, reply } : turn));
    setPending(false);
    requestAnimationFrame(() => {
      const history = historyRef.current;
      const latest = history?.querySelector('.assistant-turn:last-child');
      if (latest) history.scrollTop = latest.offsetTop;
    });
  }

  return (
    <>
      <button
        className="assistant-launcher"
        type="button"
        aria-label="Ask Rajat AI, open chat"
        aria-haspopup="dialog"
        aria-controls="ask-rajat"
        onClick={() => assistantRef.current.showModal()}
      >
        <span className="assistant-robot" aria-hidden="true">
          <span className="assistant-robot-antenna" />
          <span className="assistant-robot-face">
            <span className="assistant-robot-eye" />
            <span className="assistant-robot-eye" />
          </span>
        </span>
        <span className="assistant-launcher-label" aria-hidden="true">Ask Rajat AI</span>
      </button>
      <dialog ref={assistantRef} className="assistant-dialog" id="ask-rajat" aria-labelledby="assistant-title">
        <div className="assistant">
          <header className="assistant-header">
            <img className="assistant-portrait" src="/rajat-portrait.webp" width="48" height="48" alt="" />
            <div>
              <h2 id="assistant-title">Ask Rajat AI</h2>
              <p>Portfolio assistant</p>
            </div>
            {!messageMode && turns.length > 0 && (
              <button type="button" className="assistant-reset" aria-label="New chat" title="New chat" onClick={startNewChat}>↻</button>
            )}
            <button type="button" className="assistant-close" aria-label="Close assistant" onClick={() => assistantRef.current.close()}>×</button>
          </header>
          <div className="assistant-switch" role="group" aria-label="Contact options">
            <button type="button" aria-pressed={!messageMode} onClick={() => setMessageMode(false)}>Ask</button>
            <button type="button" aria-pressed={messageMode} onClick={() => setMessageMode(true)}>Message Rajat</button>
          </div>
          <div className="assistant-history" hidden={messageMode} ref={historyRef}>
            {turns.length > 0 && (
              <div className="assistant-log" role="log" aria-label="Conversation" tabIndex={0}>
                {turns.map(({ question: asked, reply }, index) => (
                  <div className="assistant-turn" key={index}>
                    <p className="assistant-question">{asked}</p>
                    {reply ? (
                      <>
                        <div className="assistant-response">
                          <p className="assistant-answer">{reply.answer}</p>
                          {reply.mode === 'generated' && <p className="assistant-generated">AI answer from portfolio sources</p>}
                        {reply.sourceIds.length > 0 && (
                          <div className="assistant-evidence">
                            <div className="assistant-sources" aria-label="Sources">
                            {profileSources.filter(({ id }) => reply.sourceIds.includes(id)).map(({ id, href, label }) => (
                              <a key={id} href={href} onClick={href.startsWith('#') ? () => assistantRef.current.close() : undefined} target={href.startsWith('#') ? undefined : '_blank'} rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a>
                            ))}
                            </div>
                            <details className="assistant-excerpts">
                              <summary>Show source excerpts</summary>
                              {profileSources.filter(({ id }) => reply.sourceIds.includes(id)).map(({ id, label, excerpt }) => (
                                <figure key={id}>
                                  <figcaption>{label}</figcaption>
                                  <blockquote>{excerpt}</blockquote>
                                </figure>
                              ))}
                            </details>
                          </div>
                        )}
                        </div>
                      </>
                    ) : <p className="assistant-answer">Looking through Rajat’s portfolio…</p>}
                  </div>
                ))}
              </div>
            )}
            {turns.length === 0 && (
              <div className="assistant-start">
                <p>Hi! What would you like to know about Rajat?</p>
                <div className="assistant-prompts" aria-label="Suggested questions">
                  {suggestions.map(({ label, question: suggestion }) => (
                    <button type="button" key={suggestion} onClick={() => ask(suggestion)}>
                      {label}<span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <ProfileMessage hidden={!messageMode} />
          <div className="assistant-composer" hidden={messageMode}>
            <form className="assistant-form" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
              <label className="visually-hidden" htmlFor={inputId}>Ask about Rajat</label>
              <input ref={inputRef} id={inputId} placeholder="Ask about Rajat…" maxLength={320} value={question} onChange={(event) => setQuestion(event.target.value)} />
              <button type="submit" aria-label="Send question" disabled={!question.trim() || pending}>↑</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}

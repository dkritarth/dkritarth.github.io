import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { AppLink } from './AppLink';

const EXAMPLES = [
  'What does Kritarth research?',
  'Which weather models does Kritarth study?',
  'What is Scopewatch?',
];
const MAX_LENGTH = 300;

type Source = { label: string; href: string };
type Exchange = { question: string; answer?: string; sources?: Source[]; error?: string };

const linkClass =
  'text-[14px] font-medium text-accent underline underline-offset-4 decoration-accent/50 hover:no-underline';

/**
 * Floating "Ask about my work" button and chat panel, shown on every page. Answers come from the
 * Worker (worker/ask.js). Each question is answered on its own; the list lives only in this tab.
 */
export const AskWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const lastRef = useRef<HTMLLIElement>(null);

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Show the start of the newest exchange, so long answers are read from the top.
  useEffect(() => {
    lastRef.current?.scrollIntoView({ block: 'nearest' });
  }, [exchanges, open]);

  const ask = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    setQuestion('');
    setLoading(true);
    setExchanges((prev) => [...prev, { question: text }]);
    let reply: Partial<Exchange>;
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }),
      });
      reply = await response.json();
    } catch {
      reply = { error: `Something went wrong. You can email ${CONTACT_INFO.email} instead.` };
    }
    setExchanges((prev) => [...prev.slice(0, -1), { question: text, ...reply }]);
    setLoading(false);
    inputRef.current?.focus();
  };

  const closeOnPhone = () => {
    if (window.matchMedia('(max-width: 639px)').matches) setOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 font-sans print:hidden">
      <div
        id="ask-panel"
        role="dialog"
        aria-label="Ask about my work"
        inert={!open}
        onKeyDown={(e) => {
          if (e.key === 'Escape') close();
        }}
        className={`absolute bottom-[68px] right-0 flex max-h-[min(560px,calc(100dvh-170px))] w-[min(380px,calc(100vw-40px))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-ink-300 bg-surface shadow-2xl transition duration-200 ease-out motion-reduce:transition-none ${
          open ? 'visible scale-100 opacity-100' : 'invisible translate-y-2 scale-95 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2 border-b border-ink-200 px-4 py-3">
          <Sparkles size={16} className="text-accent" aria-hidden />
          <p className="text-[15px] font-semibold text-ink-900">Ask about my work</p>
          <span className="rounded border border-ink-300 px-1.5 text-[12px] text-ink-600">AI</span>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
          {exchanges.length === 0 ? (
            <ul className="space-y-2">
              {EXAMPLES.map((example) => (
                <li key={example}>
                  <button
                    type="button"
                    onClick={() => void ask(example)}
                    className="w-full rounded-xl border border-ink-200 px-3.5 py-2.5 text-left text-[15px] text-ink-800 transition-colors hover:border-accent hover:text-ink-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {example}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-5">
              {exchanges.map((item, i) => (
                <li key={i} ref={i === exchanges.length - 1 ? lastRef : undefined} className="space-y-3">
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink-200 px-3.5 py-2 text-[15px] text-ink-900 [overflow-wrap:anywhere]">
                    {item.question}
                  </p>
                  {item.answer || item.error ? (
                    <div>
                      <p className="text-[15px] leading-relaxed text-ink-800">{item.answer ?? item.error}</p>
                      {item.sources && item.sources.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5">
                          {item.sources.map((source) => (
                            <li key={source.href} className="leading-snug">
                              {source.href.startsWith('/') ? (
                                <AppLink href={source.href} onClick={closeOnPhone} className={linkClass}>
                                  {source.label}
                                </AppLink>
                              ) : (
                                <a href={source.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                  {source.label}
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <p className="flex items-center gap-1.5 py-1">
                      <span className="sr-only">Looking through the site</span>
                      {[0, 150, 300].map((delay) => (
                        <span
                          key={delay}
                          className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
                          style={{ animationDelay: `${delay}ms` }}
                          aria-hidden
                        />
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <form
          className="px-3 pt-1"
          onSubmit={(e) => {
            e.preventDefault();
            void ask(question);
          }}
        >
          <div className="flex items-center gap-2 rounded-xl border border-ink-300 bg-ink-50 py-1.5 pl-3.5 pr-1.5 focus-within:border-accent">
            <input
              ref={inputRef}
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={MAX_LENGTH}
              aria-label="Your question"
              placeholder="Ask a question"
              className="min-w-0 flex-1 bg-transparent text-[16px] text-ink-900 placeholder:text-ink-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              aria-label="Send question"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-ink-50 transition-opacity disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowUp size={18} aria-hidden />
            </button>
          </div>
        </form>
        <p className="px-4 pb-3 pt-2 text-[12px] leading-snug text-ink-500">
          AI answers can be wrong. Questions go to Google Gemini and are not saved by this site.
        </p>
      </div>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? 'Close chat' : 'Ask about my work'}
        aria-expanded={open}
        aria-controls="ask-panel"
        className="group flex h-14 min-w-[56px] items-center justify-center rounded-full border border-ink-300 bg-surface px-[17px] text-ink-900 shadow-lg transition-colors duration-200 hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {open ? (
          <X size={20} aria-hidden />
        ) : (
          <>
            <Sparkles size={20} className="shrink-0 text-accent" aria-hidden />
            <span
              className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold opacity-0 transition-all duration-300 ease-out group-hover:ml-2.5 group-hover:max-w-[180px] group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-[180px] group-focus-visible:opacity-100 motion-reduce:transition-none"
              aria-hidden
            >
              Ask about my work
            </span>
          </>
        )}
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { AppLink } from './AppLink';

const EXAMPLES = [
  'What does Kritarth research?',
  'What is the mRehab award paper about?',
  'Has Kritarth worked with JAX?',
];
const MAX_LENGTH = 300;

type Source = { label: string; href: string };
type Reply = { question: string; answer?: string; sources?: Source[]; error?: string };

const linkClass =
  'text-[15px] font-semibold text-accent underline underline-offset-4 decoration-accent/60 hover:no-underline';

/** Home page box that answers questions about the site's content through the Worker (worker/ask.js). */
export const AskBox: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<Reply | null>(null);

  const ask = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    setQuestion(text);
    setLoading(true);
    setReply(null);
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }),
      });
      setReply({ question: text, ...(await response.json()) });
    } catch {
      setReply({ question: text, error: `Something went wrong. You can email ${CONTACT_INFO.email} instead.` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="ask-heading" className="rounded-xl border border-ink-200 bg-surface p-5 md:p-6">
      <h2 id="ask-heading" className="text-lg font-serif font-semibold text-ink-900">
        Ask about my work
      </h2>
      <form
        className="mt-3 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(question);
        }}
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={MAX_LENGTH}
          aria-label="Your question"
          placeholder="Ask about research, papers or projects"
          className="min-w-0 flex-1 rounded-lg border border-ink-300 bg-ink-50 px-4 py-3 text-[16px] text-ink-900 placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-ink-400"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink-900 px-5 py-3 text-[15px] font-semibold text-ink-50 transition-colors hover:bg-ink-800 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:ring-offset-2"
        >
          Ask{' '}
          {loading ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <ArrowRight size={16} aria-hidden />}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            disabled={loading}
            onClick={() => void ask(example)}
            className="rounded-lg border border-ink-200 px-3 py-1.5 text-left text-[14px] text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-ink-400"
          >
            {example}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {loading && <p className="mt-4 text-[16px] text-ink-600">Looking through the site...</p>}
        {reply && (
          <div className="mt-4 border-t border-ink-200 pt-4">
            <p className="text-[14px] text-ink-500">{reply.question}</p>
            <p className="mt-1.5 text-[16px] leading-relaxed text-ink-800">{reply.answer ?? reply.error}</p>
            {reply.sources && reply.sources.length > 0 && (
              <ul className="mt-3 flex flex-col items-start gap-1.5">
                {reply.sources.map((source) => (
                  <li key={source.href}>
                    {source.href.startsWith('/') ? (
                      <AppLink href={source.href} className={linkClass}>{source.label}</AppLink>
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
        )}
      </div>

      <p className="mt-4 text-[13px] text-ink-500">
        Answers are written by AI from this site and can be wrong. Questions are sent to Google Gemini. This site does
        not save them.
      </p>
    </section>
  );
};

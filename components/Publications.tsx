import React, { useState } from 'react';
import { Section } from './Section';
import { HeadingWave } from './WaveSurface';
import { PUBLICATIONS, PRESENTATIONS } from '../constants';
import type { Publication } from '../types';
import { ArrowUpRight, Check, ChevronDown, Copy, FileText, Mic2 } from 'lucide-react';

type FilterKey = 'all' | 'published' | 'preprint' | 'submitted';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'published', label: 'Published' },
  { key: 'submitted', label: 'Submitted / In Revision' },
  { key: 'preprint', label: 'Preprint / In Progress' },
];

function getFilterKey(pub: Publication): FilterKey {
  const s = pub.status?.toLowerCase() ?? '';
  if (s.includes('submitted') || s.includes('under review') || s.includes('revision')) return 'submitted';
  if (s.includes('preprint') || s.includes('progress')) return 'preprint';
  return 'published';
}

/** Bold names in the author string — the site owner, plus any equal-contribution co-authors. */
function AuthorList({ authors, equalContribution }: { authors: string; equalContribution?: string[] }) {
  const names = ['Dandapat,\\s*K\\.', ...(equalContribution ?? []).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))];
  const pattern = new RegExp(`(${names.join('|')}\\*?)`);
  const parts = authors.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        names.some((n) => new RegExp(`^${n}\\*?$`).test(part)) ? (
          <strong key={i} className="font-semibold text-ink-900">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

const STATUS_STYLES: Record<string, string> = {
  submitted: 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-400/10 dark:text-amber-300',
  revision: 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-400/10 dark:text-amber-300',
  review: 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-400/10 dark:text-amber-300',
  preprint: 'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-400/10 dark:text-sky-300',
};

function statusStyle(status?: string): string {
  const s = status?.toLowerCase() ?? '';
  for (const key of Object.keys(STATUS_STYLES)) {
    if (s.includes(key)) return STATUS_STYLES[key];
  }
  return 'border-ink-200 bg-ink-50 text-ink-700';
}

function CopyCitation({ citation }: { citation: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(citation);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // clipboard unavailable — no-op
        }
      }}
      className="inline-flex items-center gap-1.5 self-start rounded-md border border-ink-200 px-2.5 py-1 text-[14px] font-medium text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900"
    >
      {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
      {copied ? 'Copied' : 'Copy citation'}
    </button>
  );
}

const PubCard: React.FC<{ pub: Publication }> = ({ pub }) => {
  const [expanded, setExpanded] = useState(false);
  const hasDetail = Boolean(pub.abstract || pub.citation);

  return (
    <div className="group rounded-md border border-ink-200 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div>
            <h3 className="text-[16px] font-semibold leading-snug text-ink-900 mb-2">{pub.title}</h3>
            <p className="text-[16px] italic text-ink-600 mb-2 leading-relaxed">
              <AuthorList authors={pub.authors} equalContribution={pub.equalContribution} />
            </p>
            {pub.equalContribution && (
              <p className="mb-2 text-[14px] text-ink-500">
                * {pub.equalContribution.join(' and ')} contributed equally to this work.
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
              <span className="font-medium text-ink-800">{pub.venue}</span>
              <span className="text-ink-500">{pub.year}</span>
              {pub.status && (
                <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[14px] ${statusStyle(pub.status)}`}>
                  {pub.status}
                </span>
              )}
              {pub.award && (
                <span className="inline-flex items-center rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[14px] font-medium text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-400/10 dark:text-emerald-300">
                  {pub.award}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {pub.link && (
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[16px] font-semibold text-accent underline underline-offset-4 decoration-accent/60 hover:no-underline"
              >
                View paper <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
            {hasDetail && (
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="inline-flex items-center gap-1 text-[16px] font-medium text-ink-600 hover:text-ink-900"
              >
                {expanded ? 'Hide' : 'Abstract & citation'}
                <ChevronDown
                  size={14}
                  aria-hidden
                  className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
            )}
          </div>
        </div>

        {pub.poster && (
          <div className="flex shrink-0 flex-row items-start gap-3 sm:flex-col sm:items-center sm:gap-2">
            <a
              href={pub.poster.pdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open poster PDF for ${pub.title} (new tab)`}
              className="block w-28 overflow-hidden rounded-md border border-ink-200 bg-ink-50 shadow-sm transition-shadow hover:shadow-md sm:w-32"
            >
              {pub.poster.preview ? (
                <img
                  src={pub.poster.preview}
                  alt={`Poster for ${pub.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              ) : (
                <span className="flex aspect-[3/4] items-center justify-center text-ink-500">
                  <FileText size={28} aria-hidden />
                </span>
              )}
            </a>
            <a
              href={pub.poster.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-md border border-ink-200 px-2.5 py-1 text-[14px] font-medium text-ink-700 transition-colors hover:border-ink-400 hover:text-ink-900 sm:self-center"
            >
              <FileText size={13} aria-hidden />
              View poster (PDF)
            </a>
          </div>
        )}
      </div>

      {expanded && hasDetail && (
        <div className="mt-3 space-y-3 border-t border-ink-200 pt-3">
          {pub.abstract && (
            <p className="text-[16px] leading-relaxed text-ink-700">{pub.abstract}</p>
          )}
          {pub.citation && (
            <div className="space-y-1.5">
              <p className="rounded-md bg-ink-50 p-3 text-[14px] leading-relaxed text-ink-700">{pub.citation}</p>
              <CopyCitation citation={pub.citation} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const Publications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered = PUBLICATIONS.filter(
    (p) => activeFilter === 'all' || getFilterKey(p) === activeFilter,
  );

  // Group by year, descending
  const byYear = new Map<string, Publication[]>();
  for (const pub of filtered) {
    const list = byYear.get(pub.year) ?? [];
    list.push(pub);
    byYear.set(pub.year, list);
  }
  const grouped = [...byYear.entries()].sort(([a], [b]) => Number(b) - Number(a));

  return (
    <Section
      id="publications"
      title="Publications"
      subtitle="Papers, preprints, and demo tracks. My name is highlighted in each author list."
      className="bg-ink-50"
      backdrop={<HeadingWave kind="ripples" />}
    >
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => {
          const count =
            f.key === 'all'
              ? PUBLICATIONS.length
              : PUBLICATIONS.filter((p) => getFilterKey(p) === f.key).length;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-[16px] font-medium transition-colors ${
                activeFilter === f.key
                  ? 'border-ink-900 bg-ink-900 text-ink-50'
                  : 'border-ink-200 bg-surface text-ink-700 hover:border-ink-400'
              }`}
            >
              {f.label}
              <span
                className={`text-[14px] tabular-nums ${
                  activeFilter === f.key ? 'text-ink-50/70' : 'text-ink-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Publication cards grouped by year */}
      {grouped.length === 0 ? (
        <p className="text-ink-600 text-[16px]">No publications in this category.</p>
      ) : (
        <div className="space-y-10">
          {grouped.map(([year, pubs]) => (
            <div key={year}>
              <h2 className="mb-4 font-serif text-xl font-semibold text-ink-900 border-b border-ink-200 pb-2">
                {year}
              </h2>
              <div className="space-y-4">
                {pubs.map((pub, i) => (
                  <PubCard key={i} pub={pub} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Presentations */}
      <div className="mt-16">
        <h2 className="mb-6 flex items-center gap-2 font-serif text-xl font-semibold text-ink-900 border-b border-ink-200 pb-2">
          <Mic2 className="shrink-0 text-ink-700" size={20} aria-hidden />
          Presentations
        </h2>
        <div className="space-y-3">
          {PRESENTATIONS.map((pres, idx) => (
            <div key={idx} className="rounded-md border border-ink-200 bg-surface p-5 shadow-sm">
              <h3 className="text-[16px] font-semibold leading-snug text-ink-900">{pres.event}</h3>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-[14px] font-medium text-ink-800">
                  {pres.type}
                </span>
                <span className="text-[14px] tabular-nums text-ink-500">{pres.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

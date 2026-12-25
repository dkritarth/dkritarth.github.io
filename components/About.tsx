import React from 'react';
import { Section } from './Section';
import { HeadingWave } from './WaveSurface';
import {
  CONTACT_INFO,
  RESEARCH_PLACEMENTS,
  SKILLS,
  AWARDS,
  SERVICE,
  CERTIFICATIONS,
  RESEARCH_INTERESTS,
} from '../constants';
import { CredlyBadgeBlock } from './CredlyBadgeBlock';
import { AppLink } from './AppLink';
import { Trophy, Award, ExternalLink, BadgeCheck } from 'lucide-react';

const PENG_CREDLY_SUBPROJECTS =
  RESEARCH_PLACEMENTS.find((p) => p.organization.includes('Peng Research Lab'))?.subprojects.filter(
    (s) => s.credlyBadge,
  ) ?? [];

export const About: React.FC = () => {
  return (
    <Section
      id="about"
      title="About"
      subtitle="Background, research interests, education and experience, honors, and technical skills."
      backdrop={<HeadingWave kind="swell" />}
    >
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6 text-ink-800 leading-relaxed">
          <blockquote className="text-lg font-serif italic text-ink-700 border-l-[3px] border-ink-900 pl-5 py-1 bg-ink-100/50">
            {CONTACT_INFO.researchQuestion}
          </blockquote>
          {CONTACT_INFO.professionalSummary.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}


          <p>
            I also founded{' '}
            <a
              href={CONTACT_INFO.inferenceFoundry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-accent underline underline-offset-4 decoration-accent/60 hover:no-underline"
            >
              Inference Foundry <ExternalLink size={14} aria-hidden />
            </a>
            , an open-source initiative for reproducible scientific ML tooling (see{' '}
            <AppLink href="/projects/" className="font-medium text-accent underline underline-offset-4 decoration-accent/60">
              Projects
            </AppLink>
            ).
          </p>

          <p className="rounded-md border border-ink-200 bg-ink-100/50 px-4 py-3 text-[16px] text-ink-800">
            <span className="font-semibold text-ink-900">Open to collaboration. </span>
            {CONTACT_INFO.collaboration}{' '}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-semibold text-accent underline underline-offset-4 decoration-accent/60 hover:no-underline"
            >
              {CONTACT_INFO.email}
            </a>
          </p>

          <div className="mt-8">
            <h3 className="text-base font-semibold text-ink-900 mb-3 font-sans">Research interests</h3>
            <ul className="flex flex-wrap gap-2">
              {RESEARCH_INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="px-3 py-1.5 bg-surface border border-ink-200 text-[16px] text-ink-800 rounded-md"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-base font-semibold text-ink-900 mb-4 flex items-center gap-2 font-sans">
              <Trophy className="text-amber-800 dark:text-amber-400" size={18} aria-hidden />
              Honors &amp; awards
            </h3>
            <div className="grid gap-2">
              {AWARDS.map((award, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-surface border border-ink-200 rounded-md">
                  <span className="w-1.5 h-1.5 bg-ink-800 rounded-full shrink-0 mt-2" aria-hidden />
                  <span className="text-[16px] text-ink-800">{award}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-base font-semibold text-ink-900 mb-3 font-sans">Academic service</h3>
            <ul className="grid gap-2">
              {SERVICE.map((item) => (
                <li key={item} className="p-3 bg-surface border border-ink-200 rounded-md text-[16px] text-ink-800">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {PENG_CREDLY_SUBPROJECTS.length > 0 ? (
            <div className="mt-8">
              <h3 className="text-base font-semibold text-ink-900 mb-2 flex items-center gap-2 font-sans">
                <BadgeCheck className="text-ink-700" size={18} aria-hidden />
                Mentored Research credentials
              </h3>
              <p className="mb-4 text-[16px] text-ink-600 leading-relaxed">
                Verified UB Experiential Learning Network badges with Prof. Jiayu Peng — one per Peng lab
                project stream. Full write-ups on the{' '}
                <AppLink href="/research/" className="font-medium text-accent underline underline-offset-4 decoration-accent/60">
                  Research
                </AppLink>{' '}
                page.
              </p>
              <div className="grid gap-4">
                {PENG_CREDLY_SUBPROJECTS.map((sp) => (
                  <CredlyBadgeBlock
                    key={sp.id}
                    badge={sp.credlyBadge!}
                    title={sp.name}
                    compact
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8">
            <h3 className="text-base font-semibold text-ink-900 mb-4 flex items-center gap-2 font-sans">
              <Award className="text-ink-700" size={18} aria-hidden />
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-ink-50 border border-ink-200 rounded-md text-[14px] text-ink-800 leading-snug"
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-surface p-6 rounded-md border border-ink-200 sticky top-24 shadow-sm">
            <h3 className="text-base font-semibold text-ink-900 mb-5 font-sans border-b border-ink-200 pb-3">
              Skills &amp; tools
            </h3>
            <div className="space-y-5">
              {SKILLS.map((cat) => (
                <div key={cat.category}>
                  <h4 className="text-[13px] font-medium text-ink-500 uppercase tracking-wider mb-2">{cat.category}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 bg-ink-50 text-ink-800 text-[13px] rounded-md border border-ink-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

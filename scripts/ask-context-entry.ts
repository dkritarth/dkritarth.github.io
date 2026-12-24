/** Turns the site's public content into the fact sheet and link list used by worker/ask.js. */
import {
  AWARDS, CERTIFICATIONS, CONTACT_INFO, EDUCATION, PRESENTATIONS, PROFESSIONAL_EXPERIENCE, PROJECTS,
  PUBLICATIONS, RESEARCH_INTERESTS, RESEARCH_PLACEMENTS, SERVICE, SKILLS, getNewsByYear, formatNewsMonth,
} from '../constants';
import { getPublishedPosts } from '../blogPosts';

export type AskSource = { label: string; href: string };

export const sources: Record<string, AskSource> = {
  about: { label: 'About', href: '/about/' },
  research: { label: 'Research', href: '/research/' },
  publications: { label: 'Publications', href: '/publications/' },
  projects: { label: 'Projects', href: '/projects/' },
  news: { label: 'News', href: '/news/' },
  blog: { label: 'Blog', href: '/blog/' },
};

const lines: string[] = [];
const section = (title: string, id?: string) => lines.push('', `## ${title}${id ? ` [source: ${id}]` : ''}`);
const list = (items: string[]) => items.forEach((item) => lines.push(`- ${item}`));

section('Profile', 'about');
// Contact details are limited to email and location on purpose: no phone number.
lines.push(`${CONTACT_INFO.name}. ${CONTACT_INFO.title}. ${CONTACT_INFO.location}. Email: ${CONTACT_INFO.email}`);
lines.push(...CONTACT_INFO.professionalSummary, CONTACT_INFO.collaboration);
list(RESEARCH_INTERESTS);

section('Education', 'about');
for (const e of EDUCATION) lines.push(`${e.degree}, ${e.institution}, ${e.period}`, ...e.details.map((d) => `- ${d}`));

section('Research');
for (const place of RESEARCH_PLACEMENTS) {
  lines.push('', `${place.role}, ${place.organization}${place.previous ? ' (previous, undergraduate)' : ' (current)'}`);
  for (const sp of place.subprojects) {
    sources[sp.id] = { label: sp.name, href: `/research/#${sp.id}` };
    lines.push(`### ${sp.name}, ${sp.period} [source: ${sp.id}]`, ...sp.narrative);
    list(sp.technicalHighlights);
    lines.push(`Technologies: ${sp.technologies.join(', ')}`);
  }
}

section('Publications', 'publications');
PUBLICATIONS.forEach((p, i) => {
  const id = `paper-${i + 1}`;
  if (p.link) sources[id] = { label: p.title, href: p.link };
  lines.push(`### ${p.title}${p.link ? ` [source: ${id}]` : ''}`);
  lines.push(`Authors: ${p.authors} Venue: ${p.venue}, ${p.year}. Status: ${p.status ?? 'n/a'}.`);
  if (p.award) lines.push(p.award);
  if (p.abstract) lines.push(p.abstract);
});

section('Projects', 'projects');
for (const p of PROJECTS) {
  lines.push(`### ${p.title}, ${p.period}${p.featured ? ' (featured project)' : ''}`, ...p.description, `Technologies: ${p.technologies.join(', ')}`);
}

section('Teaching and other experience', 'about');
for (const job of PROFESSIONAL_EXPERIENCE) {
  lines.push(`${job.role}, ${job.organization}, ${job.period}`, ...job.description.map((d) => `- ${d}`));
}

section('Awards', 'about');
list(AWARDS);
section('Academic service', 'about');
list(SERVICE);
section('Talks', 'publications');
list(PRESENTATIONS.map((p) => `${p.type}, ${p.event}, ${p.date}`));
section('Skills', 'about');
list(SKILLS.map((s) => `${s.category}: ${s.skills.join(', ')}`));
section('Certifications', 'about');
list(CERTIFICATIONS);

section('News', 'news');
for (const { items } of getNewsByYear()) {
  list(items.map((n) => `${formatNewsMonth(n.month)} ${n.year}${n.undergraduate ? ' (undergraduate work)' : ''}: ${n.headline}${n.summary ? `. ${n.summary}` : ''}`));
}

section('Blog posts', 'blog');
for (const post of getPublishedPosts()) {
  const id = `post-${post.slug}`;
  sources[id] = { label: post.title, href: `/blog/${post.slug}/` };
  lines.push(`- ${post.title} (${post.date}): ${post.excerpt} [source: ${id}]`);
}

// Fixed definitions, because the model gets these wrong when it explains terms by itself.
section('Glossary');
list([
  'The PhD work in plain words: AI models now make many weather forecasts at once to show what could happen. Kritarth makes tiny, realistic changes to the starting weather and measures how much those forecasts change, especially the chance of extreme weather. This shows where the models can be fooled.',
  'Adversarial attack: a small, deliberate change to a model\'s input, chosen to change its output.',
  'Attack pipeline: code that creates adversarial attacks in order to test a model. It does not defend the model.',
  'Adversarial robustness: how well a model holds up against such changes. Kritarth studies this mainly by building attacks.',
  'Ensemble forecast: many forecasts of the same weather, used to show how uncertain the outcome is.',
  'Tails: the rare, extreme outcomes in a forecast.',
  'Initial conditions: the state of the atmosphere that a forecast starts from.',
  'Differentiable: built so that gradients can be computed through it, which shows how each input affects the output.',
  'Graph neural network (GNN): a neural network for data made of connected points, such as atoms in a material.',
  'Interatomic potential: a model that predicts the energy and forces between atoms.',
  'Kalman filter: a method for estimating motion from noisy sensor readings.',
]);

export const facts = lines.join('\n').trim();
export const email = CONTACT_INFO.email;

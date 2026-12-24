import type { NewsItem } from './types';
import { PENG_CREDLY_MLIP_UMA, PENG_CREDLY_PEROVSKITE_GNN } from './pengCredly';

/** Primary OralScan project site (ESC Group, UB). */
export const ORALSCAN_WEBSITE = 'https://oralscan.auspexmedix.com/';

/** Build a public URL for a news image under `public/data/news/<id>/`. */
export function newsImagePath(id: string, file: string): string {
  return `/data/news/${id}/${encodeURIComponent(file)}`;
}

/** Build a public URL for a file in `public/data/news/` (flat folder). */
export function newsMedia(file: string): string {
  return `/data/news/${encodeURIComponent(file)}`;
}

/**
 * News timeline data. Add `images` and `links` per item; drop photos into `public/data/news/<id>/`.
 * LinkedIn: paste the post URL with `kind: 'linkedin'`.
 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'nairr-annual-meeting-2027',
    year: 2026,
    month: 12,
    headline: 'Attending the NAIRR 2027 Annual Meeting in Washington, D.C., March 23 to 25, 2027',
    summary:
      'The annual meeting of the National Artificial Intelligence Research Resource (NAIRR), an invitation-only gathering held on behalf of the National Science Foundation. Our lab uses NAIRR computing time for ML weather model experiments.',
  },
  {
    id: 'vellum-beta-2026',
    year: 2026,
    month: 11,
    headline: 'Released the first public beta of Vellum, a desktop workspace for reading research papers',
    summary:
      'Vellum keeps papers, notes and highlights on your own computer and answers questions about a paper through your existing Codex or Claude plan. The beta runs on Apple Silicon Macs.',
    links: [
      { label: 'Project site', href: 'https://dkritarth.com/Vellum/', kind: 'website' },
      { label: 'Download beta', href: 'https://github.com/dkritarth/Vellum/releases/tag/v0.1.1-beta.1', kind: 'github' },
    ],
  },
  {
    id: 'scopewatch-xerj-corpus-hub-2026',
    year: 2026,
    month: 10,
    headline: 'Finished Scopewatch, a one-month hackathon build; its agent-deadline fix was selected for the XERJ Corpus Hub',
    summary:
      'Scopewatch is a pre-execution security gateway that checks AI-agent actions against their declared task scope before anything runs. XERJ, an open-source search engine for coding agents, picked the commit "fix(agent): reconcile review timeout and completion deadlines" (6 files, about 600 lines of Python with tests) for its public Corpus Hub, where coding agents look up working implementations with attribution.',
    images: [
      {
        src: newsImagePath('scopewatch-xerj-corpus-hub-2026', 'xerj-selection-email.webp'),
        alt: 'Email from the founder of XERJ saying the Scopewatch commit was reviewed and selected for the Corpus Hub, under the MIT licence with attribution',
        caption: 'XERJ selection email for the Scopewatch commit',
      },
      {
        src: newsImagePath('scopewatch-xerj-corpus-hub-2026', 'xerj-contributor-page-email.webp'),
        alt: 'Follow-up email announcing that the XERJ Corpus Hub contributor page for dkritarth is live',
        caption: 'Contributor page confirmation',
      },
    ],
    links: [
      { label: 'XERJ contributor page', href: 'https://hub.xerj.org/contributors/dkritarth', kind: 'website' },
      {
        label: 'Selected commit',
        href: 'https://github.com/dkritarth/scopewatch/commit/64176813f3847766bd2be167e5893ce3cf2c7f98',
        kind: 'github',
      },
      { label: 'Scopewatch project site', href: 'https://dkritarth.com/scopewatch/', kind: 'website' },
    ],
  },
  {
    id: 'context-kernel-2026',
    year: 2026,
    month: 7,
    headline: 'Built and deployed context-kernel, a self-hostable context-memory server for LLMs',
    summary:
      'Remote MCP server on Cloudflare Workers and KV serving hand-curated context to Claude Code, Desktop, and chat, with a two-token security model and manual promotion gate. Live with Bearer and OAuth auth verified end-to-end.',
    links: [
      { label: 'Project site', href: 'https://dkritarth.github.io/context-kernel/', kind: 'website' },
      { label: 'GitHub', href: 'https://github.com/dkritarth/context-kernel', kind: 'github' },
    ],
  },
  {
    id: 'mobicom-src-runner-up-2026',
    undergraduate: true,
    year: 2026,
    month: 10,
    headline: 'mRehab demo paper wins Runner-up Award at the ACM MobiCom 2026 Student Research Competition',
    summary:
      '"Demo: mRehab: A Clinically Grounded Smartphone System for Home Rehabilitation" received the Runner-up Award in the MobiCom 2026 Student Research Competition.',
    links: [
      { label: 'Demo paper (DOI)', href: 'https://doi.org/10.1145/3795866.3848473', kind: 'paper' },
      { label: 'Publications', href: '/publications/', kind: 'website' },
    ],
  },
  {
    id: 'humansys-2026-submissions',
    undergraduate: true,
    year: 2026,
    month: 10,
    headline: 'Two HumanSys workshop papers and a demo accepted at ACM MobiCom 2026',
    summary:
      '"Separating Safety from Preference in Clinical LLM Evaluation" and "From Community Feedback to Measurement Redesign: Iterating mRehab for Accessible Home-Based Stroke Rehabilitation" (co-first author with Emily Liu) are now published, with DOIs.',
    images: [
      {
        src: newsImagePath('humansys-2026-submissions', 'mrehab-kit.webp'),
        alt: 'The mRehab kit on a table: a box with the mRehab logo, a copper-colored 3D-printed cup with a smartphone showing the app, and a bowl on a mat',
        caption: 'mRehab: a smartphone app paired with 3D-printed functional objects for home-based stroke rehabilitation',
      },
      {
        src: newsImagePath('humansys-2026-submissions', 'separating-safety-figure-table.png'),
        alt: 'Flow diagram of the blinded collection workflow next to a table of cohort-specific rating rubrics',
        caption: 'Figure 2 and Table 1 from "Separating Safety from Preference in Clinical LLM Evaluation"',
      },
    ],
    links: [
      { label: 'HumanSys workshop', href: 'https://humansys-workshop.github.io/', kind: 'website' },
      { label: 'Separating Safety from Preference (DOI)', href: 'https://doi.org/10.1145/3842436.3843811', kind: 'paper' },
      { label: 'From Community Feedback to Measurement Redesign (DOI)', href: 'https://doi.org/10.1145/3842436.3843796', kind: 'paper' },
      { label: 'Publications', href: '/publications/', kind: 'website' },
    ],
  },
  {
    id: 'mrehab-ai-jmir-2026',
    year: 2026,
    month: 7,
    headline: 'Submitted mRehab voice-agent paper to JMIR',
    summary:
      '"Towards AI Agents for Intelligent Voice-Driven Interaction in a Home-Based Stroke Rehabilitation System" — hybrid on-device/cloud agent architecture for mobile rehabilitation apps.',
    links: [{ label: 'Publications', href: '/publications/', kind: 'website' }],
  },
  {
    id: 'oralscan-jmir-revision-2026',
    year: 2026,
    month: 7,
    headline: 'Rewriting OralScan community engagement study for resubmission to JMIR',
    links: [
      { label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' },
      { label: 'Publications', href: '/publications/', kind: 'website' },
    ],
  },
  {
    id: 'peng-lab-finished-2026',
    year: 2026,
    month: 6,
    headline: 'Finished undergraduate research work in the Peng Research Lab (Prof. Jiayu Peng)',
    summary: 'Wrapped up symmetry-aware GNN and equivariant MLIP/UMA project streams ahead of the PhD transition.',
    links: [
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
      { label: 'Research — Peng Lab projects', href: '/research/', kind: 'website' },
    ],
  },
  {
    id: 'paddockpsychrl-2026',
    year: 2026,
    month: 5,
    headline: 'Built PaddockPsychRL, a Formula 1-informed multi-agent reinforcement learning framework',
    summary:
      'Psych-conditioned MAPPO policies improved Strategy Resilience Score from 0.54 to 0.63 (+16.7%) under noisy multi-agent coordination.',
    links: [
      { label: 'Project write-up', href: 'https://dkritarth.com/PaddockPsychRL/', kind: 'website' },
      { label: 'GitHub', href: 'https://github.com/dkritarth/PaddockPsychRL', kind: 'github' },
    ],
  },
  {
    id: 'msu-phd-offer-2026',
    year: 2026,
    month: 3,
    headline: 'Accepted into the MSU CSE PhD program, joining the Data Mining Laboratory (Dr. Pang-Ning Tan)',
    summary: 'Joined MSU in August 2026 to study spatiotemporal ML, deep learning weather forecasting, and AI adversarial robustness.',
    images: [
      {
        src: newsMedia('MSU-offer-letter-screenshot.png'),
        alt: 'Screenshot of PhD admission offer letter from Michigan State University',
        caption: 'PhD admission — MSU Department of Computer Science and Engineering',
      },
    ],
    links: [
      { label: 'MSU CSE', href: 'https://www.cse.msu.edu/', kind: 'website' },
      { label: 'Data Mining Lab (Dr. Tan)', href: 'https://www.cse.msu.edu/~ptan/', kind: 'website' },
    ],
  },
  {
    id: 'msu-phd-joining-2026',
    year: 2026,
    month: 8,
    headline: 'Joining MSU CSE as a PhD student in the Data Mining Laboratory (Dr. Pang-Ning Tan)',
    images: [
      {
        // Remote for now: the build environment cannot download this host. Swap for a file under
        // public/data/news/ (via newsMedia) to avoid depending on the third-party CDN.
        src: 'https://snworksceo.imgix.net/tsn/dfba2eff-d5ff-4b13-a315-dbdefd4651f3.sized-1000x1000.jpeg?w=800&dpr=2&ar=16%3A9&fit=crop&crop=faces',
        alt: 'Entrance to the Michigan State University College of Engineering: red brick wall with the building name in metal letters, glass doors, and concrete steps',
        caption: 'Michigan State University College of Engineering',
      },
    ],
    links: [
      { label: 'MSU CSE', href: 'https://www.cse.msu.edu/', kind: 'website' },
      { label: 'Data Mining Lab (Dr. Tan)', href: 'https://www.cse.msu.edu/~ptan/', kind: 'website' },
    ],
  },
  {
    id: 'ub-bs-2026',
    year: 2026,
    month: 6,
    headline: 'Completing accelerated BS in Computer Science at University at Buffalo',
    images: [
      {
        src: newsMedia('honors-graduation-photo.jpg'),
        alt: 'Graduation photo at University at Buffalo',
      },
      {
        src: newsMedia('honors-graduation-photo-2.jpg'),
        alt: 'Honors graduation celebration at UB',
        caption: 'Accelerated three-year BS in Computer Science (AI specialization)',
      },
    ],
    links: [
      { label: 'UB Department of Computer Science', href: 'https://www.buffalo.edu/cas/computer-science.html', kind: 'website' },
    ],
  },
  {
    id: 'inference-foundry-2026',
    year: 2026,
    month: 5,
    headline: 'Launching Inference Foundry, an open research software initiative',
    summary: 'Reproducible ML inference tooling and shared contributor infrastructure for scientific ML.',
    images: [
      {
        src: newsMedia('inference-foundry-logo.jpg'),
        alt: 'Inference Foundry logo',
        caption: 'Open research software initiative for reproducible scientific ML',
      },
    ],
    links: [
      { label: 'Inference Foundry', href: 'https://inference-foundry.rweb.site/', kind: 'website' },
      { label: 'GitHub organization', href: 'https://github.com/dkritarth', kind: 'github' },
    ],
  },
  {
    id: 'ta-cse341-2026',
    year: 2026,
    month: 1,
    headline: 'Started TA role for CSE 341: Computer Architecture at UB',
    links: [{ label: 'UB CSE', href: 'https://www.buffalo.edu/cas/computer-science.html', kind: 'website' }],
  },
  {
    id: 'health-futures-2026',
    year: 2026,
    month: 4,
    headline: 'Second place ($1,000) at UB Health Futures Challenge for OralScan',
    summary:
      'ESC Lab announced OralScan’s second-place finish at the 2026 UB Health Futures Challenge for its potential in geriatric dental screening.',
    links: [
      {
        label: 'LinkedIn — ESC Lab (Health Futures)',
        href: 'https://www.linkedin.com/posts/embedded-sensing-and-computing-lab_we-are-thrilled-to-share-that-oralscan-took-activity-7462602815064961025-cHgO',
        kind: 'linkedin',
      },
      { label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' },
      {
        label: 'UB Health Futures announcement',
        href: 'https://www.buffalo.edu/entrepreneurship/connect/news.host.html/content/shared/www/studentlife/gateway-wide-content/announcements/current/health-futures-25.detail.html',
        kind: 'article',
      },
      {
        label: 'Health Futures Challenge (StartupTree)',
        href: 'https://ubuffalo.startuptree.co/event/s/4rCVkj4dBLVMbA6SWkwitZ/Health-Futures-Challenge---SP2025',
        kind: 'website',
      },
    ],
  },
  {
    id: 'mlip-uma-2025',
    year: 2025,
    month: 12,
    headline: 'Began equivariant MLIPs and UMA integration work in Peng Research Lab',
    links: [
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
      { label: 'MLIP alchemical framework (arXiv)', href: 'https://arxiv.org/abs/2404.10746', kind: 'paper' },
      { label: 'Universal atom model (arXiv)', href: 'https://arxiv.org/abs/2506.23971', kind: 'paper' },
    ],
  },
  {
    id: 'credly-mlip-uma-2026',
    year: 2026,
    month: 5,
    headline:
      'Earned UB ELN Mentored Research badge (Credly) — equivariant MLIPs and UMA with Prof. Jiayu Peng',
    summary:
      'Verified micro-credential issued May 11, 2026 for MLIP / universal atom model work in the Peng Research Lab, with project outcomes on UB Box.',
    credlyBadge: PENG_CREDLY_MLIP_UMA,
    links: [
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
      { label: 'Research — MLIP project', href: '/research/#mlip-uma-alchemical', kind: 'website' },
    ],
  },
  {
    id: 'ub-our-research-spotlight-2026',
    year: 2026,
    month: 5,
    headline: 'Featured on the UB Office for Undergraduate Research homepage with Prof. Jiayu Peng',
    summary:
      'Mentoring photo highlighted on the university undergraduate research site, showcasing faculty–student research partnerships.',
    images: [
      {
        src: newsMedia('UG-research-photo.png'),
        alt: 'Kritarth Dandapat and Prof. Jiayu Peng reviewing work on a laptop',
        caption:
          'Featured on the UB Office for Undergraduate Research homepage — May 2026',
      },
    ],
    links: [
      {
        label: 'UB Office for Undergraduate Research',
        href: 'https://www.buffalo.edu/undergrad-research.html',
        kind: 'website',
      },
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
    ],
  },
  {
    id: 'pearl-2025',
    year: 2025,
    month: 11,
    headline: 'Received PEARL undergraduate research award ($2,500) from UB ELN',
    images: [
      {
        src: newsMedia('Rceiving-PEARL-award.png'),
        alt: 'Receiving the PEARL undergraduate research award at UB',
        caption: 'PEARL Award — $2,500, Experiential Learning Network (November 2025)',
      },
    ],
    links: [
      {
        label: 'UB Experiential Learning Network',
        href: 'https://www.buffalo.edu/eln.html',
        kind: 'website',
      },
      {
        label: 'ELN project profile (materials ML)',
        href: 'https://www.buffalo.edu/eln/students/project-portal/host-page.host.html/content/shared/www/eln/project-portal/project-profiles/active-projects/ai-design-of-disordered-materials-for-clean-energy-and-sustainable-applications.detail.html',
        kind: 'website',
      },
    ],
  },
  {
    id: 'credly-perovskite-gnn-2025',
    year: 2025,
    month: 10,
    headline:
      'Earned UB ELN Mentored Research badge (Credly) — symmetry-aware GNNs for perovskites with Prof. Jiayu Peng',
    summary:
      'Verified micro-credential issued October 30, 2025 for perovskite ordering and AI-for-materials-science project outcomes in the Peng Research Lab.',
    credlyBadge: PENG_CREDLY_PEROVSKITE_GNN,
    links: [
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
      {
        label: 'GitHub: PerovskiteOrderingGCNNs',
        href: 'https://github.com/jiayu-peng-lab/PerovskiteOrderingGCNNs',
        kind: 'github',
      },
      { label: 'Research — perovskite GNNs', href: '/research/#perovskite-gnn', kind: 'website' },
    ],
  },
  {
    id: 'mrehab-2025',
    year: 2025,
    month: 11,
    headline: 'Joined mRehab telerehabilitation engineering at ESC Lab',
    links: [{ label: 'mRehab', href: 'https://mrehab.agency/', kind: 'website' }],
  },
  {
    id: 'peng-lab-2025',
    year: 2025,
    month: 6,
    headline: 'Joined Peng Research Lab as undergraduate researcher (symmetry-aware GNNs)',
    images: [
      {
        src: newsMedia('peng-research-lab-end-of-year-dinner.jpeg'),
        alt: 'Peng Research Lab end-of-year group dinner',
        caption: 'First end-of-year dinner with the Peng Research Lab',
      },
    ],
    links: [
      {
        label: 'LinkedIn — Peng Lab (end-of-year dinner)',
        href: 'https://www.linkedin.com/posts/jiayu-peng_a-great-way-to-close-out-the-yearour-first-activity-7405118724074074112-iDqL',
        kind: 'linkedin',
      },
      { label: 'Peng Research Lab', href: 'https://ubwp.buffalo.edu/jiayu-peng-lab/', kind: 'website' },
      { label: 'PerovskiteOrderingGCNNs', href: 'https://github.com/jiayu-peng-lab/PerovskiteOrderingGCNNs', kind: 'github' },
    ],
  },
  {
    id: 'orthoscan-2025',
    year: 2025,
    month: 2,
    headline: 'Started OrthoScan orthodontic remote monitoring at ESC Lab',
    summary:
      'ESC Lab introduced OrthoScan for at-home orthodontic progress tracking with intelligent imaging and millimeter-level measurement algorithms.',
    links: [
      {
        label: 'LinkedIn — ESC Lab (OrthoScan launch)',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7430804286709833728/',
        kind: 'linkedin',
      },
      { label: 'ESC Lab (Prof. Xu)', href: 'https://cse.buffalo.edu/~wenyaoxu/index.html', kind: 'website' },
    ],
  },
  {
    id: 'chemrxiv-2025',
    year: 2025,
    month: 11,
    headline: 'Co-authored paper on robotics and agentic AI for multimetallic catalyst discovery, published in AI Agent',
    links: [
      {
        label: 'AI Agent article',
        href: 'https://www.oaepublish.com/articles/aiagent.2025.07',
        kind: 'paper',
      },
      {
        label: 'Earlier ChemRxiv preprint',
        href: 'https://doi.org/10.26434/chemrxiv-2025-13n3f',
        kind: 'paper',
      },
    ],
  },
  {
    id: 'cybersecurity-2025',
    year: 2025,
    month: 7,
    headline: 'Placed 10th globally at Northeastern Cybersecurity C2C Finals',
    summary:
      'Competed in the 2025 INCS-CoE Country to Country CTF finals at Northeastern after qualifying earlier in the year.',
    images: [
      {
        src: newsMedia('C2C-CTF-image-1.jpeg'),
        alt: 'Country to Country CTF finals at Northeastern University',
      },
      {
        src: newsMedia('C2C-CTF-image-2 (team image).jpeg'),
        alt: 'C2C-CTF team Hasc11s at the competition',
        caption: 'Team Hasc11s — Jeremy, Tenzin, Roy, and Kritarth',
      },
      {
        src: newsMedia('C2C-CTF-image-3.jpeg'),
        alt: 'Cybersecurity C2C finals event',
      },
      {
        src: newsMedia('C2C-CTF-image-4.jpeg'),
        alt: 'Additional photo from the C2C-CTF finals at Northeastern',
      },
    ],
    links: [
      {
        label: 'LinkedIn — C2C-CTF finals',
        href: 'https://www.linkedin.com/posts/kritarth-dandapat_internationalcompetition-cybersecurity-ctf-ugcPost-7351704128718262272-9VMj/',
        kind: 'linkedin',
      },
      {
        label: 'C2C CTF 2025 results',
        href: 'https://c2c-ctf-2025.org/results',
        kind: 'website',
      },
    ],
  },
  {
    id: 'competitions-2024',
    year: 2024,
    month: 11,
    headline: 'Team member for OralScan at Agrusa CSE Innovation and Aging Innovations challenges',
    links: [{ label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' }],
  },
  {
    id: 'oralscan-pi-2024',
    year: 2024,
    month: 10,
    headline: 'Principal Investigator for OralScan at Community Champions for Disability Health Challenge',
    links: [{ label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' }],
  },
  {
    id: 'tutor-2024',
    year: 2024,
    month: 8,
    headline: 'Started tutor and peer-assisted leader role in statistics at UB',
    links: [
      {
        label: 'Tutoring & Academic Support Services',
        href: 'https://www.buffalo.edu/studentsuccess/tutoring.html',
        kind: 'website',
      },
    ],
  },
  {
    id: 'esc-oralscan-2024',
    year: 2024,
    month: 6,
    headline: 'Joined ESC Lab as research assistant; started OralScan mobile health AI',
    summary:
      'ESC Lab launched OralScan — an AI-powered smartphone app for guided intraoral imaging and geriatric oral health monitoring.',
    images: [
      {
        src: newsMedia('oralscan-image.png'),
        alt: 'OralScan infographic: EHR integration, mobile app, and AI-powered diagnostics',
        caption: 'OralScan system overview — patient app, EHR integration, and AI diagnostics',
      },
    ],
    links: [
      {
        label: 'LinkedIn — ESC Lab (OralScan launch)',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7430804267093053440/',
        kind: 'linkedin',
      },
      { label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' },
      { label: 'ESC Lab (Prof. Xu)', href: 'https://cse.buffalo.edu/~wenyaoxu/index.html', kind: 'website' },
    ],
  },
  {
    id: 'presentations-2025',
    year: 2025,
    month: 1,
    headline: 'Presented OralScan at CTSI clinical group and SUNY Undergraduate Research Conference',
    images: [
      {
        src: newsMedia('presenting-oralscan-ctsi-study.jpeg'),
        alt: 'Presenting the OralScan study to the CTSI research group',
        caption: 'Oral presentation and live demo — CTSI and SURC (January 2025)',
      },
    ],
    links: [
      { label: 'OralScan website', href: ORALSCAN_WEBSITE, kind: 'website' },
    ],
  },
  {
    id: 'arxiv-gnn-2025',
    year: 2025,
    month: 9,
    headline: 'Contributed benchmarking to arXiv paper on symmetry-aware GNNs for crystal ordering',
    links: [
      { label: 'arXiv:2409.13851', href: 'https://arxiv.org/abs/2409.13851', kind: 'paper' },
      { label: 'PerovskiteOrderingGCNNs', href: 'https://github.com/jiayu-peng-lab/PerovskiteOrderingGCNNs', kind: 'github' },
    ],
  },
  {
    id: 'nsdc-2023',
    year: 2023,
    month: 10,
    headline: 'Co-founded and launched UB chapter of the National Student Data Corps',
  },
  {
    id: 'ub-start-2023',
    year: 2023,
    month: 8,
    headline: 'Started BS in Computer Science (AI specialization) at University at Buffalo, SUNY',
    links: [
      { label: 'UB Department of Computer Science', href: 'https://www.buffalo.edu/cas/computer-science.html', kind: 'website' },
    ],
  },
];

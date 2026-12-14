// ─────────────────────────────────────────────────────────────
//  Edit everything about your portfolio from this one file.
//  Rules: no em dashes, no design claims, no made-up numbers.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Ruffy John A. Manito',
  shortName: 'Ruffy Manito',
  role: 'Web Developer & Project Technical Lead',
  location: 'Philippines',
  timezone: 'GMT+8',
  email: 'ruffy909@gmail.com',
  url: 'https://ruffy909.github.io',
  available: true, // shows "Available for projects" in the header
  headline: 'I build and lead funnels and websites',
  headlineTail: 'for agencies, from setup to launch day.',
  intro:
    'Project Technical Lead at Yes2Landing Page in Kuala Lumpur since 2020. I plan, build and ship landing pages, sales funnels and business sites, and guide the team that delivers them.',
  description:
    'Ruffy John A. Manito builds and leads funnels and websites for agencies on WordPress, Elementor, ClickFunnels and GoHighLevel.',
  photo: '', // e.g. '/ruffy.jpg' (put the file in /public). Empty shows a placeholder.
  resume: '', // e.g. '/resume.pdf' (put the file in /public). Empty hides the button.
  // Add LinkedIn here once you have the link, e.g. { label: 'LinkedIn', href: 'https://linkedin.com/in/...' }
  socials: [{ label: 'GitHub', href: 'https://github.com/ruffy909' }],
};

export const facts = [
  { value: '8+', label: 'years on the web' },
  { value: '2020', label: 'leading since' },
];

// Skill scale: level is 1-5 (5 = Expert, 4 = Advanced, 3 = Proficient).
// These are your own ratings: adjust any number and the bars update.
export const levelNames = ['', 'Beginner', 'Familiar', 'Proficient', 'Advanced', 'Expert'];

export const platforms = [
  { id: 'wordpress', name: 'WordPress', use: 'Sites', level: 5 },
  { id: 'elementor', name: 'Elementor', use: 'Page building', level: 5 },
  { id: 'clickfunnels', name: 'ClickFunnels', use: 'Funnels', level: 4 },
  { id: 'ghl', name: 'GoHighLevel', use: 'CRM & automation', level: 4 },
] as const;

export type PlatformId = (typeof platforms)[number]['id'];

export const otherSkills = [
  { name: 'Landing pages', level: 5 },
  { name: 'Responsive builds', level: 4 },
  { name: 'HTML & CSS', level: 4 },
  { name: 'SEO', level: 4 },
];

// Placeholder projects. Replace with your best real work when ready:
// add `live: 'https://...'` and `image: '/work/name.jpg'`, and remove `soon`.
export const projects: {
  title: string;
  platforms: PlatformId[];
  did: string;
  summary: string;
  live?: string;
  image?: string;
  soon?: boolean;
}[] = [
  {
    title: 'High-converting sales funnel',
    platforms: ['clickfunnels'],
    did: 'Build & launch',
    summary: 'Opt-in, sales and thank-you pages that turn visitors into leads and customers.',
    soon: true,
  },
  {
    title: 'Business website',
    platforms: ['wordpress', 'elementor'],
    did: 'Build & launch',
    summary: 'Fast, responsive company site with contact forms and on-page SEO.',
    soon: true,
  },
  {
    title: 'Funnel & CRM automation',
    platforms: ['ghl'],
    did: 'Pipelines & follow-up',
    summary: 'Lead-capture funnel connected to a CRM pipeline with automated email and SMS follow-up.',
    soon: true,
  },
  {
    title: 'Restaurant website',
    platforms: ['wordpress', 'elementor'],
    did: 'Build & launch',
    summary: 'Online menu, reservations form and an editor the owner can update without help.',
    soon: true,
  },
];

export const experience = [
  {
    role: 'Project Technical Lead',
    company: 'Yes2Landing Page',
    place: 'Kuala Lumpur, Malaysia',
    period: '2020 - Present',
    summary:
      'Leading the technical side of client projects: planning, building and launching landing pages, funnels and websites, and guiding the team from kickoff to delivery.',
  },
  {
    role: 'WordPress Web Developer',
    company: 'Night Birds Solutions',
    place: 'Philippines',
    period: '2018 - 2020',
    summary:
      'Built and maintained WordPress websites for clients, including themes, plugins, page builders and responsive layouts.',
  },
  {
    role: 'Customer Sales Representative',
    company: 'Panasiatic Solutions',
    place: 'Philippines',
    period: '2017 - 2018',
    summary:
      'Supported customers and drove sales, building the communication and client-handling skills I bring to every web project.',
  },
];

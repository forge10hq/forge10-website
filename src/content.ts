/**
 * Every editable value and all the copy on the site lives here.
 * Change a value, save, and the page updates. No component edits needed.
 *
 * Honesty rule: no invented customers, logos, testimonials, traction numbers or "trusted by".
 * The demo shortlist below is fictional and is always labelled as a demo on the page.
 */
export const site = {
  /** Public URL of the deployed site, no trailing slash. Used for canonical, Open Graph and the sitemap. */
  siteUrl: 'https://forge10-website.forge10hq.workers.dev',

  contactEmail: 'forge10hq@gmail.com',

  links: {
    /** "Try the demo": the fictional demo role's published shortlist in the live app. */
    demo: 'https://forge10-app.forge10hq.workers.dev/company/role?id=00000000-0000-4000-8000-00000000a001&tab=shortlist',
    linkedin: 'https://www.linkedin.com/company/forge10-ai',
  },

  meta: {
    title: 'Forge10: AI work-trials for Indian startups. Hire on real work, not resumes.',
    description:
      'Forge10 runs AI work-trials for Indian startups. Candidates solve a small piece of your real problem, AI screens their code with identity hidden and interviews them by voice about their own code, and you get a ranked top 10 with evidence.',
  },

  hero: {
    eyebrow: 'AI work-trials for Indian startups',
    lines: ['Hire on real work.', 'Not resumes.'],
    sub: 'Candidates solve a small piece of your real problem. AI screens the code with identity hidden, interviews each one by voice about what they built, and you get a ranked top 10 with the evidence.',
    status: 'Live product · free pilots open',
  },

  marquee: ['Real work', 'Redacted screening', 'AI voice interview', 'Top 10', 'College adds 0 points', 'Evidence, not vibes'],

  problem: {
    eyebrow: '01 / The problem',
    statement: '300 resumes. 2 offers.',
    intro: 'A familiar week for a founder hiring one junior developer.',
    numbers: [
      { value: 300, label: 'resumes for one role' },
      { value: 2, label: 'offers at the end' },
    ],
    points: [
      { title: 'Too many to read', body: 'Hundreds of applications for one seat. Most get a six-second skim, and good people get lost in the pile.' },
      { title: 'AI writes the applications', body: 'Cover letters and resumes now come out of the same tools. They all read well, so they stop telling you anything.' },
      { title: 'Resumes do not show skill', body: 'A college name and a list of keywords say nothing about whether someone can ship your feature next month.' },
    ],
  },

  how: {
    eyebrow: '02 / How it works',
    statement: 'Six steps. One real task.',
    steps: [
      { title: 'You share the role and a real problem', body: 'Tell us who you are hiring and one real problem from your product. About an hour of your time, once.' },
      { title: 'AI drafts a small work-trial', body: 'A focused challenge from your problem, with a scoring rubric. You review it and approve it before anyone sees it.' },
      { title: 'Builders solve it', body: 'Candidates build the solution and submit a public GitHub repo. Real code, not a quiz.' },
      { title: 'AI screens code and resume, identity hidden', body: 'Names, colleges, gender and city are redacted before any AI reads it. College never adds a single point.' },
      { title: 'AI voice interview about their own code', body: 'Each shortlisted builder explains their own decisions out loud. If someone cannot explain their own code, we flag it.' },
      { title: 'You get a top-10 shortlist', body: 'Ranked candidates with their code, the interview transcript, quoted evidence and every score. You make the final call.' },
    ],
    finale: {
      statement: 'Top 10. Proven.',
      sub: 'This is what lands in your inbox. Every score opens the code and the interview transcript behind it.',
      label: 'Demo · fictional candidates',
      cta: 'Open the demo shortlist',
    },
  },

  scoring: {
    eyebrow: '03 / The scoring',
    statement: 'Scored on the work.',
    weights: [
      { value: 30, label: 'Code quality', body: 'Structure, correctness and readability of the repo they submitted.' },
      { value: 30, label: 'Problem solving', body: 'Did it actually solve your problem, including the hard edge cases?' },
      { value: 25, label: 'Interview', body: 'Can they explain and defend their own code, out loud?' },
      { value: 15, label: 'Tests & docs', body: 'Tests that prove it works and a README a teammate can follow.' },
    ],
    resume: { value: 0, title: 'Resume adds no points.', body: 'We read it only for context and fit. College, gender and city never touch the score.' },
  },

  audience: {
    eyebrow: '04 / Who it is for',
    statement: 'Seed to Series A.',
    items: [
      { label: 'Stage', value: 'Seed to Series A Indian startups' },
      { label: 'Team', value: '5 to 50 people' },
      { label: 'Roles', value: 'Interns, freshers and 0–2 year developers' },
    ],
    notYet: { label: 'Not yet', value: 'Senior roles. We will tell you when we are ready for them.' },
  },

  pilot: {
    eyebrow: '05 / Free pilot',
    statement: 'Your first work-trial is free.',
    facts: [
      { value: 'Free', label: 'for our first startups' },
      { value: '~1 hour', label: 'of founder time, in total' },
      { value: '~10 days', label: 'to your top 10' },
    ],
    body: 'Tell us the role you are hiring for. We set up the work-trial with you, run it end to end, and send you the shortlist.',
    cta: 'Run a free pilot',
    mailSubject: 'Free Forge10 pilot',
  },

  footer: {
    kicker: 'Resume nahi, kaam bolta hai.',
  },
};

/** Fictional demo data, copied from the demo role in the live app. Always shown with a "demo" label. */
export const demoShortlist = {
  role: 'Junior Full-stack Developer',
  company: 'Demo startup',
  funnel: [
    { label: 'Registered', value: 16 },
    { label: 'Submitted', value: 12 },
    { label: 'Interviewed', value: 12 },
    { label: 'Shortlisted', value: 10 },
  ],
  top: [
    { rank: 1, name: 'Ananya R.', overall: 91, scores: [93, 90, 92, 85], strength: 'Pure allocation module with tests; idempotency keys for safe retries.', watch: 'No logging for failed bookings.' },
    { rank: 2, name: 'Mohit K.', overall: 87, scores: [88, 92, 80, 88], strength: 'Efficient SQL capacity checks; strong edge-case tests.', watch: 'Shallow on scaling past one database.' },
    { rank: 3, name: 'Sana F.', overall: 85, scores: [85, 84, 88, 80], strength: 'Excellent docs with trade-off notes; clear capacity logic.', watch: 'Most logic sits in one large file.' },
  ],
  rest: [
    { rank: 4, name: 'Rohit P.', overall: 81, note: 'Simple, solid tests; quiet in interview' },
    { rank: 5, name: 'Priya S.', overall: 80, note: 'Clear docs; missed duplicate handling' },
    { rank: 6, name: 'Arjun M.', overall: 76, note: 'Correct logic; in-memory lock limits scale' },
    { rank: 7, name: 'Kavya N.', overall: 75, note: 'Readable code; race condition not fixed' },
    { rank: 8, name: 'Imran H.', overall: 72, note: 'Tidy code; unclear on concurrency' },
    { rank: 9, name: 'Divya T.', overall: 71, note: 'Creative feature; booking race exists' },
    { rank: 10, name: 'Harsh V.', overall: 67, note: 'Basic functionality; missing key features' },
  ],
  scoreLabels: ['Code quality', 'Problem solving', 'Interview', 'Tests & docs'],
};

export const mailto = `mailto:${site.contactEmail}`;
export const pilotMailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(site.pilot.mailSubject)}`;

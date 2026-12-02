/**
 * Every editable value on the site lives here.
 * Change a value, save, and the page updates. No component edits needed.
 */
export const site = {
  /**
   * Public URL of the deployed site, no trailing slash. Used for Open Graph / share-preview links.
   * The only place to change it: switch to the real domain (e.g. 'https://forge10.in') when it's live.
   */
  siteUrl: 'https://forge10.forge10hq.workers.dev',

  founder: {
    name: '[YOUR NAME]',
    oneLiner: "[ONE LINE ABOUT YOU: what you study, what you've built, why you started Forge10]",
    /** Path to an image in /public, e.g. '/founder.jpg'. null shows the "[YOUR PHOTO]" placeholder. */
    photo: null as string | null,
  },

  contactEmail: '[YOUR EMAIL]',

  pricing: { pilotHackathon: '[YOUR PRICE]', perHire: '[YOUR FEE]' },

  links: { discord: '#', whatsapp: '#', instagram: '#', linkedin: '#', x: '#' },

  city: '[CITY]',

  season: {
    number: '01',
    hackathon: {
      name: '[HACKATHON NAME]',
      startup: '[STARTUP NAME]',
      role: '[ROLE]',
      qualifierDate: '[DATE]',
      finalCity: '[CITY]',
      sponsor: '[SPONSOR]',
    },
  },

  /** Empty → shows the three dashed "Your logo here" boxes. logo = path in /public, e.g. '/sponsors/acme.svg'. */
  sponsors: [] as { name: string; logo: string; url: string }[],

  faqs: [
    {
      q: 'Is Forge10 free for builders?',
      a: 'Yes, always. You never pay to compete. Startups and sponsors fund the hackathons.',
    },
    {
      q: 'Who can join?',
      a: 'College students, recent grads and self-taught builders from anywhere in India. Come solo or bring a team.',
    },
    {
      q: 'Is it online or offline?',
      a: 'Both. Qualifier rounds run online so anyone can take part. Finals happen offline with the startup founders.',
    },
    {
      q: 'Will I get a job?',
      a: 'The top 10 from every hackathon go straight to interviews with the startup. The final hire is their call, but your project stays in your portfolio either way.',
    },
    {
      q: 'I run a startup. How do I hire through Forge10?',
      a: 'Email us with the role you are hiring for. We are running pilot hackathons this season and will set up your first one with you.',
    },
  ],
};

export const mailto = `mailto:${site.contactEmail}`;

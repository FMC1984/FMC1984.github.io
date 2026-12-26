/**
 * Apps and tools built outside the case studies. Each line describes what the
 * code does today, and `status` says how far it got. Keep both honest.
 */

export interface App {
  name: string;
  summary: string;
  status: string;
  stack: string;
  /** Internal link, when the app has a case study. */
  href?: string;
}

export interface AppGroup {
  title: string;
  apps: App[];
}

export const appGroups: AppGroup[] = [
  {
    title: 'Marketing and client work',
    apps: [
      {
        name: 'CiteRoll',
        summary: 'Monitors how AI answer engines mention and cite apartment communities.',
        status: 'Deployed, not publicly launched',
        stack: 'Python, FastAPI, Next.js',
        href: '/work/ai-visibility-platform/',
      },
      {
        name: 'Brand Studio',
        summary:
          'Makes marketing graphics inside a brand’s approved rules. A design that breaks a locked rule does not export.',
        status: 'Working web and Mac app, not released',
        stack: 'TypeScript, React, Electron',
      },
      {
        name: 'Clear Cookie Consent',
        summary:
          'WordPress plugin for opt-in cookie banners, with consent-gated scripts, a tracker audit and optional Google Consent Mode v2.',
        status: 'Version 3',
        stack: 'PHP, WordPress, JavaScript',
      },
      {
        name: 'Social publishing workspace',
        summary:
          'Draft, review and schedule posts for LinkedIn, Instagram, Facebook and Google Business Profile.',
        status: 'Prototype',
        stack: 'Node.js, SQLite, Claude API',
      },
      {
        name: 'Photography studio CRM',
        summary:
          'Contacts, contracts, invoices and client galleries with print ordering, built for my own studio.',
        status: 'Runs locally',
        stack: 'Laravel, Livewire, SQLite',
      },
    ],
  },
  {
    title: 'Data and learning',
    apps: [
      {
        name: 'Household budget',
        summary:
          'Bank sync, budgets and cash-flow forecasts, with an AI assistant whose dollar figures are checked against the data.',
        status: 'Deployed for personal use',
        stack: 'React, Node.js, Plaid, Supabase',
      },
      {
        name: 'Skill Stack',
        summary: 'Interactive SQL and data courses that run your queries against a real PostgreSQL database.',
        status: 'In use, runs locally',
        stack: 'Next.js, PostgreSQL',
      },
      {
        name: 'RecallLab',
        summary:
          'Turns course materials into study notes, flashcards and practice exams using an AI model on your own computer.',
        status: 'In use, runs locally',
        stack: 'Python, Streamlit, Ollama',
      },
    ],
  },
  {
    title: 'Everyday life and community',
    apps: [
      {
        name: 'SunSprout',
        summary: 'Garden planner that turns an outlined space into sun estimates and plant matches that cite their sources.',
        status: 'Invite-only web test',
        stack: 'React Native, Expo, Supabase',
      },
      {
        name: 'Soccer club network',
        summary: 'Clubs claim a verified profile, then manage their teams and invite coaches.',
        status: 'In development',
        stack: 'Laravel, Livewire',
      },
      {
        name: 'Habla',
        summary: 'Beginner Spanish lessons, leaning Puerto Rican, with mastery tracking and spaced review.',
        status: 'Runs locally',
        stack: 'Next.js, SQLite',
      },
      {
        name: 'Wear What',
        summary: 'Mobile-first stylist that builds outfits from clothes you already own.',
        status: 'Early version',
        stack: 'Next.js, IndexedDB',
      },
      {
        name: 'Pretty Moody',
        summary: 'Private cycle tracker that gives a confidence level and a plain reason with each estimate.',
        status: 'Runs locally',
        stack: 'Next.js, SQLite, Electron',
      },
    ],
  },
];

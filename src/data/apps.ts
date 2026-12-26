/**
 * Apps and tools built outside the case studies. Each line describes what the
 * code does today, and `status` says how far it got. Keep both honest.
 */

import type { ArtName } from './art';

export interface App {
  name: string;
  /** The everyday problem the app answers. Leads every listing. */
  problem: string;
  /** One line for the homepage grid. */
  short: string;
  art: ArtName;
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
        problem: 'Is AI naming your property?',
        short: 'Tracks which communities AI answers mention and cite.',
        art: 'citeroll',
        summary: 'Monitors how AI answer engines mention and cite apartment communities.',
        status: 'Deployed, not publicly launched',
        stack: 'Python, FastAPI, Next.js',
        href: '/work/ai-visibility-platform/',
      },
      {
        name: 'Brand Studio',
        problem: 'Off-brand graphics slip through.',
        short: 'A design that breaks a locked brand rule won’t export.',
        art: 'brand',
        summary:
          'Makes marketing graphics inside a brand’s approved rules. A design that breaks a locked rule does not export.',
        status: 'Working web and Mac app, not released',
        stack: 'TypeScript, React, Electron',
      },
      {
        name: 'Clear Cookie Consent',
        problem: 'Trackers load before anyone says yes.',
        short: 'WordPress plugin that holds scripts until there’s consent.',
        art: 'cookie',
        summary:
          'WordPress plugin for opt-in cookie banners, with consent-gated scripts, a tracker audit and optional Google Consent Mode v2.',
        status: 'Version 3',
        stack: 'PHP, WordPress, JavaScript',
      },
      {
        name: 'Social publishing workspace',
        problem: 'Four platforms, four places to post.',
        short: 'Draft, review and schedule for all of them in one place.',
        art: 'social',
        summary:
          'Draft, review and schedule posts for LinkedIn, Instagram, Facebook and Google Business Profile.',
        status: 'Prototype',
        stack: 'Node.js, SQLite, Claude API',
      },
      {
        name: 'Photography studio CRM',
        problem: 'Contracts here, invoices there.',
        short: 'Clients, contracts, invoices and galleries together, for my own studio.',
        art: 'photo',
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
        problem: 'Can you trust AI with money?',
        short: 'Budgets and forecasts, with AI dollar figures checked against the data.',
        art: 'budget',
        summary:
          'Bank sync, budgets and cash-flow forecasts, with an AI assistant whose dollar figures are checked against the data.',
        status: 'Deployed for personal use',
        stack: 'React, Node.js, Plaid, Supabase',
      },
      {
        name: 'Skill Stack',
        problem: 'Reading about SQL isn’t practice.',
        short: 'Courses that run your queries on a real PostgreSQL database.',
        art: 'stack',
        summary: 'Interactive SQL and data courses that run your queries against a real PostgreSQL database.',
        status: 'In use, runs locally',
        stack: 'Next.js, PostgreSQL',
      },
      {
        name: 'RecallLab',
        problem: 'A pile of notes and an exam coming.',
        short: 'Makes flashcards and practice exams on your own computer.',
        art: 'recall',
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
        problem: 'What will grow in that spot?',
        short: 'Estimates the sun, then matches plants and cites its sources.',
        art: 'sun',
        summary: 'Garden planner that turns an outlined space into sun estimates and plant matches that cite their sources.',
        status: 'Invite-only web test',
        stack: 'React Native, Expo, Supabase',
      },
      {
        name: 'Soccer club network',
        problem: 'Which club profile is the real one?',
        short: 'Clubs claim a verified profile, then manage teams and invite coaches.',
        art: 'soccer',
        summary: 'Clubs claim a verified profile, then manage their teams and invite coaches.',
        status: 'In development',
        stack: 'Laravel, Livewire',
      },
      {
        name: 'Habla',
        problem: 'Where do you learn Puerto Rican Spanish?',
        short: 'Beginner lessons with mastery tracking and spaced review.',
        art: 'habla',
        summary: 'Beginner Spanish lessons, leaning Puerto Rican, with mastery tracking and spaced review.',
        status: 'Runs locally',
        stack: 'Next.js, SQLite',
      },
      {
        name: 'Wear What',
        problem: 'A full closet, nothing to wear.',
        short: 'Builds outfits from clothes you already own.',
        art: 'wear',
        summary: 'Mobile-first stylist that builds outfits from clothes you already own.',
        status: 'Early version',
        stack: 'Next.js, IndexedDB',
      },
      {
        name: 'Pretty Moody',
        problem: 'How sure is that prediction?',
        short: 'Private cycle tracker that shows its confidence and its reason.',
        art: 'moody',
        summary: 'Private cycle tracker that gives a confidence level and a plain reason with each estimate.',
        status: 'Runs locally',
        stack: 'Next.js, SQLite, Electron',
      },
    ],
  },
];

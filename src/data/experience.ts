/**
 * Experience and expertise data.
 *
 * Nothing here should contain a performance number that has not been verified.
 * Where a metric belongs but is not confirmed, the copy uses the literal
 * marker [ADD VERIFIED RESULT] so it is obvious on the page.
 */

export interface Role {
  org: string;
  orgUrl?: string;
  title: string;
  period: string;
  context: string;
  ownership: string[];
  selected: string[];
}

export const roles: Role[] = [
  {
    org: 'REACH by RentCafe / Yardi',
    orgUrl: 'https://www.rentcafe.com/digital-marketing/',
    title: 'Marketing Specialist, SEO & Digital Strategy',
    period: 'October 2022 – present',
    context:
      'Multi-location digital strategy across a portfolio of 40+ client websites, working as a strategic client partner rather than an execution resource — and as the person on the team who handles the technical implementation.',
    ownership: [
      'Digital strategy across a 40+ client website portfolio, aligning SEO, content, analytics, digital experience and paid-media insight with each client\'s business objectives',
      'Client partnership: translating performance data, competitive intelligence and shifting search behaviour into recommendations clients can act on',
      'SEO, GEO and AI-search strategy — crawlability and indexing, Core Web Vitals, structured data, site architecture, internal linking, E-E-A-T, and visibility across Google, AI Overviews, ChatGPT, Perplexity, Gemini and Claude',
      'Executive reporting: Looker Studio dashboards built on GA4 and Google Search Console data',
      'Integrated analysis of paid-search and campaign performance alongside organic and on-site behaviour',
      'Client consultation and training on Google Analytics, SEO strategy and marketing technology',
      'Local search and Google Business Profile optimization',
      'Standardized workflows, reporting processes, training materials and content optimization systems used across accounts',
      'Property onboarding, technical implementation and cross-device QA',
      'Team leadership: lead the 6-person training committee and train new Marketing Specialists',
    ],
    selected: [
      'Caught a dashboard panel that overstated organic cost per lead by more than 5x, by reconciling GA4, Search Console and CRM lead-source data',
      'Helped build a 37-criterion scoring rubric for an internal AI visibility audit covering reviews, social sentiment, listing consistency, site quality and content',
      'Track AI citations and share of voice with set prompt lists across ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews',
      'Turned recurring content and QA problems into custom Claude Skills with keyword limits, cannibalization checks and primary-source fact verification',
      'Managed a portfolio of approximately 46 properties at one point, each with its own site, market and competitive set',
      'Worked through onboarding and optimization at a cadence of roughly 20 properties per month, which required a documented, repeatable method rather than one-off work',
      'Built content and metadata patterns that hold up across many properties while staying specific to each market',
      'Built executive-ready Looker Studio dashboards on GA4 and Search Console data, so clients could see organic growth, engagement and optimization opportunities without needing an analyst to interpret them',
      'Wrote the SEO training curriculum for Marketing Specialists: introduction to SEO, technical SEO, local SEO, GEO and a five-step GA4 framework',
      'Created the standardized workflows and frameworks the team uses to deliver consistently across accounts',
      'Translated search performance data into prioritized recommendations for stakeholders who do not work in search',
    ],
  },
  {
    org: 'Douglas County Housing Partnership',
    title: 'Digital Strategy & Web Development (Freelance)',
    period: 'Freelance engagement',
    context:
      'Designed and built a custom website for a housing organization, owning the work end to end from architecture through implementation.',
    ownership: [
      'Information architecture and content organization',
      'UX decisions and page-level structure',
      'Custom website design and development',
      'On-page and technical SEO',
      'Digital strategy guidance for an organization without an in-house digital team',
      'AI-assisted development workflows where they shortened implementation time',
    ],
    selected: [
      'Turned a broad set of programs, resources and services into a navigable structure that a first-time visitor can follow',
      'Delivered a working website, not a specification — strategy, design decisions and implementation were the same engagement',
    ],
  },
  {
    org: 'Independent',
    title: 'CiteRoll — AI Visibility Platform',
    period: 'Built and deployed — pre-launch',
    context:
      'Designed and built a search-intelligence platform that measures how accurately and how often a property is represented inside AI-driven answer systems. Product thinking, measurement design and implementation — backend, frontend and data model.',
    ownership: [
      'Product strategy, measurement framework and system design',
      'Backend implementation: Python and FastAPI, SQLite with Alembic migrations, retrieval on ChromaDB, 1,049 automated tests',
      'Frontend implementation: a Next.js application organized around the questions a property team asks in order',
      'Data model with provenance on every ingested row — source, import method, covered date range and who confirmed each fact',
      'Integration model spanning GA4, Search Console, Google Business Profile and operator-recorded facts',
    ],
    selected: [
      'Defined the shift from "how do we rank?" to "how accurately and how often are we represented?" as four measurable signals with stated formulas, rather than one opaque score',
      'Built the measurement discipline into the code: every figure labelled by how it was obtained, causal claims gated by sample thresholds, and retests that can report no change',
    ],
  },
];

export interface EarlierRole {
  org: string;
  title: string;
  period: string;
  summary: string;
}

/** Previous positions, newest first. Kept to one line or two each. */
export const earlierRoles: EarlierRole[] = [
  {
    org: 'Pleasant Valley Recreation and Park District',
    title: 'Marketing Specialist',
    period: 'May 2022 – October 2022',
    summary:
      'Redesigned the district website so programs and registration were easier to find, and used Google Analytics to target program and event marketing.',
  },
  {
    org: 'Sachs Marketing Group',
    title: 'Account Executive, SEO Strategist',
    period: 'November 2021 – May 2022',
    summary:
      'Keyword research and on-page SEO for 10+ client accounts in medical, cosmetic and consumer industries, with ranking and competitor reporting.',
  },
  {
    org: 'DEX',
    title: 'Marketing Lead, Digital Growth',
    period: 'November 2020 – November 2021',
    summary:
      'Led a 3-person marketing team and owned search for the company website: technical SEO, content and Google Analytics reporting.',
  },
  {
    org: 'Hakuna Supply',
    title: 'Marketing Manager',
    period: 'May 2019 – October 2020',
    summary:
      'Led a 4-person marketing team across web, social and email, and managed the website\'s search performance.',
  },
  {
    org: 'Scratch and Peck Feeds',
    title: 'Marketing Coordinator',
    period: '2018 – 2019',
    summary: 'Marketing coordination.',
  },
  {
    org: 'Independent',
    title: 'SEO and AEO Consultant',
    period: '2013 – present',
    summary:
      'Ongoing independent search work, including SEO for my own portrait studio since 2013: audits, schema markup and redirects.',
  },
  {
    org: 'U.S. Navy',
    title: 'Aviation Warfare Systems Operator and RADAR Operator',
    period: '2003 – 2014',
    summary: 'Served in supervisory and instructor roles in aviation operations.',
  },
];

export interface Expertise {
  title: string;
  blurb: string;
  items: string[];
}

export const expertise: Expertise[] = [
  {
    title: 'Search Strategy',
    blurb: 'Organic growth planning grounded in intent, not keyword volume alone.',
    items: ['Search intent mapping', 'Content strategy', 'Internal linking', 'Metadata systems', 'Competitive analysis'],
  },
  {
    title: 'AI Search / GEO & AEO',
    blurb: 'Making a brand legible and citable to AI answer systems.',
    items: ['Entity clarity', 'Fact consistency across sources', 'Answer-retrievable content', 'Citation visibility', 'AI answer monitoring'],
  },
  {
    title: 'Technical SEO',
    blurb: 'The implementation layer, done hands-on.',
    items: ['Structured data / JSON-LD', 'Crawlability and indexation', 'Core Web Vitals', 'Image optimization', 'Site architecture'],
  },
  {
    title: 'Content Systems',
    blurb: 'Content patterns that scale across many pages without going generic.',
    items: ['Page templates and briefs', 'FAQ strategy', 'Local content frameworks', 'Editorial QA', 'AI-assisted drafting workflows'],
  },
  {
    title: 'Analytics',
    blurb: 'Reading performance data and turning it into decisions.',
    items: ['Google Analytics 4', 'Google Search Console', 'KPI definition', 'Organic visibility analysis', 'Reporting for non-specialists'],
  },
  {
    title: 'Digital Experience',
    blurb: 'Information architecture and UX decisions that support discovery.',
    items: ['Information architecture', 'User pathways', 'Conversion-oriented CTAs', 'Accessibility', 'Design-to-build execution'],
  },
];

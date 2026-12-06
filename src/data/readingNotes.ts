/**
 * Reading Notes Data
 * ------------------
 * Single source of truth for all books and research papers displayed in the
 * "Reading Notes" section of the portfolio.
 *
 * To add a new entry, copy one of the objects inside `READING_NOTES` below
 * and fill in each field:
 * - id: Unique URL-safe slug (e.g. 'nudge-thaler-sunstein')
 * - type: 'Book' | 'Research Paper'
 * - year: Year read or published (e.g. '2026')
 * - author: Author(s) or publication source
 * - category: Primary research domain (e.g. 'Behavioral Economics', 'Brand Science')
 * - title: Full title of the book or paper
 * - coreThesis: 1–2 sentence summary of the central argument
 * - keyTakeaways: Array of concise bullet takeaways
 * - appliedMarketingLens: How these findings inform your marketing research work
 */

export type ReadingNoteType = 'Book' | 'Research Paper';

export type ReadingNoteFilter = 'All' | ReadingNoteType;

export interface ReadingNote {
  /** Unique identifier used for accordion state and React keys */
  id: string;
  /** Format filter type: either "Book" or "Research Paper" */
  type: ReadingNoteType;
  /** Year read or published */
  year: string;
  /** Author name(s) or journal/synthesis attribution */
  author: string;
  /** Research discipline or thematic category */
  category: string;
  /** Title of the book or academic paper */
  title: string;
  /** Concise statement of the work's central argument */
  coreThesis: string;
  /** Structured bullet points capturing key empirical or theoretical findings */
  keyTakeaways: string[];
  /** Practical takeaway connecting the reading to consumer insights & research */
  appliedMarketingLens: string;
}

export const READING_NOTE_FILTERS: { id: ReadingNoteFilter; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Book', label: 'Books' },
  { id: 'Research Paper', label: 'Research Papers' },
];

export const READING_NOTES: ReadingNote[] = [
  {
    id: 'thinking-fast-and-slow',
    type: 'Book',
    year: '2026',
    author: 'Daniel Kahneman',
    category: 'Behavioral Economics',
    title: 'Thinking, Fast and Slow',
    coreThesis:
      'Most everyday buying choices are governed by fast, intuitive mental shortcuts (System 1) rather than slow, deliberate cost–benefit calculations (System 2).',
    keyTakeaways: [
      'Framing and anchoring strongly shift how consumers judge price fairness even when objective product value stays identical.',
      'Cognitive ease makes familiar, visually clean brands feel inherently more trustworthy than complex alternatives.',
      'Surveys must watch for substitution bias—respondents often answer an easier emotional question than the analytical one asked.',
    ],
    appliedMarketingLens:
      'Directly informs how I design non-leading survey items and evaluate why clear positioning reduces buyer friction.',
  },
  {
    id: 'how-brands-grow',
    type: 'Book',
    year: '2026',
    author: 'Byron Sharp',
    category: 'Brand Science',
    title: 'How Brands Grow: What Marketers Don’t Know',
    coreThesis:
      'Sustainable brand growth comes primarily from expanding market penetration among light buyers via mental and physical availability, rather than relying only on heavy-buyer loyalty.',
    keyTakeaways: [
      'Distinctive brand assets (colors, shapes, typography) help shoppers recognize a brand effortlessly at the moment of need.',
      'Empirical buyer patterns consistently follow predictable statistical laws like Double Jeopardy across categories.',
      'Reaching broad category buyers matters more for growth than hyper-narrow targeting alone.',
    ],
    appliedMarketingLens:
      'Encouraged me to ground brand analysis in empirical purchase patterns instead of unverified marketing myths.',
  },
  {
    id: 'paradox-of-choice-jam-study',
    type: 'Research Paper',
    year: '2026',
    author: 'Sheena Iyengar & Mark Lepper (JPSP)',
    category: 'Decision Behavior',
    title: 'When Choice Is Demotivating: Can One Desire Too Much of a Good Thing?',
    coreThesis:
      'While extensive product assortments initially attract more browsing attention, narrower curated sets drive substantially higher purchase conversion and post-choice satisfaction.',
    keyTakeaways: [
      'In the classic field experiment, 60% of shoppers stopped at a 24-option display vs. 40% at a 6-option display—yet conversion was 10x higher with 6 options.',
      'Choice overload increases anticipated regret, causing consumers to defer decisions altogether.',
      'Clear comparison criteria help reduce cognitive load when larger catalogs are unavoidable.',
    ],
    appliedMarketingLens:
      'Shapes how I evaluate consideration-stage friction in student buyer journeys and product comparison layouts.',
  },
  {
    id: 'online-review-credibility-genz',
    type: 'Research Paper',
    year: '2025',
    author: 'Consumer Research Literature Synthesis',
    category: 'Digital Trust',
    title: 'Perceived Credibility of Peer Reviews vs. Branded Content in Young Consumers',
    coreThesis:
      'Young digital buyers rely heavily on balanced, specific peer feedback—especially moderate or critical reviews—to verify claims before trusting branded campaigns.',
    keyTakeaways: [
      'Perfect 5.0 ratings with vague praise often trigger skepticism rather than confidence.',
      'Specific usage context (fit, durability, real photos) increases perceived helpfulness more than reviewer follower count.',
      'Transparent brand responses to constructive criticism can recover trust during the evaluation stage.',
    ],
    appliedMarketingLens:
      'Provides the theoretical backdrop for my study on how university students evaluate unfamiliar products online.',
  },
];

export type ProjectCategory = 'all' | 'coursework' | 'research' | 'self-study';

export interface CoreSkill {
  id: 'critical-thinking' | 'quantitative-mindset' | 'literature-synthesis' | 'self-learning';
  index: string;
  name: string;
  subtitle: string;
  position: 'top-left' | 'bottom-left' | 'top-right' | 'bottom-right';
  shortSummary: string;
  marketingApplication: string;
  practiceNote: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  focus: string;
  summary: string;
  image: string;
  imageAlt: string;
  objective: string;
  approach: string;
  roleAndContribution: string;
  keyTakeaways: string[];
  metrics: ProjectMetric[];
  skillsApplied: string[];
}

export const PROFILE = {
  fullName: 'Đỗ Ngọc Duy Anh',
  portraitSrc: '/assets/aistudio/3A8A4974-122__1__cb559305.jpeg',
  portraitAlt: 'Portrait of Đỗ Ngọc Duy Anh — First-year Marketing student at FPT University',
  email: 'dongocduyanh.ai@gmail.com',
  availability:
    'Open to Marketing internships, small content or consumer research collaborations, and connecting with professionals to learn from real-world experience.',
} as const;

export const CORE_SKILLS: CoreSkill[] = [
  {
    id: 'critical-thinking',
    index: '01.',
    name: 'Critical Thinking',
    subtitle: 'Analytical Lens',
    position: 'top-left',
    shortSummary: 'Asking focused questions and testing assumptions before drawing conclusions.',
    marketingApplication:
      'Evaluating why consumer behaviors emerge rather than relying on surface-level impressions.',
    practiceNote: 'Cross-checking real consumer responses against initial hypotheses.',
  },
  {
    id: 'quantitative-mindset',
    index: '02.',
    name: 'Quantitative Mindset',
    subtitle: 'Data & Logic',
    position: 'bottom-left',
    shortSummary: 'Interpreting survey numbers, patterns, and logical relationships objectively.',
    marketingApplication:
      'Structuring clean questionnaires, categorizing response datasets, and grounding insights in evidence.',
    practiceNote: 'Letting clear data trends guide conclusions before adding interpretation.',
  },
  {
    id: 'literature-synthesis',
    index: '03.',
    name: 'Literature Synthesis',
    subtitle: 'Structured Reading',
    position: 'top-right',
    shortSummary: 'Distilling academic readings, market reports, and case studies into clear frameworks.',
    marketingApplication:
      'Connecting consumer psychology theories with practical brand positioning and journey mapping.',
    practiceNote: 'Organizing key takeaways systematically to build reusable research notes.',
  },
  {
    id: 'self-learning',
    index: '04.',
    name: 'Self-Learning',
    subtitle: 'Active Growth',
    position: 'bottom-right',
    shortSummary: 'Exploring new resources proactively, practicing consistently, and learning from feedback.',
    marketingApplication:
      'Maintaining weekly research notes while building fluency in foundational survey and analysis tools.',
    practiceNote: 'Turning every classroom concept into a small hands-on exercise.',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coursework', label: 'Coursework' },
  { id: 'research', label: 'Research & Analysis' },
  { id: 'self-study', label: 'Self-Study' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'customer-persona-notebook',
    title: 'Customer Persona & Buying Journey Mapping for Ages 18–22',
    category: 'research',
    categoryLabel: 'Research & Analysis',
    period: 'Fall 2025',
    focus: 'Persona & Journey Mapping',
    summary:
      'An analytical exercise defining target student personas and key touchpoints from initial awareness through post-purchase feedback for study essentials.',
    image: '/src/assets/images/project_customer_persona_1795953847719.jpg',
    imageAlt: 'Archival index cards arranged in a minimalist grid with drafting pencil on linen surface',
    objective:
      'Build customer-centric thinking by articulating specific motivations, friction points, and discovery channels across distinct student segments.',
    approach:
      'Synthesized observation notes with classmates into 3 concrete buyer personas and mapped a 5-stage decision journey highlighting high-drop-off moments.',
    roleAndContribution:
      'Standardized each persona profile, identified hesitation gaps during the consideration stage, and proposed transparent comparison content.',
    keyTakeaways: [
      'Actionable personas focus on real behaviors and hesitations rather than surface demographics alone.',
      'Clear, honest comparisons earn the most confidence during the consideration stage.',
      'Visualizing journey stages cleanly helps a team reach alignment faster during group reviews.',
    ],
    metrics: [
      { label: 'Buyer personas', value: '03', context: 'Segmented by study & usage habits' },
      { label: 'Journey stages', value: '05', context: 'From awareness to repeat use' },
      { label: 'Touchpoints mapped', value: '12', context: 'Online & retail interactions' },
    ],
    skillsApplied: ['Teamwork', 'Critical Thinking', 'Communication'],
  },
];

export type ReadingNoteType = 'all' | 'book' | 'paper';

export interface ReadingNote {
  id: string;
  index: string;
  type: Exclude<ReadingNoteType, 'all'>;
  typeLabel: string;
  title: string;
  author: string;
  yearRead: string;
  topic: string;
  thesis: string;
  takeaways: string[];
  marketingLens: string;
}

export const READING_NOTE_FILTERS: { id: ReadingNoteType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'book', label: 'Books' },
  { id: 'paper', label: 'Research Papers' },
];

export const READING_NOTES: ReadingNote[] = [
  {
    id: 'thinking-fast-and-slow',
    index: '01.',
    type: 'book',
    typeLabel: 'Book',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    yearRead: '2026',
    topic: 'Behavioral Economics',
    thesis:
      'Most everyday buying choices are governed by fast, intuitive mental shortcuts (System 1) rather than slow, deliberate cost–benefit calculations (System 2).',
    takeaways: [
      'Framing and anchoring strongly shift how consumers judge price fairness even when objective product value stays identical.',
      'Cognitive ease makes familiar, visually clean brands feel inherently more trustworthy than complex alternatives.',
      'Surveys must watch for substitution bias—respondents often answer an easier emotional question than the analytical one asked.',
    ],
    marketingLens:
      'Directly informs how I design non-leading survey items and evaluate why clear positioning reduces buyer friction.',
  },
  {
    id: 'how-brands-grow',
    index: '02.',
    type: 'book',
    typeLabel: 'Book',
    title: 'How Brands Grow: What Marketers Don’t Know',
    author: 'Byron Sharp',
    yearRead: '2026',
    topic: 'Brand Science',
    thesis:
      'Sustainable brand growth comes primarily from expanding market penetration among light buyers via mental and physical availability, rather than relying only on heavy-buyer loyalty.',
    takeaways: [
      'Distinctive brand assets (colors, shapes, typography) help shoppers recognize a brand effortlessly at the moment of need.',
      'Empirical buyer patterns consistently follow predictable statistical laws like Double Jeopardy across categories.',
      'Reaching broad category buyers matters more for growth than hyper-narrow targeting alone.',
    ],
    marketingLens:
      'Encouraged me to ground brand analysis in empirical purchase patterns instead of unverified marketing myths.',
  },
  {
    id: 'paradox-of-choice-jam-study',
    index: '03.',
    type: 'paper',
    typeLabel: 'Research Paper',
    title: 'When Choice Is Demotivating: Can One Desire Too Much of a Good Thing?',
    author: 'Sheena Iyengar & Mark Lepper (JPSP)',
    yearRead: '2026',
    topic: 'Decision Behavior',
    thesis:
      'While extensive product assortments initially attract more browsing attention, narrower curated sets drive substantially higher purchase conversion and post-choice satisfaction.',
    takeaways: [
      'In the classic field experiment, 60% of shoppers stopped at a 24-option display vs. 40% at a 6-option display—yet conversion was 10x higher with 6 options.',
      'Choice overload increases anticipated regret, causing consumers to defer decisions altogether.',
      'Clear comparison criteria help reduce cognitive load when larger catalogs are unavoidable.',
    ],
    marketingLens:
      'Shapes how I evaluate consideration-stage friction in student buyer journeys and product comparison layouts.',
  },
  {
    id: 'online-review-credibility-genz',
    index: '04.',
    type: 'paper',
    typeLabel: 'Research Paper',
    title: 'Perceived Credibility of Peer Reviews vs. Branded Content in Young Consumers',
    author: 'Consumer Research Literature Synthesis',
    yearRead: '2025',
    topic: 'Digital Trust',
    thesis:
      'Young digital buyers rely heavily on balanced, specific peer feedback—especially moderate or critical reviews—to verify claims before trusting branded campaigns.',
    takeaways: [
      'Perfect 5.0 ratings with vague praise often trigger skepticism rather than confidence.',
      'Specific usage context (fit, durability, real photos) increases perceived helpfulness more than reviewer follower count.',
      'Transparent brand responses to constructive criticism can recover trust during the evaluation stage.',
    ],
    marketingLens:
      'Provides the theoretical backdrop for my study on how university students evaluate unfamiliar products online.',
  },
];

export const EDUCATION = {
  school: 'FPT University',
  major: 'Major: Marketing',
} as const;

export const INQUIRY_TYPES = [
  'Internship Opportunity',
  'Project Collaboration',
  'Networking & Learning',
  'Other',
] as const;

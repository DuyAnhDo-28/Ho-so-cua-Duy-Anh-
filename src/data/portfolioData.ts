export type ProjectCategory = 'all' | 'coursework' | 'research' | 'self-study';

export interface CoreSkill {
  id: 'communication' | 'teamwork' | 'critical-thinking' | 'self-learning';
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
    id: 'communication',
    index: '01.',
    name: 'Communication',
    subtitle: 'Clear Expression',
    position: 'top-left',
    shortSummary: 'Expressing ideas clearly, listening closely, and presenting with structure.',
    marketingApplication:
      'Turning research notes into concise, relatable messaging across written content and class presentations.',
    practiceNote: 'Prioritizing clear structure and audience-first language over jargon.',
  },
  {
    id: 'teamwork',
    index: '02.',
    name: 'Teamwork',
    subtitle: 'Collaboration',
    position: 'bottom-left',
    shortSummary: 'Collaborating smoothly, respecting diverse views, and staying aligned on deadlines.',
    marketingApplication:
      'Coordinating tasks, synthesizing brainstorming sessions, and connecting research with final presentation decks.',
    practiceNote: 'Aligning on shared goals and clear responsibilities from day one.',
  },
  {
    id: 'critical-thinking',
    index: '03.',
    name: 'Critical Thinking',
    subtitle: 'Analytical Lens',
    position: 'top-right',
    shortSummary: 'Asking focused questions and testing assumptions before drawing conclusions.',
    marketingApplication:
      'Breaking down why campaigns work—or fall flat—rather than relying on surface-level impressions.',
    practiceNote: 'Cross-checking real consumer responses against initial hypotheses.',
  },
  {
    id: 'self-learning',
    index: '04.',
    name: 'Self-Learning',
    subtitle: 'Active Growth',
    position: 'bottom-right',
    shortSummary: 'Exploring new resources proactively, practicing consistently, and learning from feedback.',
    marketingApplication:
      'Maintaining weekly case study notes while building fluency in foundational content, survey, and design tools.',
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

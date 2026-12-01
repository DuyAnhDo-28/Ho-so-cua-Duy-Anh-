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
    id: 'brand-positioning-coffee',
    title: 'Brand Positioning Analysis of a Local Specialty Coffee Chain',
    category: 'coursework',
    categoryLabel: 'Coursework',
    period: 'Spring 2026',
    focus: 'Brand Positioning & 4Ps',
    summary:
      'A Principles of Marketing team assignment examining how a domestic Vietnamese coffee brand sustains a distinct identity in a crowded beverage market.',
    image: '/src/assets/images/project_brand_positioning_1795953845156.jpg',
    imageAlt: 'Brand strategy notebook beside a matte ceramic coffee cup on a pale stone desk',
    objective:
      'Understand how businesses build lasting differentiation by applying STP (Segmentation, Targeting, Positioning) and the 4Ps framework to a real-world brand.',
    approach:
      'Observed in-store experiences across 3 locations, comparing pricing tiers, store atmosphere, and social media voice against two direct mid-range competitors.',
    roleAndContribution:
      'Led competitor comparison synthesis, structured the perceptual positioning map, and presented the messaging improvement recommendations to the class.',
    keyTakeaways: [
      'Clear positioning gives customers a memorable reason to return beyond short-term price promotions.',
      'Consistency across packaging, staff interactions, and social channels shapes overall brand trust.',
      'Applying critical questioning helped our team separate personal taste from actual customer preferences.',
    ],
    metrics: [
      { label: 'Brands benchmarked', value: '03', context: 'Mid-range specialty segment' },
      { label: 'Core frameworks', value: 'STP · 4Ps', context: 'Applied directly from coursework' },
      { label: 'Team size', value: '05', context: 'Completed over 3 weeks' },
    ],
    skillsApplied: ['Critical Thinking', 'Teamwork', 'Communication'],
  },
  {
    id: 'genz-shopping-behavior',
    title: 'How Gen Z Students Discover & Evaluate New Products Online',
    category: 'research',
    categoryLabel: 'Research & Analysis',
    period: 'Q1 2026',
    focus: 'Consumer Behavior',
    summary:
      'A small-scale student study exploring what drives first- and second-year university students to trust an unfamiliar product seen on social platforms.',
    image: '/src/assets/images/project_genz_research_1795953846131.jpg',
    imageAlt: 'Printed consumer research charts, glasses, and silver observation notebook on a grey desk',
    objective:
      'Compare the influence of peer reviews and organic user videos against official brand advertisements in student purchase decisions.',
    approach:
      'Designed a 12-question neutral survey via Google Forms paired with 10 quick qualitative interviews to uncover the reasoning behind survey patterns.',
    roleAndContribution:
      'Authored non-leading survey items, cleaned and categorized responses in Google Sheets, and compiled a concise 6-page insight summary.',
    keyTakeaways: [
      'Short, neutrally worded survey questions significantly improve response honesty and completion.',
      'Students frequently check critical reviews first before trusting promotional product videos.',
      'Pairing simple quantitative data with a handful of interviews reveals far sharper consumer insights.',
    ],
    metrics: [
      { label: 'Valid survey responses', value: '120', context: 'University students aged 18–21' },
      { label: 'Follow-up interviews', value: '10', context: 'Exploring purchase trust triggers' },
      { label: 'Key insight themes', value: '04', context: 'Distilled into a concise report' },
    ],
    skillsApplied: ['Critical Thinking', 'Self-Learning', 'Communication'],
  },
  {
    id: 'social-content-plan-30d',
    title: '30-Day Content Calendar for a Minimalist Stationery Concept',
    category: 'self-study',
    categoryLabel: 'Self-Study',
    period: 'Q2 2026',
    focus: 'Content Planning',
    summary:
      'A self-directed mock project practicing how to structure content pillars, weekly publishing schedules, and short-form video scripts around mindful note-taking.',
    image: '/src/assets/images/project_social_content_1795953848384.jpg',
    imageAlt: 'Editorial workspace with storyboard cards, matte black smartphone, and layout notes',
    objective:
      'Practice the end-to-end editorial planning workflow—from awareness goals to weekly topic cadence—for a clean, design-led stationery concept.',
    approach:
      'Organized topics into 3 pillars (Desk Rituals · Better Study Notes · Paper Craftsmanship), drafting 12 sample posts and 6 short-form video hooks.',
    roleAndContribution:
      'Managed the full concept independently, building the content calendar in Notion and creating clean visual post templates in Canva.',
    keyTakeaways: [
      'Well-defined content pillars keep messaging cohesive and eliminate blank-page friction across 30 days.',
      'The opening 3 seconds of short-form content perform best when leading with a relatable habit rather than a sales pitch.',
      'Reviewing drafts after a 24-hour pause consistently improves clarity and cuts unnecessary fluff.',
    ],
    metrics: [
      { label: 'Planning horizon', value: '30 Days', context: 'Structured across 3 content pillars' },
      { label: 'Sample assets drafted', value: '18', context: '12 social posts & 6 short scripts' },
      { label: 'Tools practiced', value: '03', context: 'Notion · Canva · CapCut' },
    ],
    skillsApplied: ['Self-Learning', 'Communication'],
  },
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

export type ProjectCategory = 'all' | 'coursework' | 'research' | 'self-study';

export interface CoreSkill {
  id: 'quantitative-research' | 'data-extraction' | 'consumer-insights' | 'literature-review';
  index: string;
  name: string;
  subtitle: string;
  position: 'top-left' | 'bottom-left' | 'top-right' | 'bottom-right';
  shortSummary: string;
  marketingApplication: string;
  practiceNote: string;
}

export interface ProjectSection {
  index: string;
  heading: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  focus: string;
  cardMetadata?: string[];
  recognition: string;
  summary: string;
  image: string;
  imageAlt: string;
  sections: ProjectSection[];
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
    id: 'quantitative-research',
    index: '01.',
    name: 'Quantitative Research',
    subtitle: 'Survey Design & Data Logic',
    position: 'top-left',
    shortSummary: 'Structuring unbiased questionnaires, sampling logic, and clean quantitative analysis.',
    marketingApplication:
      'Turning survey datasets into measurable patterns for buyer segmentation and positioning.',
    practiceNote: 'Validating assumptions with clean response data before drawing conclusions.',
  },
  {
    id: 'data-extraction',
    index: '02.',
    name: 'Data Extraction',
    subtitle: 'Python & Web Scraping',
    position: 'bottom-left',
    shortSummary: 'Collecting and structuring public market, review, and product datasets with Python.',
    marketingApplication:
      'Automating secondary data gathering to track pricing, feedback trends, and competitor signals.',
    practiceNote: 'Building clean, reproducible datasets for downstream market analysis.',
  },
  {
    id: 'consumer-insights',
    index: '03.',
    name: 'Behavioral Mapping',
    subtitle: 'Sentiment & Trend Analysis',
    position: 'top-right',
    shortSummary: 'Decoding decision drivers, friction points, and sentiment across customer journeys.',
    marketingApplication:
      'Translating behavioral observations and review sentiment into actionable brand recommendations.',
    practiceNote: 'Connecting what consumers say with how they actually evaluate choices.',
  },
  {
    id: 'literature-review',
    index: '04.',
    name: 'Literature Review',
    subtitle: 'Structured Synthesis',
    position: 'bottom-right',
    shortSummary: 'Distilling academic journals, consumer psychology papers, and market reports into frameworks.',
    marketingApplication:
      'Grounding research hypotheses in empirical marketing science and behavioral economics.',
    practiceNote: 'Maintaining structured, reusable reading notes across core marketing studies.',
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
    id: 'cpt-postpartum-depression',
    title:
      'Applying Cognitive Processing Therapy (CPT) to Support Mothers with Postpartum Depression',
    category: 'research',
    categoryLabel: 'Behavioral Research',
    period: 'Hai Phong STEM 1st Prize',
    focus: 'CPT',
    recognition: '1st Prize — Hai Phong STEM Competition',
    summary:
      'An applied behavioral research project conducted in collaboration with a medical doctor, investigating how Cognitive Processing Therapy (CPT) helps postpartum mothers reframe negative thought patterns and overcome barriers to support.',
    image: '/assets/aistudio/1776955171327_938efc78.jpg',
    imageAlt:
      'Đỗ Ngọc Duy Anh and Team Technolian presenting the Mommy Care behavioral research project at the STEM competition',
    sections: [
      {
        index: '01.',
        heading: 'Research Context',
        body: 'Postpartum depression is often under-addressed due to social stigma and internalized guilt, preventing mothers from seeking timely psychological support.',
      },
      {
        index: '02.',
        heading: 'Methodology & Expert Collaboration',
        body: 'Studied the framework of Cognitive Processing Therapy (CPT) to identify and restructure cognitive "stuck points." Collaborated with a medical doctor to ensure clinical accuracy, ethical sensitivity, and practical applicability for postpartum mothers.',
      },
      {
        index: '03.',
        heading: 'Behavioral Insights',
        body: 'Addressing cognitive distortions and self-blame is critical before behavioral change can occur. Structured, empathetic intervention frameworks significantly lower psychological resistance to seeking help.',
      },
      {
        index: '04.',
        heading: 'Outcome & Recognition',
        body: 'Awarded First Prize at the STEM Competition in Hai Phong City. Strengthened my foundation in human-centered research, qualitative synthesis, and translating complex psychological insights into structured solutions.',
      },
    ],
  },
  {
    id: 'edufuture-ai-prototype',
    title: 'EDUFUTURE: AI-Assisted Educational Web Prototype',
    category: 'self-study',
    categoryLabel: 'EdTech & AI Prototyping',
    period: 'ICIA 2025 Finalist',
    focus: 'User-Centered Design',
    recognition: 'Onsite Finalist — ICIA 2025 (HCMC)',
    summary:
      'An AI-integrated educational web prototype designed to support personalized learning experiences, selected as an onsite finalist at the International Creativity and Innovation Award (ICIA) 2025 in Ho Chi Minh City.',
    image: '/assets/aistudio/ICIA_6dc8b9b4.jpg',
    imageAlt:
      'Đỗ Ngọc Duy Anh and the EDUFUTURE team at the International Creativity and Innovation Award (ICIA) 2025 onsite finals in Ho Chi Minh City',
    sections: [
      {
        index: '01.',
        heading: 'User Need & Context',
        body: 'Students often struggle with one-size-fits-all study materials and lack accessible, interactive tools tailored to their individual learning pace.',
      },
      {
        index: '02.',
        heading: 'Solution & Prototyping',
        body: 'Designed and built EDUFUTURE, an AI-assisted educational website prototype focused on intuitive user flow and interactive learning support.',
      },
      {
        index: '03.',
        heading: 'Marketing & UX Relevance',
        body: 'Applied human-centered design principles to map student pain points into practical digital touchpoints, bridging technology with real user needs.',
      },
      {
        index: '04.',
        heading: 'Outcome & Recognition',
        body: 'Selected as an Onsite Finalist at the International Creativity and Innovation Award (ICIA) 2025 in Ho Chi Minh City (April 2025), presenting the live prototype to an international judging panel.',
      },
    ],
  },
];

export interface EducationItem {
  id: string;
  school: string;
  degree?: string;
  periodAndLocation: string;
  highlightTitle?: string;
  description: string;
  tags?: string[];
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'fpt-university',
    school: 'FPT University',
    degree: 'Bachelor of Digital Marketing',
    periodAndLocation: '2025 – 2029 (Expected) · Hanoi, Vietnam',
    description:
      'Focusing on Marketing Research, Consumer Insights, and Quantitative Analysis. Completed foundational coursework in Artificial Intelligence (Python & C/C++ programming) before transitioning to Digital Marketing — combining structured analytical thinking with consumer behavior studies.',
    tags: [
      'Marketing Research',
      'Consumer Behavior',
      'Python & C/C++',
      'AI Foundations (Coursera)',
    ],
  },
  {
    id: 'fpt-high-school',
    school: 'FPT High School',
    periodAndLocation: '2022 – 2025 · Vietnam',
    highlightTitle:
      'Finalist — International Creativity and Innovation Award (ICIA) 2025',
    description:
      'Co-developed EDUFUTURE, an AI-assisted educational web prototype presented at the onsite finals in Ho Chi Minh City.',
  },
];

export const INQUIRY_TYPES = [
  'Internship Opportunity',
  'Project Collaboration',
  'Networking & Learning',
  'Other',
] as const;

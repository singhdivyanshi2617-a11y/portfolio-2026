export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export interface ProjectItem {
  number: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  image: string | null;
  imageAlt: string;
  behanceUrl: string;
  imageSurface?: 'dark' | 'warm' | 'ivory';
  imageFit?: 'cover' | 'contain';
  aspectClass: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const SITE_META = {
  wordmark: 'DIVYANSHI SINGH',
  portfolioLabel: 'PORTFOLIO / 2026',
  scriptTagline: 'Graphic Design & Visual Storytelling',
  introCopy:
    "Hi, I'm Divyanshi — a Graphic & Communication Designer who enjoys transforming ideas into meaningful visual experiences. My work explores branding, editorial design, social media and visual storytelling.",
  designation: 'GRAPHIC & COMMUNICATION DESIGNER',
  disciplines: [
    'Branding',
    'Editorial Design',
    'Social Media',
    'Visual Storytelling',
  ],
  heroImage: assetUrl(
    'assets/aistudio/WhatsApp_Image_2026-03-09_at_2.48.51_PM_c8532727.jpeg'
  ),
  heroImageAlt:
    'Black and white editorial portrait of Divyanshi Singh in a saree',
  aboutPortrait: assetUrl('assets/aistudio/download_3b303b9d.png'),
  aboutPortraitAlt: 'Portrait of Divyanshi Singh outdoors in a black wrap dress',
  cvPath: assetUrl('assets/Divyanshi_Singh_CV.pdf'),
  cvFilename: 'Divyanshi_Singh_CV.pdf',
} as const;

export const CONTACT_INFO = {
  email: 'singhdivyanshi2617@gmail.com',
  phoneDisplay: '+91 8303161772',
  phoneHref: 'tel:+918303161772',
  behanceUrl: 'https://www.behance.net/divyanshisingh41',
  linkedinUrl: 'https://www.linkedin.com/in/divyanshi-singh-407868349/',
} as const;

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'BINDULI',
    subtitle: "We Don't Do Minimal, We Do Meaning.",
    category: 'Advertising & Marketing Campaign',
    description:
      'An advertising and marketing campaign for an occasion-led Indian handbag brand, exploring cultural expression through visual identity, storytelling and billboard design.',
    image: assetUrl('assets/aistudio/final_binduli_-01_f9bcfcab.png'),
    imageAlt:
      'BINDULI — Bags for Special Moments, A Celebration of Meaning advertising and marketing campaign cover',
    behanceUrl:
      'https://www.behance.net/gallery/259026739/BINDULI-We-Dont-Do-Minimal-We-Do-Meaning',
    imageSurface: 'dark',
    aspectClass: 'aspect-[7/5]',
  },
  {
    number: '02',
    title: 'She Was Here Before Cinema',
    category: 'Coffee Table Book Design / Editorial Design',
    description:
      'A publication celebrating the women who transformed theatre before cinema gave them visibility. An exploration of forgotten voices, history and visual storytelling.',
    image: assetUrl('assets/aistudio/1_c8957aee.png'),
    imageAlt:
      'She Was Here Before Cinema hardcover coffee table book design presentation',
    behanceUrl:
      'https://www.behance.net/gallery/253628851/She-was-here-before-cinema',
    imageSurface: 'dark',
    aspectClass: 'aspect-video',
  },
  {
    number: '03',
    title: 'Beyond the Feed',
    category: 'Social Media Design',
    description:
      'A social media project exploring digital communication, creative content and visual storytelling through platform-focused design.',
    image: assetUrl('assets/aistudio/1_5c38467d.png'),
    imageAlt:
      'Beyond the Feed — Social Media & Content Work presentation cover by Divyanshi Singh',
    behanceUrl: 'https://www.behance.net/gallery/258968937/Beyond-the-Feed',
    imageSurface: 'ivory',
    imageFit: 'contain',
    aspectClass: 'aspect-video',
  },
  {
    number: '04',
    title: 'Bazaar Ki Fiza',
    subtitle: 'A Visual Poetic Exploration',
    category: 'Photography / Visual Storytelling',
    description:
      'A photographic exploration of the atmosphere, people, textures and everyday visual poetry of Indian marketplaces.',
    image: assetUrl('assets/aistudio/Screenshot_2026-12-13_162138_9c594f84.png'),
    imageAlt:
      'Bazaar Ki Fiza — A Visual Poetic Exploration marketplace photography cover',
    behanceUrl:
      'https://www.behance.net/gallery/249179567/Bazaar-Ki-Fiza-A-Visual-Poetic-Exploration',
    imageSurface: 'warm',
    aspectClass: 'aspect-[4/3]',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'VISUAL COMMUNICATION DESIGNER INTERN',
    organization: 'NMP Farmer Producer Company Ltd.',
    location: 'Lucknow, India',
    period: 'June 2025 – July 2025',
    responsibilities: [
      'Planned, designed and developed the company website with a clean and responsive UI.',
      'Created visual assets and assisted in logo refinement and brand identity development.',
      'Designed print collaterals such as letterhead and visiting cards.',
    ],
  },
  {
    role: 'SOCIAL WORK INTERN',
    organization: 'Pravah',
    location: 'Lucknow, Uttar Pradesh, India',
    period: 'June 2024 – July 2024',
    responsibilities: [
      'Supported youth development and community engagement initiatives.',
      'Assisted in organising events, workshops and social awareness activities.',
      'Designed content for campaigns and outreach programmes.',
    ],
  },
  {
    role: 'SOCIAL MEDIA MANAGEMENT INTERN',
    organization: 'The Vedant Creation',
    location: 'Lucknow, Uttar Pradesh, India',
    period: 'June 2024 – July 2024',
    responsibilities: [
      'Created social media content, including posts, reels and promotional creatives.',
      'Designed posters and graphics for marketing campaigns, including Rakhi sale.',
      'Assisted with basic marketing and public relations activities.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Design (Graphics & Communication Design)',
    institution: 'UPES, Dehradun',
    period: '2023–2027',
  },
  {
    degree: 'Class XII – ISC',
    institution: 'Modern Academy Inter College, Lucknow',
    period: '2023',
    details: 'Stream: PCM · Percentage: 70%',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Design Tools',
    items: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe InDesign',
      'Figma',
    ],
  },
  {
    label: 'Design Skills',
    items: [
      'Branding & Visual Identity',
      'Typography',
      'Layout Design',
      'Social Media Graphics',
      'Poster & Print Design',
    ],
  },
  {
    label: 'Conceptual Skills',
    items: [
      'Visual Storytelling',
      'Concept Development',
      'Mood Boarding',
    ],
  },
  {
    label: 'Professional Skills',
    items: [
      'Communication',
      'Time Management',
      'Attention to Detail',
    ],
  },
];

export const CERTIFICATION = {
  title: 'MyCaptain Graphic Design Workshop Certificate',
  date: 'July 2024',
} as const;

/**
 * Site content in one place. Edit the copy here; the templates only lay it out.
 * Career details come from Hima's resume; channel numbers were read from
 * youtube.com/@himamanne01 on 1 Dec 2026.
 */

export const LINKS = {
  email: 'himamanne01@gmail.com',
  youtube: 'https://www.youtube.com/@himamanne01',
  instagram: 'https://www.instagram.com/withlovehima',
  linkedin: 'https://www.linkedin.com/in/himabindumanne'
} as const;

export const ROLES = ['Luxury Brand Management', 'Interior Design', 'Marketing', 'Content Creator'] as const;

export const RIBBON = [
  'Luxury Brand Management',
  'Visual Merchandising',
  'Social Media & Content',
  'Client Experience',
  'Interiors & Architecture',
  'Quality & Craft'
] as const;

export interface Stat {
  value: string;
  label: string;
}

/** Headline numbers in the About section. */
export const STATS: Stat[] = [
  { value: '+296%', label: 'Instagram engagement' },
  { value: '+86.6%', label: 'Social reach' },
  { value: '18.3K', label: 'YouTube community' }
];

export const SKILLS = [
  'Social Media Management',
  'Content Creation',
  'Visual Merchandising',
  'Marketing Strategy',
  'Quality Control',
  'Client Communication'
] as const;

export interface Service {
  num: string;
  title: string;
  body: string;
  tags: string[];
  image: string;
  alt: string;
}

export const SERVICES: Service[] = [
  {
    num: 'one',
    title: 'Luxury Brand & Client Experience',
    body: 'From fine watch houses to fashion boutiques, I protect brand integrity and client trust through refined service and meticulous detail.',
    tags: ['Brand heritage', 'Clienteling', 'Quality control', 'Vendor relations'],
    image: 'images/fountain.webp',
    alt: 'Hima with a Chanel bag and rouge sandals'
  },
  {
    num: 'two',
    title: 'Interiors & Visual Merchandising',
    body: 'Trained as an architect, I design spaces and store displays that feel effortless, reflect the brand and draw people in.',
    tags: ['Architecture', 'Store displays', 'Residential', 'Styling'],
    image: 'images/living-room.webp',
    alt: 'A soft, light-filled living room with a gilded mirror'
  },
  {
    num: 'three',
    title: 'Marketing & Content',
    body: 'Photography, video and social strategy that tell a brand’s story beautifully, and grow the numbers that matter.',
    tags: ['Social strategy', 'Photo & video', 'Campaigns', 'Personal styling'],
    image: 'images/staircase.webp',
    alt: 'Hima filming at a sculptural staircase'
  }
];

export interface Video {
  id: string;
  tag: string;
  title: string;
}

export const VIDEOS: Video[] = [
  { id: '3HTKWexx1NM', tag: 'Luxury', title: 'My Most Loved Purchases of 2025: Timeless & Intentional' },
  { id: '2Zz6qtP5HKI', tag: 'Lifestyle', title: 'In My Soft Girl Era: Pilates, Pottery & Chanel' },
  { id: 'pCHgQVaWGn8', tag: 'City Diaries', title: 'Turning 30 in NYC: Birthday, Cafés & Shopping' },
  { id: 'K4fOrweIEyA', tag: 'Luxury', title: 'A Day in My Life in Atlanta: My First Bvlgari' },
  { id: 'Oh9X4sWJqag', tag: 'City Guide', title: 'NYC Summer Guide: Michelin-Star Indian, Cafés & Shopping' },
  { id: 'yjqr5huShHw', tag: 'Travel', title: 'Summering in the Hamptons, North Fork & Montauk' }
];

export const INSTAGRAM_TILES: { src: string; alt: string }[] = [
  { src: 'images/vases.webp', alt: 'Vases with spring flowers' },
  { src: 'images/polka.webp', alt: 'Polka-dot dress' },
  { src: 'images/ceramics.webp', alt: 'Ceramic vases' },
  { src: 'images/portrait-nyc.webp', alt: 'Hima in New York' },
  { src: 'images/rouge-bag.webp', alt: 'Red roses and a rouge handbag' },
  { src: 'images/living-room.webp', alt: 'A soft living room' }
];

export interface Role {
  years: string;
  company: string;
  title: string;
  points: string[];
  /** Shown as a rouge highlight under the role. */
  highlight?: string;
}

export const EXPERIENCE: Role[] = [
  {
    years: '2025 – Present',
    company: 'Brown & Company Jewelers',
    title: 'Service Department Associate',
    points: [
      'Quality-control inspections for luxury timepieces including Rolex, Cartier, IWC and Jaeger-LeCoultre, as well as diamonds.',
      'Repair intake, documentation, watch sizing and fine adjustments, with precision and care.',
      'Client communication and vendor relations that keep high-value repairs smooth and on time.'
    ],
    highlight: 'Upholding brand integrity and client trust on high-value luxury pieces'
  },
  {
    years: '2024 – 2025',
    company: 'Hand in Pocket',
    title: 'Personal Stylist & Social Media Lead',
    points: [
      'Led social content, telling the brand’s story through photography and video.',
      'Gave personal styling advice and curated displays true to the brand’s identity.',
      'Ran visual merchandising that drove foot traffic and sales; managed inventory and shipments.'
    ],
    highlight: '+86.6% social reach · +296% Instagram engagement'
  },
  {
    years: '2023 – 2024',
    company: 'COS',
    title: 'Visual Key Lead',
    points: [
      'Led visual merchandising so displays met brand guidelines while reflecting current trends.',
      'Managed stockroom operations and product availability to support sales goals.',
      'Delivered an exceptional in-store client experience.'
    ],
    highlight: 'Nominated for the annual Erling Persson Award'
  }
];

export interface Degree {
  years: string;
  degree: string;
  school: string;
}

export const EDUCATION: Degree[] = [
  { years: '2021 – 2023', degree: 'Master of Arts, Luxury & Brand Management', school: 'Savannah College of Art and Design' },
  { years: '2013 – 2018', degree: 'Bachelor of Architecture', school: 'CSIIT' }
];

export interface WorkItem {
  num: string;
  house: string;
  title: string;
  body: string;
  /** Headline figures; numbers animate in when the card comes into view. */
  metrics: Stat[];
  image: string;
  alt: string;
  /**
   * The case-study panel's story. Roles from her resume are looked up in EXPERIENCE by
   * `house`; anything that isn't a resume role (her channel) carries its own here.
   */
  story?: Pick<Role, 'years' | 'title' | 'points' | 'highlight'>;
}

/** Selected Work: chapters of her career, told as editorial case cards (from her resume). */
export const WORK: WorkItem[] = [
  {
    num: '01',
    house: 'Hand in Pocket',
    title: 'Social that sells',
    body: 'Led photography, video and social storytelling for an Atlanta boutique, alongside personal styling and visual merchandising.',
    metrics: [
      { value: '+296%', label: 'IG engagement' },
      { value: '+86.6%', label: 'Account reach' }
    ],
    image: 'images/rouge-bag.webp',
    alt: 'Red roses and a rouge handbag'
  },
  {
    num: '02',
    house: 'COS',
    title: 'Windows that draw you in',
    body: 'As Visual Key Lead, kept every display true to brand guidelines while reflecting the season, and ran the stockroom behind it.',
    metrics: [{ value: 'Nominee', label: 'Erling Persson Award' }],
    image: 'images/living-room.webp',
    alt: 'A soft, light-filled interior'
  },
  {
    num: '03',
    house: 'Brown & Company Jewelers',
    title: 'Caring for icons',
    body: 'Quality control and service for fine timepieces and diamonds, where brand integrity and client trust are everything.',
    metrics: [{ value: '4', label: 'Watch maisons' }],
    image: 'images/fountain.webp',
    alt: 'Hima with a Chanel bag and rouge sandals'
  },
  {
    num: '04',
    house: 'With Love, Hima',
    title: 'A brand of her own',
    body: 'A lifestyle channel on intentional luxury, fashion, interiors and travel, planned, shot and edited end to end.',
    metrics: [
      { value: '18.3K', label: 'Subscribers' },
      { value: '30', label: 'Films' }
    ],
    image: 'images/portrait-nyc.webp',
    alt: 'Portrait of Hima in New York',
    story: {
      years: 'Ongoing',
      title: 'Creator, With Love, Hima',
      points: [
        'Plans, shoots and edits every film: city guides, intentional luxury, fashion, interiors and travel.',
        'Builds a consistent visual identity across YouTube and Instagram, from thumbnails to colour palette.',
        'Grew a community of 18.3K subscribers across 30 films.'
      ],
      highlight: '18.3K subscribers · 30 films, made end to end'
    }
  }
];

/** Houses she has worked with or cared for (names only, no logos). */
export const MAISONS = ['Rolex', 'Cartier', 'IWC Schaffhausen', 'Jaeger-LeCoultre', 'COS', 'Hand in Pocket', 'SCAD'] as const;

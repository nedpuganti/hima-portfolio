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
    image: 'images/fountain.jpg',
    alt: 'Hima with a Chanel bag and rouge sandals'
  },
  {
    num: 'two',
    title: 'Interiors & Visual Merchandising',
    body: 'Trained as an architect, I design spaces and store displays that feel effortless, reflect the brand and draw people in.',
    tags: ['Architecture', 'Store displays', 'Residential', 'Styling'],
    image: 'images/living-room.jpg',
    alt: 'A soft, light-filled living room with a gilded mirror'
  },
  {
    num: 'three',
    title: 'Marketing & Content',
    body: 'Photography, video and social strategy that tell a brand’s story beautifully, and grow the numbers that matter.',
    tags: ['Social strategy', 'Photo & video', 'Campaigns', 'Personal styling'],
    image: 'images/staircase.jpg',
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
  { src: 'images/vases.jpg', alt: 'Vases with spring flowers' },
  { src: 'images/polka.jpg', alt: 'Polka-dot dress' },
  { src: 'images/ceramics.jpg', alt: 'Ceramic vases' },
  { src: 'images/portrait-nyc.jpg', alt: 'Hima in New York' },
  { src: 'images/rouge-bag.jpg', alt: 'Red roses and a rouge handbag' },
  { src: 'images/living-room.jpg', alt: 'A soft living room' }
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

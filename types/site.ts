export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
}

export interface SystemType {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  bestFor: string[];
  points: string[];
}

export interface SegmentItem {
  id: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  summary: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ReviewItem {
  author: string;
  source: string;
  text: string;
  date?: string;
}

import { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SpaceItem {
  id: string;
  title: string;
  capacity: string;
  description: string;
  image: string;
  price: string;
  features: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  color: 'olive' | 'terra' | 'sage';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  heightClass: string; // tailwind height class for masonry
}
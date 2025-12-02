import { Wifi, Coffee, Mic, Calendar, MapPin, Sun, Users, Lock, Monitor } from 'lucide-react';
import { Feature, SpaceItem, PricingTier, Testimonial, GalleryImage } from './types';

export const NAV_LINKS = [
  { label: 'Spaces', href: '#spaces' },
  { label: 'Podcast', href: '#podcast' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Location', href: '#location' },
];

export const FEATURES: Feature[] = [
  {
    icon: Wifi,
    title: 'High-Speed Fiber',
    description: 'Reliable connection for seamless calls and heavy uploads.'
  },
  {
    icon: Coffee,
    title: 'Free Coffee & Tea',
    description: 'Unlimited premium caffeine to keep your creativity flowing.'
  },
  {
    icon: Mic,
    title: 'Podcast Studio',
    description: 'Soundproofed, professional equipment for crystal clear audio.'
  },
  {
    icon: Sun,
    title: 'Sunny Terrace',
    description: 'Soak up the Agadir sun while you work or take a break.'
  }
];

export const SPACES: SpaceItem[] = [
  {
    id: 'flex',
    title: 'Flex Desk',
    capacity: '1 Person',
    description: 'Grab any open seat in the common area. Perfect for freelancers who love networking.',
    price: '100 MAD / day',
    image: 'https://picsum.photos/800/600?random=1',
    features: ['Access 08:00 - 20:00', 'High-speed Wifi', 'Community Access']
  },
  {
    id: 'fixed',
    title: 'Dedicated Desk',
    capacity: '1 Person',
    description: 'Your own personal desk with a locker. Leave your monitor and plants here.',
    price: '2000 MAD / month',
    image: 'https://picsum.photos/800/600?random=2',
    features: ['24/7 Access', 'Personal Locker', 'Meeting Room Credits']
  },
  {
    id: 'meeting',
    title: 'Meeting Room',
    capacity: 'Up to 8 People',
    description: 'Fully equipped with 4K TV and whiteboard for brainstorming sessions.',
    price: '150 MAD / hour',
    image: 'https://picsum.photos/800/600?random=3',
    features: ['4K Display', 'Whiteboard', 'Privacy']
  },
  {
    id: 'private',
    title: 'Private Office',
    capacity: '4-6 People',
    description: 'A lockable office for your startup team to focus and grow.',
    price: 'Custom Quote',
    image: 'https://picsum.photos/800/600?random=4',
    features: ['24/7 Access', 'Branding Allowed', 'Mail Handling']
  }
];

export const PRICING: PricingTier[] = [
  {
    name: 'Nomad',
    price: '100',
    period: 'day',
    description: 'For the traveler passing through Agadir.',
    features: ['Flex Desk Access', 'High Speed Wifi', 'Free Coffee', '09:00 - 19:00 Access'],
    color: 'olive'
  },
  {
    name: 'Resident',
    price: '1,500',
    period: 'month',
    description: 'For the committed remote worker.',
    features: ['Dedicated Desk', '24/7 Access', 'Meeting Room (2h/mo)', 'Locker included', 'Printing Credits'],
    isPopular: true,
    color: 'terra'
  },
  {
    name: 'Creator',
    price: '2,200',
    period: 'month',
    description: 'For podcasters and media pros.',
    features: ['Dedicated Desk', 'Podcast Studio (10h/mo)', 'Equipment Rental', 'Priority Support', 'Guest Passes'],
    color: 'sage'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Amine L.',
    role: 'Freelance Developer',
    content: 'The internet speed is unmatched in Agadir. Plus, the community vibes are super welcoming.',
    image: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: 2,
    name: 'Sarah B.',
    role: 'Travel Blogger',
    content: 'I love the podcast studio! It’s professional and easy to use. The coffee is a great bonus too.',
    image: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: 3,
    name: 'Youssef K.',
    role: 'Startup Founder',
    content: 'We rented a private office for our team. Best decision ever. Productivity went up 200%.',
    image: 'https://picsum.photos/100/100?random=12'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: 'https://picsum.photos/400/600?random=20', alt: 'Open space', heightClass: 'h-96' },
  { src: 'https://picsum.photos/400/400?random=21', alt: 'Coffee corner', heightClass: 'h-64' },
  { src: 'https://picsum.photos/400/500?random=22', alt: 'Meeting room', heightClass: 'h-80' },
  { src: 'https://picsum.photos/400/300?random=23', alt: 'Outdoor terrace', heightClass: 'h-48' },
  { src: 'https://picsum.photos/400/550?random=24', alt: 'Podcast setup', heightClass: 'h-[22rem]' },
  { src: 'https://picsum.photos/400/400?random=25', alt: 'Community event', heightClass: 'h-64' },
];
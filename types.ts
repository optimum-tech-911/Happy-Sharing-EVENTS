import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefit: string;
  icon: LucideIcon;
  background?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
}

export enum PageRoutes {
  HOME = '/',
  SERVICES = '/services',
  ABOUT = '/about',
  CONTACT = '/contact'
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

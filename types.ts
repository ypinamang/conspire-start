// FIX: Import `ReactNode` type to resolve missing 'React' namespace error.
import type { ReactNode } from 'react';

export interface NavItem {
  name: string;
  href: string;
}

export interface Feature {
  // FIX: Use `ReactNode` directly.
  icon: ReactNode;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular: boolean;
}

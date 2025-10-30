
import React from 'react';
import type { NavItem, Feature, HowItWorksStep, Testimonial, PricingPlan } from './types';

export const NAV_ITEMS: NavItem[] = [
  { name: 'Features', href: '#features' },
  { name: 'For Mentors', href: '#why-mentor' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Pricing', href: '#pricing' },
];

const TargetIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v1.5M12 16.253v1.5M18.364 7.636l-1.06 1.06M6.702 17.298l-1.061 1.061M21 12h-1.5M4.5 12H3m15.364-4.364l-1.06-1.06M6.702 6.702l-1.06-1.061M12 21a9 9 0 100-18 9 9 0 000 18z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);

const WhiteboardIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h10a2 2 0 012 2v12a4 4 0 01-4 4H7zm0 0l-2-2m2 2l2-2m-2 2v-2m2 2h-2m8-10l-3 3-3-3m5 0v3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 17v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
  </svg>
);

const GrowthIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

export const FEATURES: Feature[] = [
  {
    icon: <TargetIcon className="w-8 h-8 text-red-500" />,
    title: 'Find Your Guide',
    description: 'Our algorithm connects you with the perfect mentor—a real person whose experience matches your ambition.',
  },
  {
    icon: <WhiteboardIcon className="w-8 h-8 text-red-500" />,
    title: 'Guidance in Real-Time',
    description: 'Brainstorm, map out projects, and get direct feedback from your mentor in a shared digital workspace.',
  },
  {
    icon: <GrowthIcon className="w-8 h-8 text-red-500" />,
    title: 'Guided Milestones',
    description: 'With your mentor\'s help, set clear goals and track your progress. A true partner in your growth journey.',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Create Your Profile',
    description: 'Tell us about your goals so we can introduce you to the right guide for your journey.',
  },
  {
    step: 2,
    title: 'Get Matched',
    description: 'Our system suggests experienced mentors ready to guide you. Browse profiles and connect.',
  },
  {
    step: 3,
    title: 'Start Collaborating',
    description: 'Work directly with your mentor. Schedule sessions and use the whiteboard to bring your plans to life.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'I landed my dream job six months after joining Conspire. My mentor, an industry veteran, helped me navigate the interview process and build a portfolio that truly stood out. I couldn\'t have done it without her.',
    name: 'Sarah L.',
    role: 'Software Engineer at Stripe',
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
  {
    quote: 'Mentoring on Conspire is deeply rewarding. I\'m currently guiding a young product manager, and seeing her confidence and skills grow week by week is incredible. This platform makes it easy to give back.',
    name: 'Michael B.',
    role: 'Product Lead @ Google',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
  {
    quote: 'I was completely stuck. My mentor didn\'t just give me advice; she used the whiteboard to help me visualize a new career path. That visual roadmap was the breakthrough I needed. A year later, I\'m thriving in my new role.',
    name: 'Emily C.',
    role: 'UX Designer at Figma',
    avatar: 'https://picsum.photos/id/1005/100/100',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Explorer',
    price: 'Free',
    description: 'For individuals starting out and looking for their first guide.',
    features: ['1 mentorship connection', 'Basic profile', 'Community access'],
    isPopular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For professionals ready to accelerate with dedicated mentorship.',
    features: ['5 mentorship connections', 'Enhanced profile visibility', 'Unlimited whiteboard sessions', 'Goal tracking', 'Priority support'],
    isPopular: true,
  },
  {
    name: 'Team',
    price: 'Contact Us',
    description: 'For organizations fostering a culture of personal guidance.',
    features: ['Unlimited connections', 'Admin dashboard', 'Custom onboarding', 'Usage analytics'],
    isPopular: false,
  },
];
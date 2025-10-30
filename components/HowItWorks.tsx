

import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants';
import type { HowItWorksStep } from '../types';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Get Started in 3 Easy Steps
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Find and connect with your personal guide in just a few minutes.
          </p>
        </div>
        <div className="relative mt-16">
          <div className="absolute inset-y-0 left-1/2 w-px bg-slate-200 hidden md:block" aria-hidden="true"></div>
          <div className="grid md:grid-cols-3 gap-12">
            {HOW_IT_WORKS_STEPS.map((step: HowItWorksStep, index: number) => (
              <div key={step.step} className={`text-center animate-on-scroll ${index === 1 ? 'delay-200' : ''} ${index === 2 ? 'delay-400' : ''}`}>
                <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full border-4 border-white shadow-md">
                  <span className="text-2xl font-bold text-red-600">{step.step}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-base text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
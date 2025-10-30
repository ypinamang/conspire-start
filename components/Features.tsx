import React from 'react';
import { FEATURES } from '../constants';
import type { Feature } from '../types';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            More Than a Platform, It's a Partnership
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            You don't need another to-do list. You need a guide. Conspire is built around the power of human connection.
          </p>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature: Feature, index: number) => (
            <div key={feature.title} className={`p-8 bg-white rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl animate-on-scroll ${index === 1 ? 'delay-200' : ''} ${index === 2 ? 'delay-400' : ''}`}>
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-base text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
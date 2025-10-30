

import React from 'react';
import { PRICING_PLANS } from '../constants';
import type { PricingPlan } from '../types';

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Find the Perfect Plan
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Choose a plan that supports your journey towards success with the right level of guidance.
          </p>
        </div>
        <div className="mt-16 grid lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan: PricingPlan, index: number) => (
            <div key={plan.name} className={`relative flex flex-col p-8 bg-white rounded-2xl shadow-lg border transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl animate-on-scroll ${plan.isPopular ? 'border-red-500' : 'border-slate-200'} ${index === 1 ? 'delay-200' : ''} ${index === 2 ? 'delay-400' : ''}`}>
              {plan.isPopular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-semibold rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
              <p className="mt-2 text-slate-500">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                {plan.price !== 'Free' && plan.name !== 'Team' && <span className="text-base font-medium text-slate-500">/mo</span>}
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckIcon />
                    <span className="ml-3 text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className={`mt-8 block w-full text-center px-6 py-3 text-lg font-semibold rounded-lg transition-all duration-300 ${plan.isPopular ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:opacity-90 shadow-lg' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}>
                {plan.name === 'Team' ? 'Contact Sales' : 'Get Started'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
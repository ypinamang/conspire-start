
import React from 'react';
import { TESTIMONIALS } from '../constants';
import type { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Real Stories, Real Growth
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Don't just take our word for it. Hear from members who have transformed their careers on Conspire.
          </p>
        </div>
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial: Testimonial, index: number) => (
            <figure key={testimonial.name} className={`p-8 bg-white rounded-2xl shadow-lg flex flex-col text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl animate-on-scroll ${index === 1 ? 'delay-200' : ''} ${index === 2 ? 'delay-400' : ''}`}>
              <div className="flex-grow">
                <img className="w-20 h-20 rounded-full mx-auto" src={testimonial.avatar} alt={testimonial.name} />
                <blockquote className="mt-6 text-slate-700">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
              </div>
              <figcaption className="mt-6">
                <div className="font-bold text-slate-900 text-lg">{testimonial.name}</div>
                <div className="text-sm text-slate-500">{testimonial.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
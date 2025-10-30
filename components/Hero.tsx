
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-100/50 rounded-full blur-3xl" aria-hidden="true"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-slate-200/50 rounded-full blur-3xl" aria-hidden="true"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
            Get a Guide.
            <span className="block bg-gradient-to-r from-red-500 to-orange-500 text-transparent bg-clip-text">Be a Guide.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Whether you're looking for an expert to accelerate your career, or you're ready to share your own expertise, Conspire is where ambition meets experience.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="inline-block px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Find My Guide
            </a>
            <a href="#why-mentor" className="inline-block px-8 py-3 text-lg font-semibold text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Become a Mentor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
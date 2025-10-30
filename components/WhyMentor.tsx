
import React from 'react';

const InfoCard: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
  <div>
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-white text-slate-700 shadow-md">
      {icon}
    </div>
    <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
    <p className="mt-2 text-base text-slate-300">{children}</p>
  </div>
);

const LegacyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ImpactIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0112 3c1.398 0 2.743.57 3.657 1.528A8.003 8.003 0 0118 10c2.003 0 2.003 2 2.003 2a8.003 8.003 0 01-2.343 5.657z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);

const NetworkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);


const WhyMentor: React.FC = () => {
  return (
    <section id="why-mentor" className="py-20 sm:py-24 bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Share Your Wisdom. Build Your Legacy.
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Mentorship is more than guidance—it's a powerful exchange. As a mentor on Conspire, you have the opportunity to shape careers, inspire innovation, and leave a lasting impact on the next generation of industry leaders.
            </p>
            <div className="mt-10">
              <a href="#" className="inline-block px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Apply to Be a Mentor
              </a>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-8 animate-on-scroll delay-200">
            <InfoCard icon={<ImpactIcon />} title="Drive Real Impact">
              Your experience can be the catalyst that unlocks someone's full potential.
            </InfoCard>
            <InfoCard icon={<LegacyIcon />} title="Shape the Future">
              Pay it forward by guiding emerging talent and influencing your industry's future.
            </InfoCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMentor;

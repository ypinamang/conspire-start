
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import type { NavItem } from '../types';

const Logo: React.FC = () => (
  <div className="flex items-baseline">
    <span className="text-2xl font-bold text-slate-900 tracking-tighter">Consp</span>
    <svg className="w-5 h-6 text-red-500 -ml-[2px]" viewBox="0 0 24 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12C12.825 12 13.6003 11.8101 14.2902 11.4704C13.6741 10.9822 13.25 10.2861 13.25 9.5C13.25 8.25736 14.2574 7.25 15.5 7.25C16.0523 7.25 16.5604 7.43634 17 7.75V7C17 4.23858 14.7614 2 12 2Z" />
      <path d="M15.5 8.25C16.1904 8.25 16.75 8.80964 16.75 9.5C16.75 10.1904 16.1904 10.75 15.5 10.75C14.8096 10.75 14.25 10.1904 14.25 9.5C14.25 8.80964 14.8096 8.25 15.5 8.25Z" />
      <path d="M5 27 L 8 14 L 16 14 L 19 27 Z" />
    </svg>
    <span className="text-2xl font-bold text-slate-900 tracking-tighter -ml-[2px]">re</span>
  </div>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item: NavItem) => (
              <a key={item.name} href={item.href} className="text-sm font-medium text-slate-600 hover:text-red-500 transition-colors">
                {item.name}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-red-500 transition-colors">Log In</a>
            <a href="#" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-md hover:opacity-90 transition-opacity shadow-md">
              Sign Up Free
            </a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-red-500">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col space-y-4">
            {NAV_ITEMS.map((item: NavItem) => (
              <a key={item.name} href={item.href} className="text-base font-medium text-slate-600 hover:text-red-500 transition-colors">
                {item.name}
              </a>
            ))}
            <a href="#" className="text-base font-medium text-slate-600 hover:text-red-500 transition-colors">Log In</a>
            <a href="#" className="w-full text-center px-4 py-2 text-base font-medium text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-md hover:opacity-90 transition-opacity shadow-md">
              Sign Up Free
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
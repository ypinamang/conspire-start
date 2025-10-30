
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-baseline">
                <span className="text-2xl font-bold text-white tracking-tighter">Consp</span>
                <svg className="w-5 h-6 text-red-500 -ml-[2px]" viewBox="0 0 24 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12C12.825 12 13.6003 11.8101 14.2902 11.4704C13.6741 10.9822 13.25 10.2861 13.25 9.5C13.25 8.25736 14.2574 7.25 15.5 7.25C16.0523 7.25 16.5604 7.43634 17 7.75V7C17 4.23858 14.7614 2 12 2Z" />
                  <path d="M15.5 8.25C16.1904 8.25 16.75 8.80964 16.75 9.5C16.75 10.1904 16.1904 10.75 15.5 10.75C14.8096 10.75 14.25 10.1904 14.25 9.5C14.25 8.80964 14.8096 8.25 15.5 8.25Z" />
                  <path d="M5 27 L 8 14 L 16 14 L 19 27 Z" />
                </svg>
                <span className="text-2xl font-bold text-white tracking-tighter -ml-[2px]">re</span>
            </div>
            <p className="mt-4 text-sm">Real guidance for your ambition. Unlock your potential with a dedicated mentor.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Product</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
           <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Conspire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
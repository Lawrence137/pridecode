import React from 'react';

const Footer = () => (
  <footer className="relative z-10 py-12 border-t border-white/10 bg-slate-950">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center space-x-2">
        <span className="text-xl font-bold">PrideCode</span>
        <span className="text-slate-500">© {new Date().getFullYear()}</span>
      </div>
      <div className="flex space-x-6 text-slate-400">
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-white transition-colors">Dribbble</a>
        <a href="#" className="hover:text-white transition-colors">GitHub</a>
      </div>
    </div>
  </footer>
);

export default Footer;

import React from 'react';
import { ArrowRightIcon } from './Icons';

const Hero = () => (
  <section className="relative z-10 pt-48 pb-32 px-6 flex flex-col items-center justify-center text-center max-w-5xl mx-auto min-h-screen">
    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm animate-fade-in-up">
      <span className="flex w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
      <span className="text-sm font-medium text-cyan-400">Available for new opportunities</span>
    </div>
    
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight mb-8">
      Engineering the <br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600">
        Modern Web.
      </span>
    </h1>
    
    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
      We craft visually stunning, highly performant web applications that elevate your brand and drive results. Experience digital excellence with PrideCode.
    </p>

    <div className="flex flex-col sm:flex-row items-center gap-4">
      <a href="#portfolio" className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/25 relative group overflow-hidden transition-all">
        <span className="relative z-10 flex items-center gap-2">
          View Our Work
          <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </span>
      </a>
      <a href="#contact" className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
        Contact Us
      </a>
    </div>
  </section>
);

export default Hero;

import React from 'react';

const CTA = () => (
  <section className="relative z-10 py-32 px-6">
    <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-[3rem] p-12 md:p-20 text-center border border-white/10 backdrop-blur-md relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-10"></div>
      <h2 className="text-4xl md:text-6xl font-bold mb-6 relative z-10">Ready to build something amazing?</h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto relative z-10">
        Let's collaborate to bring your vision to life. Share your requirements and we'll craft the perfect solution.
      </p>
      <button className="relative z-10 px-10 py-5 rounded-full bg-white text-slate-950 font-bold text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:-translate-y-1">
        Start Your Journey
      </button>
    </div>
  </section>
);

export default CTA;

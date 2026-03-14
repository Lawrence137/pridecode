import React from 'react';
import { LayoutIcon, CodeIcon, RocketIcon } from './Icons';

const Services = () => (
  <section id="services" className="relative z-10 py-32 bg-slate-900/50 backdrop-blur-3xl border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">What We Do</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">From concept to deployment, we provide end-to-end web solutions tailored to your unique business needs.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <LayoutIcon className="w-8 h-8 text-cyan-400" />,
            title: "UI/UX Design",
            desc: "We design intuitive, engaging, and beautiful interfaces that users love."
          },
          {
            icon: <CodeIcon className="w-8 h-8 text-indigo-400" />,
            title: "Web Development",
            desc: "Building scalable, blazing-fast web applications using cutting-edge technologies."
          },
          {
            icon: <RocketIcon className="w-8 h-8 text-purple-400" />,
            title: "Performance Optimization",
            desc: "Speed is a feature. We optimize your applications for maximum performance."
          }
        ].map((service, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors duration-300">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-slate-400 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

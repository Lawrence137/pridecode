import React from 'react';
import { ArrowRightIcon } from './Icons';
import PortfolioProject from './PortfolioProject';

const Portfolio = () => {
  const projects = [
    {
      title: "FinTech Dashboard",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Elevate E-Commerce",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Lumina AI Platform",
      category: "SaaS Platform",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Oasis Wellness",
      category: "Brand Website",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="relative z-10 py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Works</h2>
            <p className="text-slate-400 text-lg">A showcase of our most recent projects. We take pride in delivering pixel-perfect implementations.</p>
          </div>
          <a href="#" className="hidden md:flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 font-semibold group">
            <span>View all projects</span>
            <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <PortfolioProject key={idx} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

import React from 'react';
import { ExternalLinkIcon } from './Icons';

const PortfolioProject = ({ title, category, image, link }) => (
  <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20">
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity"></div>
    <img src={image} alt={title} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" />
    <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
      <p className="text-cyan-400 font-medium text-sm mb-2">{category}</p>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <a href={link} className="inline-flex items-center space-x-2 text-white/80 hover:text-white group/btn">
        <span>View Project</span>
        <ExternalLinkIcon className="w-4 h-4 transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
      </a>
    </div>
  </div>
);

export default PortfolioProject;

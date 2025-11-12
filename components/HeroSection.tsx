import React from 'react';
import { GitHubIcon } from './icons/GitHubIcon';
import { MailIcon } from './icons/MailIcon';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-br from-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/60 p-10 rounded-3xl shadow-2xl shadow-indigo-500/10 border border-gray-200/90">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            <span className="block text-gray-900 animate-fadeInUp">Hello, I'm</span>
            <span className="block text-indigo-600 mt-2 animate-fadeInUp animation-delay-200">Akshay Lalabhai Dhobi</span>
          </h1>
          <p className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-600 animate-fadeInUp animation-delay-400">
            A passionate BCA student with a keen interest in software development and technology. Welcome to my personal portfolio.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap animate-fadeInUp animation-delay-600">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <GitHubIcon className="w-5 h-5" />
              View my GitHub
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <MailIcon className="w-5 h-5" />
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
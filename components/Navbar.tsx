'use client';

import React from 'react';

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 text-xl font-bold text-blue-600 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <i className="fa-solid fa-cubes"></i> Tien
        </div>

        {/* Menu Links */}
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
          <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition">About</button>
          <button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 transition">Skills</button>
          <button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 transition">Projects</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition">Contact</button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 text-sm font-bold">
          <a 
            href="https://github.com/tientruong2801" 
            target="_blank" 
            className="hidden sm:block text-slate-600 hover:text-slate-900"
          >
            <i className="fa-brands fa-github mr-1"></i> GitHub
          </a>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition shadow-md shadow-blue-200"
          >
            Contact Me
          </button>
        </div>
      </div>
    </nav>
  );
}
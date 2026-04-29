'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

const highlightCards = [
  { label: 'GPA', value: '3.3 / 4.0', icon: 'fa-solid fa-graduation-cap', color: 'from-blue-500 to-blue-600' },
  { label: 'IELTS', value: '6.5', icon: 'fa-solid fa-language', color: 'from-sky-400 to-cyan-500' },
  { label: 'University', value: 'HCMUT', icon: 'fa-solid fa-university', color: 'from-indigo-500 to-blue-500' },
  { label: 'Focus', value: 'Data Engineering', icon: 'fa-solid fa-database', color: 'from-blue-600 to-indigo-600' }
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsap: typeof import('gsap')['gsap'] | null = null;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger')['ScrollTrigger'] | null = null;

    const init = async () => {
      // Đảm bảo bạn đã chạy lệnh: npm install gsap
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (!textRef.current || !imageRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        textRef.current.querySelectorAll('.hero-reveal'),
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 }
      ).fromTo(
        imageRef.current,
        { x: 80, opacity: 0, rotation: 6 },
        { x: 0, opacity: 1, rotation: 0, duration: 1.4, ease: 'expo.out' },
        '-=0.9'
      );
    };

    init();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Watercolor blob background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob-1 absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(ellipse at center, #93C5FD 0%, #BFDBFE 40%, transparent 70%)' }} 
        />
        <div
          className="blob-2 absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(ellipse at center, #38BDF8 0%, #BAE6FD 50%, transparent 70%)' }} 
        />
        <div
          className="blob-3 absolute -bottom-40 left-1/3 w-[700px] h-[400px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(ellipse at center, #DBEAFE 0%, #EFF6FF 50%, transparent 70%)' }} 
        />
        {/* Fine dot grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(37,99,235,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }} 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-10 w-full py-16 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Text Content */}
        <div ref={textRef} className="lg:col-span-7 space-y-6">
          <div className="hero-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse inline-block" />
            Open to Intern Roles · 2026
          </div>

          <h1 className="hero-reveal text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-tight text-slate-800">
            <span className="font-light">Hi, I'm</span>{' '}
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 block sm:inline">
              Truong Phuoc Tien.
            </span>
          </h1>

          {/* Phụ đề */}
          <p className="hero-reveal text-lg sm:text-xl font-semibold text-slate-500 leading-snug">
            Computer Science Student · Data Engineering · Data Analyst
          </p>

          {/* Đoạn giới thiệu được thêm class text-justify để căn đều 2 bên */}
          <p className="hero-reveal text-base text-slate-500 leading-relaxed max-w-xl text-justify">
            Computer Science student at Ho Chi Minh University of Technology (HCMUT – VNU) with hands-on
            experience building ETL pipelines, processing streaming data with Kafka, modeling
            data warehouses, and applying ML/NLP for classification and sentiment analysis.
            I turn raw data into meaningful insights and scalable systems.
          </p>

          {/* Highlight cards row */}
          <div className="hero-reveal grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {highlightCards.map((card) => (
              <div
                key={card.label}
                className="bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-3 flex flex-col gap-1.5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <i className={`${card.icon} text-white text-sm`}></i>
                </div>
                <p className="text-xs text-slate-500 font-semibold">{card.label}</p>
                <p className="text-sm font-extrabold text-slate-800 leading-tight">{card.value}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hero-reveal flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <i className="fa-regular fa-folder-open text-lg"></i> View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-white border-2 border-blue-100 text-blue-600 px-6 py-3 rounded-full text-sm font-bold hover:border-blue-200 hover:bg-slate-50 transition-all duration-200 flex items-center gap-2"
            >
              <i className="fa-regular fa-envelope text-lg"></i> Contact Me
            </button>
          </div>
        </div>

        {/* Right: Avatar + floating cards */}
        <div ref={imageRef} className="lg:col-span-5 relative flex items-center justify-center">
          {/* Avatar illustration */}
          <div className="relative z-10 w-64 h-64 sm:w-96 sm:h-96 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl">
            <Image
              src="/images/chandung.png"
              alt="Truong Phuoc Tien Portrait"
              className="object-cover w-full h-full"
              width={384}
              height={384}
            />
            {/* Blue gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
          </div>

          {/* Floating decorative stat cards */}
          {/* <div className="absolute -top-4 -right-2 sm:-right-8 bg-white border border-blue-100 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 z-20 min-w-[130px]">
            <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
              <i className="fa-solid fa-chart-simple text-green-500 text-lg"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">ML Accuracy</p>
              <p className="text-base font-extrabold text-slate-800">83%</p>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-2 sm:-left-8 bg-white border border-blue-100 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 z-20 min-w-[140px]">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <i className="fa-solid fa-bolt text-blue-600 text-lg"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Kafka Pipeline</p>
              <p className="text-base font-extrabold text-slate-800">Real-time</p>
            </div>
          </div> */}

          {/* Background glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-200/40 to-sky-200/30 blur-3xl scale-125 z-0" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Scroll</p>
        <div className="w-px h-10 bg-gradient-to-b from-blue-600 to-transparent" />
      </div>
    </section>
  );
}
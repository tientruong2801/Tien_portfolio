'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

// Dữ liệu cho 3 dự án của bạn
const projectsData = [
  {
    id: 1,
    title: "Spotify Music Trend & Acoustic Feature Analysis",
    type: "Group Project - 2 Members",
    bgImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/tientruong2801",
    overview: "A machine learning project analyzing Spotify acoustic features to understand music trends and predict whether a song will become a hit. Applied classification models on ~17k tracks to uncover the acoustic DNA of popular music.",
    stats: [
      { icon: 'fa-chart-column', label: 'Accuracy', value: '83%' },
      { icon: 'fa-sliders', label: 'F1-Score', value: '76%' },
      { icon: 'fa-music', label: 'Tracks', value: '17k+' },
      { icon: 'fa-microchip', label: 'Model', value: 'RF-500' }
    ],
    role: ['Data Collection', 'EDA', 'Feature Engineering', 'Classification Modeling'],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter'],
    pipeline: ['Kaggle Dataset', 'EDA & Cleaning', 'Feature Engineering', 'Model Training', 'Evaluation & Insights'],
    contributions: [
      'Collected and integrated ~17,000 Spotify tracks from Kaggle datasets',
      'Performed deep EDA on danceability, energy, valence, tempo, and loudness distributions',
      'Built binary hit-song labels and engineered compound acoustic features',
      'Developed Decision Tree classifier and 500-tree Random Forest ensemble',
      'Achieved 83% accuracy and 76% F1-score on held-out test set',
      'Conducted feature importance analysis — energy and loudness were top predictors'
    ],
    outcomes: [
      '83% classification accuracy',
      '76% F1-score on hit prediction',
      '17k+ tracks analyzed',
      'Top features: energy, loudness, danceability'
    ],
    visuals: [
      { title: "Confusion Matrix - Hit Prediction", src: "/images/anh1.png", desc: "Shows high True Positive rate for not-hit songs and significant True Negative rate for hits." },
      { title: "Top 15 Important Features", src: "/images/anh2.png", desc: "Analysis reveals energy, loudness, and danceability are the primary acoustic drivers." }
    ]
  },
  {
    id: 2,
    title: "Stock Decision Support System",
    type: "Group Project - 2 Members",
    bgImage: "https://www.chase.com/content/dam/structured-images/articles/thumbnail-image-large/how-does-the-stock-market-work-2560x1440.jpg",
    github: "https://github.com/tientruong2801/Stock-DSS-Project",
    overview: "An end-to-end stock data platform that automates ingestion, sentiment analysis, ETL processing, and data warehouse storage for stock decision support.",
    stats: [
      { icon: 'fa-bolt', label: 'Streaming', value: 'Kafka' },
      { icon: 'fa-brain', label: 'NLP', value: 'PhoBERT' },
      { icon: 'fa-cubes', label: 'DevOps', value: 'Docker' },
      { icon: 'fa-database', label: 'Warehouse', value: 'Snowflake' }
    ],
    role: ['Data Collection', 'Streaming Pipeline', 'ETL', 'NLP', 'Data Warehouse Design'],
    tech: ['Python', 'Kafka', 'Docker', 'Pentaho', 'PostgreSQL', 'PhoBERT'],
    pipeline: ['Stock/News Ingestion', 'PhoBERT Sentiment', 'Kafka Stream', 'Pentaho ETL', 'Warehouse Storage'],
    contributions: [
      'Built stock price ingestion pipelines and crawled stock news from CafeF / Vietstock',
      'Implemented Regex ticker extraction and Vietnamese sentiment analysis using PhoBERT',
      'Architected Kafka streaming pipelines for real-time data flow',
      'Designed Pentaho ETL workflows to process and transform raw data',
      'Modeled Snowflake-schema warehouse for optimized decision support queries',
      'Dockerized entire deployment for consistent environments'
    ],
    outcomes: [
      'Successful real-time stock ingestion',
      'High-accuracy sentiment tagging with PhoBERT',
      'Scalable Kafka-Docker orchestration',
      'Efficient Snowflake-schema query performance'
    ],
    visuals: [
      { title: "Warehouse Schema", src: "/images/schema.png", desc: "Snowflake-schema design for efficient storage and multi-dimensional analysis." }
    ]
  },
  {
    id: 3,
    title: "News RAG Platform: Semantic Retrieval Pipeline",
    type: "Group Project - 4 Members",
    bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    github: "https://github.com/tientruong2801/News-RAG",
    overview: "Developed a backend data foundation for an AI-powered News RAG platform that ingests real-time news streams, transforms raw article metadata into a warehouse-ready analytical model, and prepares chunked semantic data for vector search and chatbot question answering.",
    stats: [
      { icon: 'fa-database', label: 'Vector DB', value: 'Qdrant' },
      { icon: 'fa-diagram-project', label: 'Schema', value: 'Star Schema' },
      { icon: 'fa-server', label: 'Backend', value: 'PostgreSQL' },
      { icon: 'fa-desktop', label: 'Frontend', value: 'React/Next.js' }
    ],
    role: ['Data Warehouse Design', 'ETL Development', 'Frontend Development'],
    tech: ['Python', 'PostgreSQL', 'SQL', 'Pentaho ETL', 'Apache Kafka', 'Docker', 'React/Next.js', 'Qdrant'],
    pipeline: ['Real-time Ingestion', 'Data Transformation', 'Chunking & Embedding', 'Vector Storage', 'Chatbot Interface'],
    contributions: [
      'Designed a Star Schema warehouse with dimension tables (Source, Time, Content, Author) and fact tables for Articles and Content Chunks.',
      'Built Transform & Load pipelines from raw metadata into structured warehouse tables in PostgreSQL.',
      'Modeled chunk-level storage to support downstream embedding and semantic retrieval in Qdrant.',
      'Designed the frontend interface for chatbot interaction and news querying.'
    ],
    outcomes: [
      'Structured warehouse architecture for news data.',
      'Automated metadata to warehouse ETL pipeline.',
      'Semantic-search-ready storage layer for RAG applications.',
      'Frontend integration.'
    ],
    visuals: [
    ]
  }
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const currentProject = projectsData[currentIndex];
  const cardRef = useRef(null);

  // Hiệu ứng chuyển trang dùng GSAP
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current, 
        { opacity: 0, x: 20 }, 
        { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projectsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24 text-center">
      <div className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wide border border-blue-100 uppercase">
        <i className="fa-solid fa-folder-open mr-1"></i> Portfolio
      </div>
      <h2 className="text-4xl font-bold mb-4 text-slate-800">Featured Projects</h2>
      <p className="text-slate-500 mb-12 max-w-xl mx-auto">
        End-to-end data systems — from raw ingestion to ML-powered insights.
      </p>

      {/* Pagination Indicator */}
      <div className="flex justify-between items-center px-4 mb-4 text-sm text-slate-400 font-medium">
        <span>{currentIndex + 1} / {projectsData.length}</span>
        <div className="flex gap-2">
          {projectsData.map((_, i) => (
            <span key={i} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentIndex ? 'bg-blue-600' : 'bg-slate-200'}`}></span>
          ))}
        </div>
      </div>

      {/* Project Card */}
      <div ref={cardRef} key={currentIndex} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden text-left mb-12">
        
        {/* Banner */}
        <div 
          className="h-64 relative flex items-end p-8 bg-slate-800" 
          style={{ backgroundImage: `url(${currentProject.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="absolute top-6 right-6 flex items-center gap-3">
            <a href={currentProject.github} target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 shadow-sm">
              <i className="fa-brands fa-github"></i> GitHub
            </a>
            <span className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm">{currentProject.type}</span>
          </div>
          <h3 className="relative text-3xl font-bold text-white max-w-2xl">{currentProject.title}</h3>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 space-y-8">
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {currentProject.stats.map((stat, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                <i className={`fa-solid ${stat.icon} text-blue-500 mb-2 text-xl`}></i>
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                <p className="font-bold text-slate-800">{stat.value}</p>
              </div>
            ))}
          </div>

          <p className="text-slate-600 text-sm leading-relaxed text-justify">{currentProject.overview}</p>
          
          <div className="space-y-8">
            {/* My Role */}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <i className="fa-solid fa-user-tag text-blue-500"></i> My Role
              </p>
              <div className="flex flex-wrap gap-2">
                {currentProject.role.map((r, i) => (
                  <span key={i} className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm shadow-blue-100">{r}</span>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <i className="fa-solid fa-layer-group text-slate-400"></i> Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {currentProject.tech.map((t, i) => (
                  <span key={i} className="bg-slate-100 text-slate-600 border border-slate-200 px-4 py-1.5 rounded-full text-xs font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Pipeline */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <i className="fa-solid fa-code-branch text-blue-500"></i> Project Workflow
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm text-blue-600 font-semibold">
              {currentProject.pipeline.map((step, idx, arr) => (
                <React.Fragment key={idx}>
                  <span className="bg-blue-100 px-3 py-1.5 rounded-lg">{step}</span>
                  {idx < arr.length - 1 && <i className="fa-solid fa-arrow-right text-slate-400 text-xs shrink-0"></i>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setShowDetails(!showDetails)}
            className="mt-4 text-blue-600 text-sm font-bold flex items-center gap-2 hover:text-blue-700 transition"
          >
            <i className={`fa-solid fa-chevron-${showDetails ? 'up' : 'down'} text-xs transition-transform`}></i>
            {showDetails ? 'Hide Details' : 'Show Technical Details'}
          </button>

          {/* Technical Details */}
          {showDetails && (
            <div className="mt-8 pt-8 border-t border-slate-200 space-y-12">
              
              {/* Contributions */}
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                   Key Contributions
                </p>
                <ul className="space-y-3 pl-1">
                  {currentProject.contributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></span>
                      <span className="leading-relaxed text-justify">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Outcomes */}
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                   Key Outcomes
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentProject.outcomes.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-full border border-slate-200 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-check text-blue-600"></i>
                      </div>
                      <span className="text-sm text-slate-600 font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visuals */}
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                Visualizations
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  {currentProject.visuals.map((vis, i) => (
                    <div key={i} className="bg-slate-100 p-5 rounded-2xl border border-slate-200 space-y-4">
                      <p className="text-sm font-bold text-slate-700">{vis.title}</p>
                      <div className="relative aspect-[4/3] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                        <Image src={vis.src} alt={vis.title} fill className="object-contain p-2" />
                      </div>
                      <p className="text-xs text-slate-500 text-justify leading-relaxed">{vis.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Github Button */}
              <div className="mt-8 text-left">
                <a 
                  href={currentProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-md shadow-blue-200"
                >
                  <i className="fa-brands fa-github text-lg"></i> View Full Code on GitHub
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mb-12">
        <button 
          onClick={handlePrev}
          className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 transition font-bold text-sm flex items-center gap-2"
        >
          <i className="fa-solid fa-chevron-left"></i> Previous
        </button>
        <button 
          onClick={handleNext}
          className="bg-blue-600 text-white px-8 py-2.5 rounded-full hover:bg-blue-700 transition font-bold text-sm flex items-center gap-2 shadow-md shadow-blue-200"
        >
          Next Project <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}
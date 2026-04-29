export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-10 py-24 text-center">
      <div className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wide">
        <i className="fa-solid fa-layer-group mr-1"></i> TECHNICAL SKILLS
      </div>
      <h2 className="text-4xl font-bold mb-4">What I Work With</h2>
      <p className="text-slate-500 mb-12 max-w-xl mx-auto">
        A toolkit built through coursework and personal projects.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {/* Card 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-code"></i>
            </div>
            <h3 className="font-bold text-lg">Programming</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-slate-50 text-slate-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-100">Python</span>
            <span className="bg-slate-50 text-slate-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-100">SQL</span>
            <span className="bg-slate-50 text-slate-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-100">R</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-database"></i>
            </div>
            <h3 className="font-bold text-lg">Database</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-medium">PostgreSQL</span>
            <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-medium">MySQL</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-server"></i>
            </div>
            <h3 className="font-bold text-lg">Data Engineering</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-sm font-medium">Apache Kafka</span>
            <span className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-sm font-medium">Pentaho ETL</span>
            <span className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-sm font-medium">Docker</span>
            <span className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-sm font-medium">DW Modeling</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-microchip"></i>
            </div>
            <h3 className="font-bold text-lg">Machine Learning / AI</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-purple-50 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">Decision Tree</span>
            <span className="bg-purple-50 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">Random Forest</span>
            <span className="bg-purple-50 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">XGBoost</span>
            <span className="bg-purple-50 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">K-Means</span>
            <span className="bg-purple-50 text-purple-600 px-4 py-1.5 rounded-full text-sm font-medium">PhoBERT (NLP)</span>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-chart-pie"></i>
            </div>
            <h3 className="font-bold text-lg">Analytics & Visualization</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-sm font-medium">Power BI</span>
            <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-sm font-medium">Matplotlib</span>
            <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-sm font-medium">Seaborn</span>
            <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-sm font-medium">EDA</span>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-screwdriver-wrench"></i>
            </div>
            <h3 className="font-bold text-lg">Tools & Environment</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium">Git</span>
            <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium">Jupyter Notebook</span>
            <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium">VSCode</span>
            <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium">Linux</span>
          </div>
        </div>
      </div>
    </section>
  );
}
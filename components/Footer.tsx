export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-xl font-bold">
          <i className="fa-solid fa-cubes text-blue-600"></i> Tien
        </div>
        <div className="flex gap-6 text-sm font-medium text-slate-500">
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
          <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
        </div>
        <div className="text-sm text-slate-400">
          &copy; {new Date().getFullYear()} Truong Phuoc Tien
        </div>
      </div>
    </footer>
  );
}
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-xl font-semibold tracking-tight">
          Quinton Jernigan
        </a>

        <nav className="flex gap-6 text-sm text-slate-300">
          <a href="#about" className="transition hover:text-cyan-300">
            About
          </a>
          <a href="#skills" className="transition hover:text-cyan-300">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-cyan-300">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-cyan-300">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
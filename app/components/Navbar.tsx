import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-emerald-900/30 px-4 py-3.5 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <div className="font-extrabold text-xl tracking-tight bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
          Bongo Academy
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-slate-300 hover:text-emerald-300 hover:bg-slate-800/70 px-3.5 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Home
          </Link>
          <Link
            href="/players"
            className="text-slate-300 hover:text-emerald-300 hover:bg-slate-800/70 px-3.5 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Players
          </Link>
        </div>
      </div>
    </nav>
  );
}
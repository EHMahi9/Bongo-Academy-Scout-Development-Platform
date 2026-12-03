import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 max-w-3xl mx-auto">
      {/* Platform Badge */}
      <span className="inline-block px-3.5 py-1 mb-6 text-xs font-semibold tracking-wider uppercase rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200/60">
        Scout & Development Platform
      </span>

      {/* Hero Heading */}
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-linear-to-r from-emerald-950 via-teal-900 to-emerald-800 bg-clip-text text-transparent dark:from-emerald-200 dark:to-teal-400">
        Welcome to Bongo Academy
      </h1>

      {/* Description */}
      <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
        Your one-stop platform for scouting and developing talent.
      </p>

      {/* CTA Button */}
      <div className="mt-8">
        <Link
          href="/players"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          View Players →
        </Link>
      </div>
    </section>
  );
}
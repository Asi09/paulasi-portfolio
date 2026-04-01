export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6 text-slate-950 dark:text-slate-100">
        <div className="rounded-3xl border border-slate-200/60 bg-slate-50/90 p-10 shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/30">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Design-driven interfaces with strong React foundations.</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-300">
            I'm Paul Asi Espinosa, a frontend developer based in Cebu. I create responsive web applications with clean code and thoughtful design. I'm passionate about building beautiful, user-friendly experiences.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">Modern UI</p>
              <p className="mt-3 text-slate-700 dark:text-slate-300">Component-first design and consistent typography deliver polished experiences.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">Clean Code</p>
              <p className="mt-3 text-slate-300">Reusable components and readable code make each page easy to maintain.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

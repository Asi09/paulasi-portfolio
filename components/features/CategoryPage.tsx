type CategoryPageProps = {
  segments: string[];
};

export default function CategoryPage({ segments }: CategoryPageProps) {
  const label = segments.length ? segments.join(" / ") : "General";

  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6 text-slate-100">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Category</p>
        <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">Category: {label}</h1>
        <p className="max-w-3xl text-slate-300">
          This dynamic category page demonstrates a catch-all route and renders the selected segment path without requiring additional page logic in the root folder.
        </p>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-200">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Route segments</p>
          <p className="mt-3 text-lg text-slate-950 dark:text-white">{segments.length ? segments.join(" → ") : "No category selected."}</p>
        </div>
      </div>
    </section>
  );
}

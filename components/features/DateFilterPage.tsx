type DateFilterPageProps = {
  segments?: string[];
};

export default function DateFilterPage({ segments }: DateFilterPageProps) {
  const selection = segments?.length ? segments.join("/") : "All dates";

  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6 text-slate-100">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Date filter</p>
        <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">Showing articles for {selection}</h1>
        <p className="max-w-3xl text-slate-300">
          This optional catch-all route scopes date filters at the root of the date folder. Navigate to paths like /date/2026 or /date/2026/03 to see the segment values.
        </p>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 text-slate-200">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Selected date</p>
          <p className="mt-3 text-lg text-slate-950 dark:text-white">{selection}</p>
        </div>
      </div>
    </section>
  );
}

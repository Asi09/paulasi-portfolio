import Link from "next/link";

const categories = [
  { label: "UI Design", path: "/category/ui" },
  { label: "Frontend", path: "/category/frontend" },
  { label: "Product", path: "/category/product" },
];

export default function CategoryIndexPage() {
  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6 text-slate-100">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Category</p>
        <h1 className="text-4xl font-semibold text-white">Browse category examples</h1>
        <p className="max-w-3xl text-slate-300">
          This page demonstrates category routing with a catch-all segment located under the category route.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.path}
              href={category.path}
              className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 text-slate-100 transition hover:border-cyan-400/20"
            >
              <p className="text-lg font-semibold text-white">{category.label}</p>
              <p className="mt-2 text-slate-300">View related articles and examples in this category.</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

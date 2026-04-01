import Link from "next/link";

const posts = [
  {
    slug: "designing-modern-portfolios",
    title: "Designing Modern Portfolios",
    excerpt: "How to create a polished personal website with a strong brand and clear content structure.",
  },
  {
    slug: "nextjs-layout-patterns",
    title: "Next.js Layout Patterns",
    excerpt: "A practical guide to structuring App Router projects with reusable components.",
  },
  {
    slug: "responsive-ui-basics",
    title: "Responsive UI Basics",
    excerpt: "Best practices for building adaptive interfaces across mobile and desktop screens.",
  },
];

export default function BlogIndex() {
  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6 text-slate-100">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Blog</p>
          <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">Latest posts, design notes, and development tips.</h1>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/30 hover:bg-slate-800"
          >
            ← Back to portfolio
          </Link>
        </div>
        <div className="grid gap-5">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 transition hover:border-cyan-400/20">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">{post.title}</h2>
                  <p className="mt-3 text-slate-300">{post.excerpt}</p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 sm:mt-0"
                >
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

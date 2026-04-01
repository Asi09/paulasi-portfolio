import Link from "next/link";

type BlogPostProps = {
  slug: string;
};

const articles: Record<string, { title: string; content: string[] }> = {
  "designing-modern-portfolios": {
    title: "Designing Modern Portfolios",
    content: [
      "A strong portfolio presents your work clearly, communicates your process, and shows your best projects.",
      "Use simple layouts, consistent spacing, and accessible typography to build trust with visitors.",
      "Keep sections focused and make sure every project has context, goals, and outcomes.",
    ],
  },
  "nextjs-layout-patterns": {
    title: "Next.js Layout Patterns",
    content: [
      "App Router makes it easy to separate page structure from reusable section components.",
      "Use nested layouts for shared navigation and page-specific section components for cleaner files.",
      "Keep client logic in dedicated components and avoid putting large UI logic directly inside page files.",
    ],
  },
  "responsive-ui-basics": {
    title: "Responsive UI Basics",
    content: [
      "Mobile-first design helps you build adaptable interfaces that scale across devices.",
      "Flexbox, grid, and responsive utilities create layouts that feel natural at every screen width.",
      "Use readable font sizes, generous spacing, and clear call-to-action buttons to improve usability.",
    ],
  },
};

export default function BlogPost({ slug }: BlogPostProps) {
  const article = articles[slug];

  if (!article) {
    return (
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-slate-950/80 p-10 text-slate-200">
          <Link
            href="/blog"
            className="inline-flex items-center rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/30 hover:bg-slate-800"
          >
            ← Back to blog
          </Link>
          <h1 className="mt-6 text-3xl font-semibold text-slate-950 dark:text-white">Post not found</h1>
          <p className="mt-4 text-slate-300">The article you requested does not exist. Please check the URL or return to the blog overview.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-slate-950/80 p-10 shadow-2xl shadow-black/20 text-slate-100">
        <Link
          href="/blog"
          className="inline-flex items-center rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/30 hover:bg-slate-800"
        >
          ← Back to blog
        </Link>
        <p className="mt-6 text-sm uppercase tracking-[0.25em] text-cyan-300">Blog article</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">{article.title}</h1>
        <div className="mt-8 space-y-6 text-slate-300">
          {article.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

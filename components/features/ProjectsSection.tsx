import Image from "next/image";

const projects = [
  {
    title: "Profile Card",
    description: "The Profile Card is a reusable React component designed to elegantly display user information in a compact, visually appealing format. It highlights key details such as name, role, contact links, and a profile image, making it perfect for portfolios, dashboards, or social apps.",
    category: "React, CSS",
    image: "/project-1.jpg",
    repositoryUrl: "https://github.com/Asi09/apps-dev-react",
  },
  {
    title: "Asi Techno Shop",
    description: "The E‑Commerce Web Application is a modern, responsive shopping platform built with React and styled using Tailwind CSS. It integrates external APIs to fetch product data dynamically, ensuring a seamless and scalable shopping experience.",
    category: "React, Tailwind",
    image: "/project-2.jpg",
    repositoryUrl: "https://https//github.com/Asi09/prelimproductasi",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Projects</p>
          <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Selected work and recent builds.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-3xl border border-slate-200/60 bg-slate-50/90 shadow-2xl shadow-black/10 transition hover:-translate-y-1 hover:border-cyan-400/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
              <div className="relative h-56 w-full bg-slate-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 p-6">
                <span className="text-xs uppercase tracking-[0.25em] text-cyan-300">{project.category}</span>
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
                <p className="text-slate-700 dark:text-slate-300">{project.description}</p>
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  View repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

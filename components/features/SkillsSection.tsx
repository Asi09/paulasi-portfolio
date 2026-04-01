const skills = [
  { name: "React", level: "Advanced" },
  { name: "Next.js", level: "Modern architecture" },
  { name: "Tailwind CSS", level: "Responsive design" },
  { name: "TypeScript", level: "Type-safe interfaces" },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-slate-200/60 bg-slate-50/90 p-10 shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Skills</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Tools, frameworks, and systems I use daily.</h2>
            </div>
            <p className="max-w-2xl text-slate-300">
              I focus on frontend technologies that enable fast, accessible interfaces and maintainable product codebases.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name} className="rounded-3xl border border-slate-200/60 bg-slate-50/90 p-6 text-slate-950 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                <p className="text-xl font-semibold text-slate-950 dark:text-white">{skill.name}</p>
                <p className="mt-2 text-slate-700 dark:text-slate-300">{skill.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

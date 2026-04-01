import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
        <div className="space-y-8 text-slate-950 dark:text-slate-100">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-200">
            frontend developer
          </span>
          <div className="space-y-6">
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              Crafting digital <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-orange-400 bg-clip-text text-transparent">experiences</span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
              I design and build beautiful, responsive web interfaces with modern React, clean code architecture, and smooth animations.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              View My Work
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Active Builds", value: "02" },
              { label: "Systems Shipped", value: "02" },
              { label: "Weekly Focus", value: "32h" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-slate-200/60 bg-slate-50/90 p-6 text-slate-950 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                <p className="text-3xl font-semibold text-slate-950 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="group relative mx-auto max-w-md rounded-[2rem] border border-slate-200/60 bg-slate-50/90 p-5 shadow-2xl shadow-black/40 dark:border-white/10 dark:bg-slate-950/80">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/60 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 p-5 shadow-inner shadow-black/10 dark:border-white/10 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:shadow-black/30">
            <div className="aspect-[4/5] w-full rounded-[1.5rem] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),_linear-gradient(135deg,_#e2e8f0_0%,_#f8fafc_100%)] p-3 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),_linear-gradient(135deg,_#0f172a_0%,_#020617_100%)]">
              <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-slate-200/60 bg-slate-100 p-6 shadow-lg shadow-slate-200/10 dark:border-white/10 dark:bg-slate-950/90 dark:shadow-cyan-500/10">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-3.5 w-3.5 rounded-full bg-emerald-400 shadow shadow-emerald-400/40"></span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Open to projects</p>
                    <p className="text-lg font-semibold text-slate-950 dark:text-white">Available Now</p>
                  </div>
                </div>
                <div className="mt-6 flex-1 rounded-3xl bg-slate-100/80 p-6 text-slate-950 shadow-inner shadow-slate-200/50 dark:bg-slate-900/80 dark:text-slate-300 dark:shadow-slate-950/50">
                  <div className="h-full rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:border-white/10 dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900">
                    <div className="flex h-full items-center justify-center rounded-3xl bg-slate-50/90 dark:bg-slate-950/90">
                      <Image
                        src="/profile.jpg"
                        alt="Profile picture"
                        width={280}
                        height={360}
                        className="h-full w-full rounded-3xl object-cover"
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-6 text-slate-400">
                  Interested in new opportunities and collaborations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/common/ThemeToggle";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-slate-100/80 text-slate-950 border-b border-slate-200/60 backdrop-blur-xl dark:bg-slate-950/80 dark:text-slate-100 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-sm text-slate-950 dark:text-slate-100">
        <Link href="/" className="font-semibold tracking-[0.22em] text-cyan-300">
          PORTFOLIO
        </Link>
        <nav className="hidden items-center gap-4 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-cyan-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="#contact"
            className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200/60 bg-slate-50/90 p-10 shadow-2xl shadow-black/10 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Let’s build something together.</h2>
            <p className="mt-4 max-w-xl text-slate-300">
              I’m available for freelance work, contract roles, or project collaboration. Reach out and let’s discuss how we can create an exceptional experience.
            </p>
            <div className="mt-8 space-y-4 text-slate-300">
              <p>
                <span className="font-semibold text-slate-950 dark:text-white">Email:</span> paulasi.espinosa09@gmail.com
              </p>
              <p>
                <span className="font-semibold text-slate-950 dark:text-white">Location:</span> Poblacion, Cordova, Cebu
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Request</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Send a quick note</h3>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-200/60 bg-slate-100/90 p-4 text-slate-950 shadow-sm dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-300">Name</div>
              <div className="rounded-3xl border border-slate-200/60 bg-slate-100/90 p-4 text-slate-950 shadow-sm dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-300">Email</div>
              <div className="rounded-3xl border border-slate-200/60 bg-slate-100/90 p-4 text-slate-950 shadow-sm dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-300">Message</div>
              <button className="w-full rounded-full bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

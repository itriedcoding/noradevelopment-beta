export default function Home() {
  return (
    <div className="min-h-[80vh] py-20">
      <section className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[--border] bg-black/30 px-3 py-1 text-xs text-white/70">
          <span className="size-2 rounded-full bg-[--color-accent]"></span>
          Est. June 2025
        </div>
        <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight">
          Advanced Discord Bots & Modern Websites
        </h1>
        <p className="mt-4 text-white/70 max-w-2xl mx-auto">
          Nora Development builds high-performance Discord bots and beautiful, fast websites using Next.js.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="/contact" className="btn-primary px-6 py-3 text-sm font-medium shadow-lg">Get a Quote</a>
          <a href="/portfolio" className="px-6 py-3 text-sm font-medium rounded-lg border border-[--border] bg-black/30 hover:bg-black/40">View Portfolio</a>
        </div>
      </section>

      <section className="mt-20 grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold">Discord Bot Development</h3>
          <p className="mt-2 text-white/70">Custom, scalable bots with slash commands, automations, dashboards, and robust moderation.</p>
          <a href="/services/discord-bots" className="mt-4 inline-block text-[--color-accent]">Learn more →</a>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-semibold">Website Development</h3>
          <p className="mt-2 text-white/70">SEO-friendly, accessible websites with modern design and excellent performance.</p>
          <a href="/services/websites" className="mt-4 inline-block text-[--color-accent]">Learn more →</a>
        </div>
      </section>

      <section className="mt-20 card p-8 text-center">
        <h3 className="text-2xl font-semibold">Ready to build?</h3>
        <p className="mt-2 text-white/70">Tell us about your project and we’ll get back within 24 hours.</p>
        <a href="/contact" className="mt-6 inline-block btn-primary px-6 py-3 text-sm font-medium">Start your project</a>
      </section>
    </div>
  );
}

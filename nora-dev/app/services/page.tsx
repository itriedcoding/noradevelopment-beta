export const metadata = {
  title: "Services",
  description: "Discord Bot Development and Website Development services by Nora Development.",
};

export default function ServicesPage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Services</h1>
      <p className="mt-2 text-white/70 max-w-2xl">
        We specialize in custom Discord bot development and modern, high-performance websites.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <a href="/services/discord-bots" className="card p-6 block hover:brightness-110">
          <h2 className="text-xl font-semibold">Discord Bot Development</h2>
          <p className="mt-2 text-white/70">Slash commands, automations, dashboards, high availability, and moderation tools.</p>
        </a>
        <a href="/services/websites" className="card p-6 block hover:brightness-110">
          <h2 className="text-xl font-semibold">Website Development</h2>
          <p className="mt-2 text-white/70">Beautiful, accessible websites with SEO best practices and top performance.</p>
        </a>
      </div>
    </div>
  );
}

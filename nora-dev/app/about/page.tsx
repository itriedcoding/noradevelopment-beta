export const metadata = {
  title: "About Nora Development",
  description: "We craft advanced Discord bots and modern websites. Est. June 2025.",
};

export default function AboutPage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">About Nora Development</h1>
      <p className="mt-2 text-white/70 max-w-2xl">
        Founded in June 2025, we help communities and businesses with automation and web presence.
      </p>
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="card p-6">
          <div className="text-sm text-white/60">Focus</div>
          <div className="mt-1 font-medium">Discord Bots & Websites</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-white/60">Stack</div>
          <div className="mt-1 font-medium">Next.js, TypeScript, Tailwind</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-white/60">Principles</div>
          <div className="mt-1 font-medium">Performance, Reliability, UX</div>
        </div>
      </div>
    </div>
  );
}

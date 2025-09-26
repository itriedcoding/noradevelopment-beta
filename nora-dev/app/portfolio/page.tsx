export const metadata = {
  title: "Portfolio",
  description: "Selected projects and case studies by Nora Development.",
};

const items = [
  {
    title: "Community Automations Bot",
    description: "Moderation, tickets, leveling, and analytics dashboard.",
  },
  {
    title: "SaaS Marketing Site",
    description: "Accessible, fast, and SEO-optimized Next.js site.",
  },
  {
    title: "Gaming Server Bot",
    description: "Matchmaking, leaderboards, and role management.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Portfolio</h1>
      <p className="mt-2 text-white/70 max-w-2xl">A few examples of what we build.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.title} className="card p-6">
            <div className="font-medium">{item.title}</div>
            <div className="mt-1 text-white/70 text-sm">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

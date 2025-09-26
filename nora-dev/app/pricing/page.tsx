export const metadata = {
  title: "Pricing",
  description: "Transparent pricing for Discord bots and websites.",
};

const tiers = [
  {
    name: "Starter",
    price: "$499+",
    features: ["Basic bot or landing page", "2 revisions", "Email support"],
  },
  {
    name: "Growth",
    price: "$1,999+",
    features: ["Advanced features", "Design system", "Priority support"],
  },
  {
    name: "Scale",
    price: "Custom",
    features: ["Dashboards", "Integrations", "SLA & monitoring"],
  },
];

export default function PricingPage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Pricing</h1>
      <p className="mt-2 text-white/70 max-w-2xl">Flexible engagement for every stage.</p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div key={t.name} className="card p-6 flex flex-col">
            <div className="text-white/80">{t.name}</div>
            <div className="text-3xl font-semibold mt-1">{t.price}</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {t.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <a href="/contact" className="mt-6 btn-primary px-5 py-2 text-sm text-center">Get started</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export const metadata = {
  title: "Discord Bot Development",
  description: "Custom Discord bots with commands, automations, and dashboards.",
};

export default function DiscordBotsServicePage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Discord Bot Development</h1>
      <p className="mt-2 text-white/70 max-w-2xl">
        We build robust bots with slash commands, permissions, queue workers, dashboards, and scalable infra.
      </p>
      <ul className="mt-6 grid md:grid-cols-2 gap-4">
        <li className="card p-6">Automation workflows, moderation, ticketing, leveling</li>
        <li className="card p-6">Slash commands, autocomplete, buttons, and modals</li>
        <li className="card p-6">Dashboards with analytics and role-based access</li>
        <li className="card p-6">Reliable hosting and monitoring</li>
      </ul>
      <a href="/contact" className="mt-8 inline-block btn-primary px-6 py-3 text-sm font-medium">Start your bot</a>
    </div>
  );
}

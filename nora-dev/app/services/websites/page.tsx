export const metadata = {
  title: "Website Development",
  description: "Modern websites with excellent UX, accessibility, and SEO.",
};

export default function WebsitesServicePage() {
  return (
    <div className="py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Website Development</h1>
      <p className="mt-2 text-white/70 max-w-2xl">
        Fast, responsive websites using Next.js, with accessible UI and strong SEO foundations.
      </p>
      <ul className="mt-6 grid md:grid-cols-2 gap-4">
        <li className="card p-6">Design systems and component libraries</li>
        <li className="card p-6">Static, SSR, and ISR strategies</li>
        <li className="card p-6">SEO, analytics, and performance budgets</li>
        <li className="card p-6">CMS integrations and forms</li>
      </ul>
      <a href="/contact" className="mt-8 inline-block btn-primary px-6 py-3 text-sm font-medium">Build my website</a>
    </div>
  );
}

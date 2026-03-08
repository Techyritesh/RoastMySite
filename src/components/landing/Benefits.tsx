const benefits = [
  {
    title: "SEO Analysis",
    description:
      "Find out why Google isn't ranking your site. Get specific fixes for meta tags, content structure, and technical SEO.",
    icon: "&#x1F50D;",
  },
  {
    title: "Conversion Audit",
    description:
      "Discover why visitors aren't converting. Identify CTA problems, messaging gaps, and friction points killing your sales.",
    icon: "&#x1F4C8;",
  },
  {
    title: "UX Review",
    description:
      "See your site through your users' eyes. Get actionable UX feedback on layout, readability, and navigation.",
    icon: "&#x1F3AF;",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">
        What You Get
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
        A complete AI audit of your website in seconds — no signup, no fluff.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-colors"
          >
            <div
              className="text-3xl mb-4"
              dangerouslySetInnerHTML={{ __html: b.icon }}
            />
            <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {b.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

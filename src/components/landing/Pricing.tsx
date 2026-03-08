const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["3 audits per month", "SEO + Conversion + UX scores", "Website roast", "Top 10 issues"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    features: [
      "Unlimited audits",
      "Everything in Free",
      "Cold email generator",
      "LinkedIn DM generator",
      "PDF export",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$49",
    period: "/month",
    features: [
      "Unlimited audits",
      "Everything in Pro",
      "Bulk URL analysis",
      "White-label reports",
      "Priority support",
    ],
    cta: "Start Agency Plan",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">
        Simple Pricing
      </h2>
      <p className="text-gray-400 text-center mb-12">
        Start free. Upgrade when you need more.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl p-8 border ${
              plan.highlighted
                ? "bg-gradient-to-b from-orange-500/10 to-transparent border-orange-500/30"
                : "bg-white/5 border-white/10"
            }`}
          >
            <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-gray-400 text-sm">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-green-400 mt-0.5">&#x2713;</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                plan.highlighted
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

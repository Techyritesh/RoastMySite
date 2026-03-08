interface RoastSectionProps {
  roast: {
    biggestMistake: string;
    worstConversionIssue: string;
    seoOpportunity: string;
    quickFix: string;
  };
}

export default function RoastSection({ roast }: RoastSectionProps) {
  const items = [
    { label: "Biggest Mistake", text: roast.biggestMistake },
    { label: "Worst Conversion Issue", text: roast.worstConversionIssue },
    { label: "SEO Opportunity They're Missing", text: roast.seoOpportunity },
    { label: "One Simple Fix to Increase Leads", text: roast.quickFix },
  ];

  return (
    <div className="bg-gradient-to-b from-orange-500/10 to-transparent border border-orange-500/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">&#x1F525;</span>
        <h3 className="text-xl font-semibold text-orange-400">Website Roast</h3>
      </div>

      <div className="space-y-5">
        {items.map((item, i) => (
          <div key={i}>
            <h4 className="text-sm font-semibold text-orange-300 mb-1">
              {i + 1}. {item.label}
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

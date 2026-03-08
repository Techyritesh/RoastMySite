interface SuggestionsProps {
  improvements: string[];
}

export default function Suggestions({ improvements }: SuggestionsProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-4">Improvement Suggestions</h3>
      <ol className="space-y-3">
        {improvements.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-semibold">
              {i + 1}
            </span>
            <span className="text-gray-300">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

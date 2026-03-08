interface QuickWinsProps {
  wins: string[];
}

export default function QuickWins({ wins }: QuickWinsProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-4">3 Quick Wins</h3>
      <div className="space-y-3">
        {wins.map((win, i) => (
          <div
            key={i}
            className="flex items-start gap-3 text-sm bg-green-500/5 border border-green-500/10 rounded-xl p-3"
          >
            <span className="text-green-400 font-semibold">{i + 1}.</span>
            <span className="text-gray-300">{win}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ScoreCardProps {
  label: string;
  score: number;
  explanation: string;
}

function getScoreColor(score: number) {
  if (score >= 71) return { ring: "text-green-400", bg: "bg-green-400" };
  if (score >= 41) return { ring: "text-yellow-400", bg: "bg-yellow-400" };
  return { ring: "text-red-400", bg: "bg-red-400" };
}

export default function ScoreCard({ label, score, explanation }: ScoreCardProps) {
  const color = getScoreColor(score);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center">
      <div className="relative w-28 h-28 mb-4">
        <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-white/10"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={color.ring}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold">{score}</span>
        </div>
      </div>
      <h3 className="text-lg font-semibold mb-2">{label}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{explanation}</p>
    </div>
  );
}

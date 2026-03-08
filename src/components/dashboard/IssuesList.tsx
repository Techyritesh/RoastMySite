interface IssuesListProps {
  issues: string[];
}

export default function IssuesList({ issues }: IssuesListProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-semibold mb-4">Top Issues</h3>
      <ol className="space-y-3">
        {issues.map((issue, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs font-semibold">
              {i + 1}
            </span>
            <span className="text-gray-300">{issue}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

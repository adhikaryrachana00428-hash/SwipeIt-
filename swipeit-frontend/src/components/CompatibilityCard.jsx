export default function CompatibilityCard({ score, strengths = [], warnings = [], onConnect }) {
  const scoreNum = Number(score) || 0;
  const isHigh = scoreNum >= 80;
  const isMid = scoreNum >= 50 && scoreNum < 80;
  const scoreColor = isHigh ? "text-[#10B981]" : isMid ? "text-[#F59E0B]" : "text-[#F43F5E]";

  return (
    <div className="bg-[#1E293B] rounded-2xl border border-[#334155] p-8 max-w-md w-full text-center shadow-xl">
      <h2 className="text-xl font-semibold text-white mb-6">Compatibility Score</h2>
      <div className={`text-6xl font-extrabold mb-6 ${scoreColor}`}>{scoreNum}%</div>

      {strengths.length > 0 && (
        <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 p-4 mb-4 text-left">
          <p className="text-sm font-medium text-[#94A3B8] mb-2">Strengths</p>
          <ul className="space-y-1">
            {strengths.map((s, i) => (
              <li key={i} className="text-sm text-[#F1F5F9] flex items-start gap-2">
                <span className="text-[#10B981] shrink-0">🟢</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/30 p-4 mb-6 text-left">
          <p className="text-sm font-medium text-[#94A3B8] mb-2">Risk warnings</p>
          <ul className="space-y-1">
            {warnings.map((w, i) => (
              <li key={i} className="text-sm text-[#F1F5F9] flex items-start gap-2">
                <span className="text-[#F43F5E] shrink-0">⚠</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {onConnect && (
        <button
          type="button"
          onClick={onConnect}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Connect
        </button>
      )}
    </div>
  );
}

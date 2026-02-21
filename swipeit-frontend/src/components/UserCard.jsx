import { useNavigate } from "react-router-dom";

export default function UserCard({ match, onSwipeLeft, onSwipeRight }) {
  const navigate = useNavigate();
  const { name, user, score, category } = match;
  const skills = user?.skillsHave || [];
  const role = user?.role || "—";

  return (
    <div className="bg-[#1E293B] rounded-2xl border border-[#334155] shadow-xl overflow-hidden hover:border-[#6366F1]/50 transition-all duration-300">
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
        <p className="text-sm text-[#94A3B8] mb-2">
          <span className="text-[#F1F5F9]">Skills:</span> {skills.length ? skills.join(", ") : "—"}
        </p>
        <p className="text-sm text-[#94A3B8] mb-4">
          <span className="text-[#F1F5F9]">Role:</span> {role}
        </p>
        {score != null && (
          <p className="text-xs text-[#6366F1] mb-3">{category} · {score}%</p>
        )}
        <button
          type="button"
          onClick={() => navigate("/result", { state: { match } })}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity"
        >
          View Compatibility
        </button>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={() => onSwipeLeft?.(match)}
            className="flex-1 py-2 rounded-xl border border-[#F43F5E]/50 text-[#F43F5E] font-medium hover:bg-[#F43F5E]/10 transition-colors"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={() => onSwipeRight?.(match)}
            className="flex-1 py-2 rounded-xl border border-[#10B981]/50 text-[#10B981] font-medium hover:bg-[#10B981]/10 transition-colors"
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';

function getInitials(name) {
  if (!name || !name.trim()) return '?';
  return name
    .trim()
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function skillsDisplay(skillsHave) {
  if (typeof skillsHave === 'string') return skillsHave.trim() || '—';
  if (Array.isArray(skillsHave)) return skillsHave.length ? skillsHave.join(', ') : '—';
  return '—';
}

export default function UserCard({ match, onSwipeLeft, onSwipeRight }) {
  const navigate = useNavigate();
  const { name, user, score, category } = match;
  const role = user?.role || '—';
  const skillsHave = skillsDisplay(user?.skillsHave);
  const sleep = user?.sleep || '';
  const timezone = user?.timezone || '';
  const workStyle = user?.workStyle || '';
  const availability = user?.availability || '';
  const profileImage = user?.profileImage || user?.photoURL || '';

  return (
    <div className="bg-[#1E293B] rounded-2xl border border-[#334155] shadow-xl overflow-hidden hover:border-[#6366F1]/50 transition-all duration-300">
      <div className="aspect-[4/3] bg-[#0F1728] relative flex items-center justify-center overflow-hidden">
        {profileImage ? (
          <img
            src={profileImage}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center text-2xl font-bold text-white">
            {getInitials(name)}
          </div>
        )}
        {score != null && (
          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#0F1728]/80 text-xs font-medium text-[#6366F1]">
            {score}%
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
        <p className="text-sm text-[#94A3B8] mb-1">
          <span className="text-[#F1F5F9]">Role:</span> {role}
        </p>
        <div className="mb-2">
          <p className="text-xs text-[#94A3B8] mb-0.5">Skills</p>
          <p className="text-sm text-[#F1F5F9]">{skillsHave}</p>
        </div>
        <div className="flex flex-wrap gap-2 mb-3 text-xs text-[#94A3B8]">
          {workStyle && <span className="bg-[#334155] px-2 py-0.5 rounded">Work: {workStyle}</span>}
          {sleep && <span className="bg-[#334155] px-2 py-0.5 rounded">Sleep: {sleep}</span>}
          {timezone && <span className="bg-[#334155] px-2 py-0.5 rounded">{timezone}</span>}
          {availability && <span className="bg-[#334155] px-2 py-0.5 rounded">{availability}</span>}
        </div>
        {category && (
          <p className="text-xs text-[#6366F1] mb-3">{category}</p>
        )}
        <button
          type="button"
          onClick={() => navigate('/result', { state: { match } })}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity mb-3"
        >
          View Compatibility
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onSwipeLeft?.(match)}
            className="flex-1 py-2.5 rounded-xl border-2 border-[#F43F5E]/50 text-[#F43F5E] font-medium hover:bg-[#F43F5E]/10 transition-colors"
            aria-label="Reject"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => onSwipeRight?.(match)}
            className="flex-1 py-2.5 rounded-xl border-2 border-[#10B981]/50 text-[#10B981] font-medium hover:bg-[#10B981]/10 transition-colors"
            aria-label="Select"
          >
            Select
          </button>
        </div>
      </div>
    </div>
  );
}

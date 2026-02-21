import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CompatibilityCard from '../components/CompatibilityCard';

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const match = state?.match;

  if (!match) {
    return (
      <div className="min-h-screen bg-[#0F1728]">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-16 text-center">
          <p className="text-[#94A3B8] mb-4">No match data. Go back to matches.</p>
          <button
            type="button"
            onClick={() => navigate('/match')}
            className="px-4 py-2 rounded-xl bg-[#6366F1] text-white font-medium"
          >
            Back to matches
          </button>
        </div>
      </div>
    );
  }

  const { score, strengths = [], warnings = [], name, explanation } = match;

  const handleConnect = () => {
    alert(`Connect requested with ${name}. (Demo: backend integration can go here.)`);
    navigate('/match');
  };

  return (
    <div className="min-h-screen bg-[#0F1728]">
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-xl font-bold text-white mb-1 text-center">
          Compatibility with {name}
        </h1>
        <p className="text-sm text-[#94A3B8] mb-6 text-center">
          {explanation || 'Score and risk warnings below'}
        </p>
        <CompatibilityCard
          score={score}
          strengths={strengths}
          warnings={warnings}
          onConnect={handleConnect}
        />
        <button
          type="button"
          onClick={() => navigate('/match')}
          className="mt-6 text-[#94A3B8] hover:text-white font-medium text-sm"
        >
          ← Back to matches
        </button>
      </div>
    </div>
  );
}

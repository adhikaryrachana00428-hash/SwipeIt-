import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "../services/authService";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  if (location.pathname === "/") return null;

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch (e) {
      console.error(e);
      navigate("/");
    }
  };

  return (
    <nav className="bg-[#0F1728]/95 backdrop-blur border-b border-[#334155] sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/match" className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
          SkillSwap
        </Link>
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <Link
            to="/feed"
            className={`text-sm font-medium ${location.pathname === "/feed" ? "text-[#6366F1]" : "text-[#94A3B8] hover:text-white"}`}
          >
            Feed
          </Link>
          <Link
            to="/profile"
            className={`text-sm font-medium ${location.pathname === "/profile" ? "text-[#6366F1]" : "text-[#94A3B8] hover:text-white"}`}
          >
            Profile
          </Link>
          <Link
            to="/match"
            className={`text-sm font-medium ${location.pathname === "/match" ? "text-[#6366F1]" : "text-[#94A3B8] hover:text-white"}`}
          >
            Matches
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="text-sm font-medium text-[#94A3B8] hover:text-[#F43F5E] border border-[#334155] hover:border-[#F43F5E]/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}

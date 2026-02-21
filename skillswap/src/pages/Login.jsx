import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, signup, getCurrentUser } from '../services/authService';
import { saveUserProfile } from '../services/userService';

const MODE = { SIGN_IN: 'signIn', SIGN_UP: 'signUp' };

export default function Login() {
  const [mode, setMode] = useState(MODE.SIGN_IN);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/profile');
    } catch (err) {
      setError(err?.message || 'Log in failed. Check email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(email, password);
      const user = await getCurrentUser();
      if (user?.uid && name.trim()) {
        await saveUserProfile(user.uid, { name: name.trim() });
      }
      navigate('/profile');
    } catch (err) {
      setError(err?.message || 'Sign up failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const isSignIn = mode === MODE.SIGN_IN;

  return (
    <div className="min-h-screen bg-[#0F1728] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-[#6366F1] opacity-20 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#8B5CF6] opacity-20 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-[#10B981] opacity-10 blur-3xl animate-pulse-glow" />
        <div className="absolute top-3/4 right-1/3 w-48 h-48 rounded-full bg-[#F43F5E] opacity-10 blur-2xl animate-float" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-[#1E293B]/90 backdrop-blur-xl rounded-2xl border border-[#334155] shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] mb-2">
            SkillSwap
          </h1>
          <p className="text-center text-[#94A3B8] text-sm mb-6">
            Find your hackathon match
          </p>

          {/* Tabs */}
          <div className="flex rounded-xl bg-[#0F1728] p-1 mb-6">
            <button
              type="button"
              onClick={() => { setMode(MODE.SIGN_IN); setError(''); }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${isSignIn ? 'bg-[#6366F1] text-white' : 'text-[#94A3B8] hover:text-white'}`}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => { setMode(MODE.SIGN_UP); setError(''); }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${!isSignIn ? 'bg-[#6366F1] text-white' : 'text-[#94A3B8] hover:text-white'}`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <p className="text-sm text-[#F43F5E] bg-[#F43F5E]/10 rounded-lg px-3 py-2 border border-[#F43F5E]/30 mb-4">
              {error}
            </p>
          )}

          {isSignIn ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-70"
              >
                {loading ? 'Logging in…' : 'Log in'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#94A3B8] mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-70"
              >
                {loading ? 'Creating account…' : 'Sign Up'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

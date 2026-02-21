import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../services/authService';
import { saveUserProfile, getUserProfile } from '../services/userService';
import Navbar from '../components/Navbar';

const ROLES = ['Frontend Developer', 'Backend Developer', 'Full Stack', 'Designer', 'Leader', 'Researcher', 'Student'];
const WORK_STYLES = ['Fast', 'Structured', 'Chill', 'Fast-paced'];
const SLEEP_OPTIONS = ['Night Owl', 'Early Bird', 'All-nighter', 'Normal', 'Early sleeper'];
const AVAILABILITY_OPTIONS = ['Evenings', 'Mornings', 'Afternoons', 'Weekends', 'Flexible'];
const TIMEZONES = ['IST', 'PST', 'EST', 'CET', 'GMT', 'UTC', 'Other'];

export default function Profile() {
  const [name, setName] = useState('');
  const [availability, setAvailability] = useState('');
  const [role, setRole] = useState('');
  const [skillsHave, setSkillsHave] = useState('');
  const [sleep, setSleep] = useState('');
  const [timezone, setTimezone] = useState('');
  const [workStyle, setWorkStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const user = await getCurrentUser();
      if (!user) {
        navigate('/');
        return;
      }
      const profile = await getUserProfile(user.uid);
      if (cancelled || !profile) return;
      setName(profile.name || '');
      setAvailability(profile.availability || '');
      setRole(profile.role || '');
      setSkillsHave(typeof profile.skillsHave === 'string' ? profile.skillsHave : (Array.isArray(profile.skillsHave) ? profile.skillsHave.join(', ') : ''));
      setSleep(profile.sleep || '');
      setTimezone(profile.timezone || '');
      setWorkStyle(profile.workStyle || '');
    }
    load();
    return () => { cancelled = true; };
  }, [navigate]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await getCurrentUser();
      if (!user) {
        navigate('/');
        return;
      }
      const profile = {
        name: name.trim(),
        availability: availability.trim() || '',
        role: role.trim() || '',
        skillsHave: skillsHave.trim() || '',
        sleep: sleep.trim() || '',
        timezone: timezone.trim() || '',
        workStyle: workStyle.trim() || '',
      };
      await saveUserProfile(user.uid, profile);
      navigate('/match');
    } catch (err) {
      setError(err?.message || 'Failed to save.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1728]">
      <Navbar />
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="bg-[#1E293B] rounded-2xl border border-[#334155] shadow-xl overflow-hidden">
          <div className="p-6 md:p-8 border-b border-[#334155]">
            <h1 className="text-2xl font-bold text-white mb-1">Your profile</h1>
            <p className="text-[#94A3B8] text-sm">
              Saved as: name, availability, role, skillsHave, sleep, timezone, workStyle
            </p>
          </div>
          <form onSubmit={handleSave} className="p-6 md:p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Availability</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              >
                <option value="">Select</option>
                {AVAILABILITY_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              >
                <option value="">Select role</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Skills I have</label>
              <input
                type="text"
                value={skillsHave}
                onChange={(e) => setSkillsHave(e.target.value)}
                placeholder="e.g. UI Design , Node.js"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Sleep</label>
              <select
                value={sleep}
                onChange={(e) => setSleep(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              >
                <option value="">Select</option>
                {SLEEP_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              >
                <option value="">Select</option>
                {TIMEZONES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-1">Work style</label>
              <select
                value={workStyle}
                onChange={(e) => setWorkStyle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0F1728] border border-[#334155] text-white focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
              >
                <option value="">Select</option>
                {WORK_STYLES.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>
            {error && (
              <p className="text-sm text-[#F43F5E] bg-[#F43F5E]/10 rounded-lg px-3 py-2 border border-[#F43F5E]/30">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-70"
            >
              {loading ? 'Saving…' : 'Save & find matches'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { getAllUsers, getUserProfile } from '../services/userService';
import { runMatchingUtils } from '../utils/matchUtils';
import Navbar from '../components/Navbar';
import UserCard from '../components/UserCard';

const SWIPE_THRESHOLD = 80;

export default function Match() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [error, setError] = useState('');
  const [dragStart, setDragStart] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const navigate = useNavigate();

  const loadMatches = useCallback(async (uid) => {
    if (!uid) return;
    setLoading(true);
    setError('');
    try {
      let allUsers = [];
      try {
        allUsers = await getAllUsers();
      } catch (e) {
        console.error('getAllUsers failed', e);
        setError('Could not load users. Check Firebase connection.');
        setLoading(false);
        return;
      }
      if (!Array.isArray(allUsers)) allUsers = [];
      let currentProfile = allUsers.find(u => u.id === uid);
      if (!currentProfile) {
        const profile = await getUserProfile(uid);
        currentProfile = profile || {
          id: uid,
          name: '',
          availability: '',
          role: '',
          skillsHave: '',
          sleep: '',
          timezone: '',
          workStyle: '',
        };
      }
      let results = [];
      try {
        results = runMatchingUtils(currentProfile, allUsers);
      } catch (e) {
        console.error('runMatchingUtils failed', e);
        setError('Matching failed. Try again.');
        setLoading(false);
        return;
      }
      const list = Array.isArray(results) ? results.filter((m) => m.id && m.id !== 'none') : [];
      setMatches(list);
    } catch (err) {
      setError(err?.message || 'Failed to load matches.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      setAuthReady(true);
      if (!user?.uid) {
        navigate('/');
        return;
      }
      loadMatches(user.uid);
    });
    return () => unsub();
  }, [navigate, loadMatches]);

  const topMatch = matches[0];

  const removeTop = useCallback(() => {
    setMatches(prev => prev.slice(1));
    setDragOffset(0);
    setDragStart(null);
  }, []);

  const handleSwipeLeft = useCallback(() => {
    removeTop();
  }, [removeTop]);

  const handleSwipeRight = useCallback(() => {
    if (topMatch) navigate('/result', { state: { match: topMatch } });
    removeTop();
  }, [topMatch, navigate, removeTop]);

  const handleDragStart = (clientX) => {
    setDragStart({ x: clientX, time: Date.now() });
  };

  const handleDragMove = (clientX) => {
    if (dragStart === null) return;
    setDragOffset(clientX - dragStart.x);
  };

  const handleDragEnd = () => {
    if (dragStart === null) return;
    const dist = Math.abs(dragOffset);
    const shouldSwipe = dist > SWIPE_THRESHOLD && topMatch;
    if (shouldSwipe) {
      if (dragOffset > 0) handleSwipeRight();
      else handleSwipeLeft();
    }
    setDragStart(null);
    setDragOffset(0);
  };

  if (!authReady || loading) {
    return (
      <div className="min-h-screen bg-[#0F1728]">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-16 text-center">
          <p className="text-[#94A3B8]">{!authReady ? 'Checking login…' : 'Loading matches…'}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0F1728]">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-16 text-center">
          <p className="text-[#F43F5E] mb-4">{error}</p>
          <button
            type="button"
            onClick={loadMatches}
            className="px-4 py-2 rounded-xl bg-[#6366F1] text-white font-medium hover:opacity-90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!matches.length) {
    return (
      <div className="min-h-screen bg-[#0F1728]">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-16 text-center">
          <h2 className="text-xl font-bold text-white mb-2">No matches yet</h2>
          <p className="text-[#94A3B8] mb-4">
            Complete your profile or check back later for new users.
          </p>
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-medium"
          >
            Edit profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1728] pb-24">
      <Navbar />
      <div className="max-w-md mx-auto px-4 pt-6">
        <h1 className="text-xl font-bold text-white mb-1">Matches</h1>
        <p className="text-sm text-[#94A3B8] mb-6">
          Swipe or use Select / Reject. Tap “View Compatibility” for details.
        </p>

        <div
          className="relative mx-auto select-none"
          style={{ minHeight: 320, touchAction: 'none' }}
          onPointerDown={(e) => handleDragStart(e.clientX)}
          onPointerMove={(e) => handleDragMove(e.clientX)}
          onPointerUp={handleDragEnd}
          onPointerLeave={handleDragEnd}
          onPointerCancel={handleDragEnd}
        >
          {matches.slice(0, 3).map((match, index) => {
            const isTop = index === 0;
            const x = isTop ? dragOffset : 0;
            const scale = 1 - index * 0.05;
            const opacity = index < 2 ? 1 : 0.7;
            const zIndex = 10 - index;
            const rotate = isTop ? x / 20 : 0;
            return (
              <div
                key={match.id}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: `translateX(${x}px) scale(${scale}) rotate(${rotate}deg)`,
                  opacity,
                  zIndex,
                  pointerEvents: isTop ? 'auto' : 'none',
                }}
              >
                <div className="w-full">
                  <UserCard
                    match={match}
                    onSwipeLeft={handleSwipeLeft}
                    onSwipeRight={handleSwipeRight}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-[#94A3B8] mt-4">
          {matches.length} match{matches.length !== 1 ? 'es' : ''} left
        </p>
      </div>
    </div>
  );
}

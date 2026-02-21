/**
 * Match users: same timezone/availability preferred, skillsHave overlap optional.
 * Firestore: skillsHave is string; we normalize to array for comparison.
 */
function skillsHaveArray(user) {
  const raw = user.skillsHave;
  if (Array.isArray(raw)) return raw.map((s) => String(s).toLowerCase().trim());
  if (typeof raw === 'string')
    return raw.split(',').map((s) => s.trim()).filter(Boolean).map((s) => s.toLowerCase());
  return [];
}

export function findMatches(currentUser, allUsers) {
  return allUsers.filter((user) => {
    if (user.id === currentUser.id) return false;
    const mySkills = skillsHaveArray(currentUser);
    const theirSkills = skillsHaveArray(user);
    if (mySkills.length === 0 && theirSkills.length === 0) return true;
    if (mySkills.length === 0 || theirSkills.length === 0) return true;
    return theirSkills.some((s) => mySkills.includes(s));
  });
}

/**
 * Compatibility from Firestore fields: workStyle, sleep, timezone, availability, skillsHave (string).
 */
function skillsHaveArray(user) {
  const raw = user.skillsHave;
  if (Array.isArray(raw)) return raw.map((s) => String(s).toLowerCase().trim());
  if (typeof raw === 'string')
    return raw.split(',').map((s) => s.trim()).filter(Boolean).map((s) => s.toLowerCase());
  return [];
}

const WEIGHTS = {
  skillOverlap: 0.35,
  workStyleMatch: 0.25,
  sleepMatch: 0.2,
  timezoneMatch: 0.1,
  availabilityMatch: 0.1,
};

export function calculateCompatibility(userA, userB) {
  const warnings = [];
  const strengths = [];
  let score = 0;

  const haveA = skillsHaveArray(userA);
  const haveB = skillsHaveArray(userB);
  const overlap = haveA.filter((s) => haveB.includes(s));
  const skillScore =
    haveA.length && haveB.length
      ? (overlap.length / Math.max(haveA.length, haveB.length)) * 100
      : 50;
  score += skillScore * WEIGHTS.skillOverlap;
  if (overlap.length > 0) strengths.push(`Shared skills: ${overlap.join(', ')}`);
  else if (haveA.length && haveB.length) warnings.push('No shared skills');

  const workA = (userA.workStyle || '').trim().toLowerCase();
  const workB = (userB.workStyle || '').trim().toLowerCase();
  if (workA && workB) {
    if (workA === workB) {
      score += 100 * WEIGHTS.workStyleMatch;
      strengths.push('Same work style');
    } else {
      score += 30 * WEIGHTS.workStyleMatch;
      warnings.push('Different work styles');
    }
  } else score += 50 * WEIGHTS.workStyleMatch;

  const sleepA = (userA.sleep || '').trim().toLowerCase();
  const sleepB = (userB.sleep || '').trim().toLowerCase();
  if (sleepA && sleepB) {
    if (sleepA === sleepB) {
      score += 100 * WEIGHTS.sleepMatch;
      strengths.push('Same sleep preference');
    } else {
      score += 20 * WEIGHTS.sleepMatch;
      warnings.push('Different sleep schedules');
    }
  } else score += 50 * WEIGHTS.sleepMatch;

  const tzA = (userA.timezone || '').trim().toLowerCase();
  const tzB = (userB.timezone || '').trim().toLowerCase();
  if (tzA && tzB) {
    if (tzA === tzB) {
      score += 100 * WEIGHTS.timezoneMatch;
      strengths.push(`Same timezone: ${userB.timezone}`);
    } else score += 40 * WEIGHTS.timezoneMatch;
  } else score += 50 * WEIGHTS.timezoneMatch;

  const availA = (userA.availability || '').trim().toLowerCase();
  const availB = (userB.availability || '').trim().toLowerCase();
  if (availA && availB) {
    if (availA === availB) {
      score += 100 * WEIGHTS.availabilityMatch;
      strengths.push(`Same availability: ${userB.availability}`);
    } else score += 30 * WEIGHTS.availabilityMatch;
  } else score += 50 * WEIGHTS.availabilityMatch;

  return {
    score: Math.round(Math.min(100, score)),
    warnings,
    strengths,
  };
}

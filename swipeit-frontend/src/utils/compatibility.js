const WEIGHTS = {
  skillMatch: 0.5,
  availabilityMatch: 0.2,
  workStyleMatch: 0.2,
  timezoneMatch: 0.1
};

export function calculateCompatibility(userA, userB) {

  let score = 0;
  const warnings = [];

  const sharedSkills = userA.skillsWant?.filter(skill =>
    userB.skillsHave?.includes(skill)
  ) || [];

  const skillScore =
    userA.skillsWant?.length > 0
      ? (sharedSkills.length / userA.skillsWant.length) * 100
      : 0;

  score += skillScore * WEIGHTS.skillMatch;

  if (userA.workStyle === userB.workStyle) {
    score += 100 * WEIGHTS.workStyleMatch;
  } else {
    warnings.push("Different work styles");
  }

  return {
    score: Math.round(score),
    warnings
  };
}
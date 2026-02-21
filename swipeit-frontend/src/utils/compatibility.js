// Hackathon spec: Skill 40%, Role 20%, Work style 20%, Sleep 20%

const WEIGHTS = {
  skillComplementarity: 0.4,
  roleBalance: 0.2,
  workStyleMatch: 0.2,
  sleepMatch: 0.2,
};

const ROLES = ["Developer", "Designer", "Leader", "Researcher"];
const WORK_STYLES = ["Fast-paced", "Structured", "Chill"];
const SLEEP_OPTIONS = ["All-nighter", "Normal", "Early sleeper"];

export function calculateCompatibility(userA, userB) {
  const warnings = [];
  const strengths = [];
  let score = 0;

  // 1) Skill complementarity (40%): A wants X, B has X
  const sharedSkills =
    userA.skillsWant?.filter((skill) =>
      (userB.skillsHave || []).some(
        (s) => String(s).toLowerCase() === String(skill).toLowerCase()
      )
    ) || [];
  const skillScore =
    (userA.skillsWant?.length || 0) > 0
      ? (sharedSkills.length / userA.skillsWant.length) * 100
      : 50; // neutral if nothing to match
  score += skillScore * WEIGHTS.skillComplementarity;
  if (sharedSkills.length > 0)
    strengths.push(`Strong skill match: ${sharedSkills.join(", ")}`);
  else if ((userA.skillsWant?.length || 0) > 0)
    warnings.push("No complementary skills found");

  // 2) Role balance (20%): different roles = better
  const roleA = userA.role || "";
  const roleB = userB.role || "";
  const roleScore = roleA && roleB ? (roleA !== roleB ? 100 : 0) : 50;
  score += roleScore * WEIGHTS.roleBalance;
  if (roleA && roleB && roleA === roleB)
    warnings.push("Both prefer same role");
  else if (roleA && roleB)
    strengths.push("Good role balance");

  // 3) Work style match (20%)
  const wsA = userA.workStyle || "";
  const wsB = userB.workStyle || "";
  const workStyleScore = wsA && wsB ? (wsA === wsB ? 100 : 33) : 50;
  score += workStyleScore * WEIGHTS.workStyleMatch;
  if (wsA && wsB && wsA !== wsB) warnings.push("Different work styles");
  else if (wsA && wsB) strengths.push("Work style alignment");

  // 4) Sleep schedule match (20%)
  const sleepA = userA.sleepPreference || "";
  const sleepB = userB.sleepPreference || "";
  const sleepScore = sleepA && sleepB ? (sleepA === sleepB ? 100 : 25) : 50;
  score += sleepScore * WEIGHTS.sleepMatch;
  if (sleepA && sleepB && sleepA !== sleepB)
    warnings.push("Sleep schedule mismatch");
  else if (sleepA && sleepB) strengths.push("Sleep schedule match");

  const finalScore = Math.min(100, Math.round(score));

  return {
    score: finalScore,
    warnings,
    strengths,
  };
}

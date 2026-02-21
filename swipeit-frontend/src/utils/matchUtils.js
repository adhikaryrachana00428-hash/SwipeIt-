import { findMatches } from "./matching";
import { calculateCompatibility } from "./compatibility";

/**
 * Returns matched users with full compatibility for the current user.
 * Each item has: id, name, score, category, warnings, strengths, user (full doc for Result).
 */
export function runMatchingUtils(currentUser, allUsers) {
  const otherUsers = allUsers.filter((u) => u.id !== currentUser.id);
  const potentialMatches = findMatches(currentUser, otherUsers);

  const finalMatches = potentialMatches.map((user) => {
    const result = calculateCompatibility(currentUser, user);
    let category =
      result.score >= 80
        ? "Highly Compatible"
        : result.score >= 50
          ? "Moderate Match"
          : "Risky Match";

    return {
      id: user.id,
      name: user.name,
      score: result.score,
      category,
      warnings: result.warnings || [],
      strengths: result.strengths || [],
      user, // full user for Result page
    };
  });

  finalMatches.sort((a, b) => b.score - a.score);
  return finalMatches;
}

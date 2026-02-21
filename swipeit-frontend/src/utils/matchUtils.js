import { findMatches } from "./matching";
import { calculateCompatibility } from "./compatibility";

export function runMatchingUtils(currentUser, allUsers) {

  const otherUsers = allUsers.filter(
    user => user.id !== currentUser.id
  );

  const potentialMatches = findMatches(currentUser, otherUsers);

  let finalMatches = potentialMatches.map(user => {

    const result = calculateCompatibility(currentUser, user);

    let category = "";

    if (result.score >= 80)
      category = "Highly Compatible";
    else if (result.score >= 50)
      category = "Moderate Match";
    else
      category = "Risky Match";

    return {
      id: user.id,
      name: user.name,
      score: result.score,
      category
    };

  });

  finalMatches.sort((a, b) => b.score - a.score);

  return finalMatches;
}
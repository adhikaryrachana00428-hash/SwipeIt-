export function findMatches(currentUser, allUsers) {
  const want = currentUser.skillsWant || [];
  const have = currentUser.skillsHave || [];
  return allUsers.filter(user => {
    if (user.id === currentUser.id) return false;
    const otherHave = user.skillsHave || [];
    const otherWant = user.skillsWant || [];
    const hasSkillMatch = want.length > 0 && otherHave.some(skill =>
      want.some(w => String(w).toLowerCase().trim() === String(skill).toLowerCase().trim())
    );
    const hasReverseMatch = otherWant.length > 0 && have.some(skill =>
      otherWant.some(w => String(w).toLowerCase().trim() === String(skill).toLowerCase().trim())
    );
    if (want.length === 0 && otherWant.length === 0) return true;
    return hasSkillMatch || hasReverseMatch;
  });
}

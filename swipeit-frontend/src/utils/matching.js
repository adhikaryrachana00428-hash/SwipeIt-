export function findMatches(currentUser, allUsers) {
  return allUsers.filter(user =>
    user.skillsHave?.some(skill =>
      currentUser.skillsWant?.includes(skill)
    )
  );
}
const WEIGHTS = {
    mutualSkillMatch: 0.7,
    workStyleMatch: 0.3
};

export function calculateCompatibility(userA, userB) {

    // ✅ Safe array handling (prevents crash if bad Firestore data)
    const skillsHaveA = Array.isArray(userA.skillsHave) ? userA.skillsHave : [];
    const skillsWantA = Array.isArray(userA.skillsWant) ? userA.skillsWant : [];
    const skillsHaveB = Array.isArray(userB.skillsHave) ? userB.skillsHave : [];
    const skillsWantB = Array.isArray(userB.skillsWant) ? userB.skillsWant : [];

    let score = 0;
    const warnings = [];

    // 🔹 A satisfies B
    const aHelpsB = skillsWantB.filter(skill =>
        skillsHaveA.includes(skill)
    );

    const aHelpsBScore =
        skillsWantB.length > 0
            ? (aHelpsB.length / skillsWantB.length) * 100
            : 0;

    // 🔹 B satisfies A
    const bHelpsA = skillsWantA.filter(skill =>
        skillsHaveB.includes(skill)
    );

    const bHelpsAScore =
        skillsWantA.length > 0
            ? (bHelpsA.length / skillsWantA.length) * 100
            : 0;

    // 🔹 Mutual average
    const mutualSkillScore = (aHelpsBScore + bHelpsAScore) / 2;

    score += mutualSkillScore * WEIGHTS.mutualSkillMatch;

    if (mutualSkillScore < 40) {
        warnings.push("Weak mutual skill exchange");
    }

    // 🔹 Work Style Check
    if (userA.workStyle === userB.workStyle) {
        score += 100 * WEIGHTS.workStyleMatch;
    } else {
        warnings.push("Different work styles");
    }

    return {
        score: Math.round(score),
        warnings,
        details: {
            aHelpsB,
            bHelpsA,
            mutualSkillScore: Math.round(mutualSkillScore)
        }
    };
}

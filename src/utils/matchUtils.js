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
        let explanation = "";
        let riskLevel = "";

        if (result.warnings.length > 1) {
            riskLevel = "High Conflict Risk";
        } else if (result.warnings.length === 1) {
            riskLevel = "Moderate Risk";
        } else {
            riskLevel = "Low Risk";
        }

        if (result.score >= 80) {
            category = "Highly Compatible";
        } else if (result.score >= 50) {
            category = "Moderate Match";
        } else {
            category = "Risky Match";
        }

        if (result.warnings.length === 0) {
            explanation = "Strong complementary skills and aligned work preferences.";
        } else {
            explanation = `Some potential conflicts: ${result.warnings.join(", ")}`;
        }

        return {
            id: user.id,
            name: user.name,
            score: result.score,
            category,
            explanation,
            riskLevel,
            warnings: result.warnings
        };
    });

    if (finalMatches.length === 0) {
        return [{
            id: "none",
            name: "No Matches Found",
            score: 0,
            category: "No Compatible Users",
            explanation: "No users matched your required skill set.",
            riskLevel: "N/A",
            warnings: []
        }];
    }

    finalMatches.sort((a, b) => b.score - a.score);

    return finalMatches;
}

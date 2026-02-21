import { doc, setDoc, getDoc, getDocs, collection } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Save or update user profile in Firestore.
 * @param {string} userId - Firebase Auth UID
 * @param {Object} profileData - { name, skillsHave, skillsWant, role, workStyle, sleepPreference }
 */
export async function saveUserProfile(userId, profileData) {
  try {
    await setDoc(doc(db, "users", userId), profileData, { merge: true });
    return { success: true };
  } catch (error) {
    console.error("Error saving profile:", error);
    throw error;
  }
}

/**
 * Get a single user profile by ID.
 */
export async function getUserProfile(userId) {
  const snap = await getDoc(doc(db, "users", userId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/**
 * Get all user profiles (for matching). Excludes current user when used with filter.
 */
export async function getAllUsers() {
  const snapshot = await getDocs(collection(db, "users"));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

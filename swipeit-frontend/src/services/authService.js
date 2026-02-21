import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from './firebase';
import { saveUserProfile } from './userService';

export async function signup(email, password) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return userCredential;
}

export async function login(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential;
}

export async function getCurrentUser() {
  return Promise.resolve(auth.currentUser);
}

export async function signOut() {
  await firebaseSignOut(auth);
}

export async function createUser(profile) {
  const user = auth.currentUser;
  if (!user) throw new Error('No authenticated user');
  const uid = user.uid;
  await saveUserProfile(uid, profile);
  return { uid };
}
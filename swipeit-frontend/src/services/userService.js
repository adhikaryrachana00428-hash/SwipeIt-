// import { setDoc, doc, getDocs, collection } from 'firebase/firestore';
// import { db } from "./firebase";

// export async function saveUserProfile(userId, profileData) {
//   try {
//     await setDoc(doc(db, "users", userId), profileData);
//     console.log("Profile saved successfully");
//   } catch (error) {
//     console.error("Error saving profile:", error);
//   }
// }
// export async function getAllUsers() {
//   const usersCollectionRef = collection(db, 'users');
//   const querySnapshot = await getDocs(usersCollectionRef);
//   const users = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//   return users;
// }

// import { db } from "./firebase";
// import { collection, getDocs } from "firebase/firestore";

// export async function getAllUsers() {
//   const querySnapshot = await getDocs(collection(db, "users"));

//   const users = [];

//   querySnapshot.forEach((doc) => {
//     users.push({
//       id: doc.id,
//       ...doc.data()
//     });
//   });

//   return users;
// }

import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

export async function getAllUsers() {

  const snapshot = await getDocs(collection(db, "users"));

  const users = [];

  snapshot.forEach(doc => {
    users.push({
      id: doc.id,
      ...doc.data()
    });
  });

  return users;
}
import { useState } from "react";
import { signup, login } from "./services/authService";
import { saveUserProfile, getAllUsers } from "./services/userService";
import { runMatchingUtils } from "./utils/matchUtils";

function App() {

  const [matches, setMatches] = useState([]);

  const handleCreateTestUser = async () => {
    try {
      let userCredential;

      try {
        userCredential = await signup("testuser2@gmail.com", "123456");
        console.log("User created successfully");
      } catch (error) {
        if (error.code === "auth/email-already-in-use") {
          console.log("User already exists, logging in...");
          userCredential = await login("testuser2@gmail.com", "123456");
        } else {
          throw error;
        }
      }

      const user = userCredential.user;

      // Save profile
      await saveUserProfile(user.uid, {
        name: "Raaj",
        skillsHave: ["React", "Firebase"],
        skillsWant: ["UI Design"],
        role: "Developer",
        workStyle: "Fast-paced",
        sleep: "All-nighter"
      });

      console.log("User + profile saved successfully");

      // 🔥 FETCH ALL USERS
      const allUsers = await getAllUsers();
      console.log("ALL USERS:", allUsers);

      const currentUser = allUsers.find(u => u.id === user.uid);
      const otherUsers = allUsers.filter(u => u.id !== user.uid);
      console.log("OTHER USERS:", otherUsers);

      // 🔥 RUN MATCHING
      const results = runMatchingUtils(currentUser, otherUsers);
      console.log("MATCH RESULTS:", results);

      setMatches(results);

    } catch (error) {
      console.log("ERROR:", error.message);
    }
  };

  return (
    <div>
      <h1>SwipeIt Matching Test</h1>

      <button onClick={handleCreateTestUser}>
        Create / Login & Match
      </button>

      <hr />

      {matches.map(match => (
        <div key={match.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{match.name}</h3>
          <p>Score: {match.score}</p>
          <p>Category: {match.category}</p>
          <p>Risk: {match.riskLevel}</p>
          <p>Explanation: {match.explanation}</p>
        </div>
      ))}
    </div>
  );
}

export default App;

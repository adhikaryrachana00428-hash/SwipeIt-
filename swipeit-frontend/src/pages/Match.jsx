import { useEffect, useState } from "react";
import { getAllUsers } from "../services/userService";
import { runMatchingUtils } from "../utils/matchUtils";

function Match() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {

    async function loadMatches() {

      const users = await getAllUsers();

      if (users.length === 0) return;

      const currentUser = users[0];

      const results = runMatchingUtils(currentUser, users);

      setMatches(results);
    }

    loadMatches();

  }, []);

  return (
    <div>
      <h1>Match Results</h1>

      {matches.map(match => (
        <div key={match.id}>
          <h3>{match.name}</h3>
          <p>Score: {match.score}</p>
          <p>{match.category}</p>
        </div>
      ))}

    </div>
  );
}

export default Match;
// import { useEffect, useState } from "react";
// import { runMatchingUtils } from "../utils/matchUtils";
// import { getAllUsers } from "../services/userService";

// function Match() {

//   const [matches, setMatches] = useState([]);

//   useEffect(() => {
//     async function loadMatches() {
//       const allUsers = await getAllUsers();
//       const currentUser = allUsers[0];
//       const results = runMatchingUtils(currentUser, allUsers);
//       setMatches(results);
//     }

//     loadMatches();
//   }, []);

//   return (
//     <div>
//       <h1>Matches</h1>
//       {matches.map(match => (
//         <div key={match.id}>
//           <h3>{match.name}</h3>
//           <p>Score: {match.score}</p>
//           <p>{match.category}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Match;
import { useEffect, useState } from "react";
import { runMatchingUtils } from "../utils/matchUtils";
import { getAllUsers } from "../services/userService";

function Match() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {

    async function loadMatches() {

      const allUsers = await getAllUsers();

      const currentUser = allUsers[0]; // temporary (later use logged‑in user)

      const results = runMatchingUtils(currentUser, allUsers);

      setMatches(results);
    }

    loadMatches();

  }, []);

  return (
    <div>
      <h1>Matches</h1>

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
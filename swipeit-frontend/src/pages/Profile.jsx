import { useState } from "react";
import { saveUserProfile } from "../services/userService";

function Profile() {
  const [name, setName] = useState("");

  const handleSave = async () => {
    const userId = "testUser123"; // temporary test ID

    await saveUserProfile(userId, {
      name,
    });

    alert("Profile Saved!");
  };

  return (
    <div>
      <h1>Profile</h1>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSave}>
        Save Profile
      </button>
    </div>
  );
}

export default Profile;
// function Profile() {
//   return <h1>Profile Page</h1>;
// }

// export default Profile;
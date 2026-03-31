import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`https://api.github.com/users/${username}`);
      const data = await res.json();

      if (data.message === "Not Found") {
        setError("User not found");
        setUser(null);
      } else {
        setUser(data);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-5">
      <h1 className="text-3xl font-bold mb-5">GitHub Profile Finder</h1>

      <div className="flex gap-2">
        <input
          className="border p-2 rounded w-60"
          placeholder="Enter username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button
          onClick={fetchUser}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {loading && <p className="mt-4">Loading...</p>}
      {error && <p className="mt-4 text-red-500">{error}</p>}

      {user && (
        <div className="bg-white shadow-lg p-5 mt-5 rounded text-center w-80">
          <img
            src={user.avatar_url}
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto"
          />
          <h2 className="text-xl font-semibold mt-2">{user.name}</h2>
          <p>{user.bio}</p>
          <p className="mt-2">Followers: {user.followers}</p>
          <p>Repositories: {user.public_repos}</p>
        </div>
      )}
    </div>
  );
}

export default App;
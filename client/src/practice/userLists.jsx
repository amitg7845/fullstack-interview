import { useState, useEffect } from "react";
import axios from "axios";
// FETCHING API DATA USING AXIOS METHOD (Call REST API in React?)
export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
      setUsers(response.data);
      console.log("RESPON", response);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} {user.username}
        </li>
      ))}
    </ul>
  );
}

// Modern alternative: react‑query / SWR for caching, deduplication, loading/error states.

import { useState, useEffect } from "react";
import { getHello } from "./services/api";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getHello()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Full-stack React + Node</h1>
      <pre>{JSON.stringify(data?.message ?? "No message", null, 2)}</pre>
    </div>
  );
}

export default App;

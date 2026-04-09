import { useState, useEffect } from "react";
// A custom hook must use at least one React hook (like useState, useEffect) to qualify as a "custom hook"—otherwise, it's just a regular function.
export default function useCustom(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      //    .then((response) => setData(response))
      .then(setData)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading };
}

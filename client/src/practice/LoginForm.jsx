import { useState } from "react";
import axios from "axios"; // npm install axios

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Fake API (replace with real endpoint)
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        {
          email,
          password,
          rememberMe,
        },
      );

      console.log("✅ Login Success:", response.data);
      alert("Login successful! Check console.");

      // Real app: redirect or update auth state
      // navigate('/dashboard');
    } catch (err) {
      console.error("❌ Login failed:", err);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: "300px", padding: "20px", margin: "0 auto" }}
    >
      <h2>Login</h2>

      {error && (
        <div
          style={{
            color: "red",
            background: "#fee",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "15px",
          }}
        >
          {error}
        </div>
      )}

      <div style={{ marginBottom: "15px" }}>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
          disabled={loading}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "5px",
            borderRadius: "4px",
            border: "1px solid #ddd",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
          disabled={loading}
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "5px",
            borderRadius: "4px",
            border: "1px solid #ddd",
          }}
        />
      </div>

      <div
        style={{ marginBottom: "20px", display: "flex", alignItems: "center" }}
      >
        <input
          autoComplete="current-password"
          type="checkbox"
          id="remember"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={loading}
        />
        <label
          htmlFor="remember"
          style={{ marginLeft: "8px", cursor: "pointer" }}
        >
          Remember me
        </label>
      </div>

      <button
        type="submit"
        disabled={!email || !password || loading}
        style={{
          width: "100%",
          padding: "12px",
          background: loading ? "#ccc" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontSize: "16px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}

export default LoginForm;

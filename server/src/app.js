const express = require("express");
const cors = require("cors");
const app = express();

// ✅ enable CORS for your React dev server
app.use(
  cors({
    origin: "http://localhost:5173", // your Vite/React dev server
  }),
);

app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Node API" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

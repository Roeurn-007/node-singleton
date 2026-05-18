// without-singleton/server.js

import express from "express";
import Database from "./db.js";

const app = express();
app.use(express.json());
const PORT = 3001;

app.get("/api/users", async (req, res) => {
  try {
    const users = await Database.query("SELECT * FROM users");
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to fetch users" });
  }
});

app.post("/api/users", async (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Send { name } in the request body" });
  }

  try {
    const result = await Database.query("INSERT INTO users (name) VALUES (?)", [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to create user" });
  }
});

app.listen(PORT, () => {
  console.log(`No-singleton server running on http://localhost:${PORT}`);
});

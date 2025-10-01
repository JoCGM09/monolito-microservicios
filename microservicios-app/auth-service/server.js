import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";

const app = express();
app.use(express.json());

const db = new Low(new JSONFile("db.json"), { users: [] });
await db.read();

const SECRET = "supersecret";

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.data.users.push({ id: nanoid(), username, password: hashed });
  await db.write();
  res.json({ message: "Usuario registrado" });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = db.data.users.find((u) => u.username === username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }
  const token = jwt.sign({ id: user.id, username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/validate", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token requerido" });
  try {
    const decoded = jwt.verify(token, SECRET);
    res.json({ valid: true, user: decoded });
  } catch {
    res.status(401).json({ valid: false });
  }
});

app.listen(4001, () => console.log("Auth service en 4001"));

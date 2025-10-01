import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { nanoid } from "nanoid";
import db from "../utils/db.js";

export const register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }
  const exists = db.data.users.find((u) => u.username === username);
  if (exists) {
    return res.status(409).json({ error: "Usuario ya existe" });
  }
  const hashed = await bcrypt.hash(password, 10);
  db.data.users.push({ id: nanoid(), username, password: hashed });
  await db.write();
  res.json({ message: "Usuario registrado" });
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }
  const user = db.data.users.find((u) => u.username === username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.json({ token });
};

import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../db.js";
import dotenv from "dotenv";
import { validateEmail, validatePassword } from "../utils/validation.js";

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Pašto ir slaptažodžio reikia" });

  if (!validateEmail(email))
    return res.status(400).json({ error: "Neteisingai įvestas paštas" });

  if (!validatePassword(password))
    return res.status(400).json({
      error:
        "Slaptažodis turi būti sudarytas iš bent 8 simbolių ir apimti didžiąsias, mažąsias raides, skaičius ir specialiuosius simbolius.",
    });

  const existing = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (existing) return res.status(400).json({ error: "Paštas jau registruotas." });

  const hashed = await bcrypt.hash(password, 10);
  db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'user')")
    .run(email, hashed);

  const newUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.status(201).json({ message: "Prisijungtą sekmingai.", token });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user) return res.status(404).json({ error: "Tokio vartotojo nėra." });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(403).json({ error: "Neteisingas slaptažodis." });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "2h" }
  );
  res.json({ token });
});

router.post("/validate-email", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ valid: false, error: "Email required" });

  if (!validateEmail(email))
    return res.status(400).json({ valid: false, error: "Invalid email format" });

  res.json({ valid: true });
});

router.post("/validate-password", (req, res) => {
  const { password } = req.body;
  if (!password)
    return res.status(400).json({ valid: false, error: "Password required" });

  if (!validatePassword(password))
    return res.status(400).json({
      valid: false,
      error:
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
    });

  res.json({ valid: true });
});

export default router;

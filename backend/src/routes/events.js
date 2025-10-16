import express from "express";
import multer from "multer";
import sharp from "sharp";
import fs from "fs";
import db from "../db.js";
import { authRequired, adminOnly } from "../middleware/authMiddleware.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

const router = express.Router();
const upload = multer({ dest: "uploads/tmp/" });

router.use("/images", express.static("uploads"));

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Missing authorization header" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ error: "Malformed authorization header" });
  }

  const token = parts[1].trim();

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

router.get("/", (req, res) => {
  const now = new Date();
  const weekLater = new Date(now);
  weekLater.setDate(now.getDate() + 7);

  const events = db.prepare(`
    SELECT * FROM events
    WHERE date BETWEEN ? AND ?
    ORDER BY date ASC
  `).all(now.toISOString(), weekLater.toISOString());

  console.log(JSON.stringify(events));

  res.json(events);
});

router.get("/pending", authRequired, adminOnly, (req, res) => {
  console.log("Admin verified:", req.user);
  const pending = db.prepare("SELECT * FROM pending_events ORDER BY date ASC").all();
  res.json(pending);
});

router.post("/publish", authRequired, upload.single("image"), async (req, res) => {
  try {
    let { title, description, date, location, tag } = req.body;

    tag = Number(tag);
    
    if (!title || !description || !date || !location || isNaN(tag))
      return res.status(400).json({ error: "All fields are required" });

    let imagePath = null;
    if (req.file) {
      const webpPath = `uploads/${Date.now()}-${req.file.originalname}.webp`;
      await sharp(req.file.path)
        .toFormat("webp")
        .toFile(webpPath);

      fs.unlinkSync(req.file.path); 
      imagePath = webpPath;
    }

    db.prepare(
      `INSERT INTO pending_events (title, description, date, location, imageSrc, tag, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(title, description, date, location, imagePath, parseInt(tag), req.user.id);

    res.status(201).json({ message: "Event submitted for approval" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to publish event" });
  }
});

router.post("/approve/:id", authRequired, adminOnly, (req, res) => {
  const pending = db.prepare("SELECT * FROM pending_events WHERE id = ?").get(req.params.id);
  if (!pending) return res.status(404).json({ error: "Pending event not found" });

  db.prepare(`
    INSERT INTO events (title, date, location, description, imageSrc, tag, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(pending.title, pending.date, pending.location, pending.description, pending.imageSrc, pending.tag, pending.created_by);

  db.prepare("DELETE FROM pending_events WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

router.delete("/reject/:id", authRequired, adminOnly, (req, res) => {
  const eventId = req.params.id;

  const existing = db.prepare("SELECT * FROM pending_events WHERE id = ?").get(eventId);
  if (!existing) {
    return res.status(404).json({ error: "Pending event not found" });
  }

  if (existing.imageSrc && fs.existsSync(existing.imageSrc)) {
    fs.unlinkSync(existing.imageSrc);
  }

  db.prepare("DELETE FROM pending_events WHERE id = ?").run(eventId);
  res.json({ success: true, message: "Event rejected and removed" });
});

export default router;

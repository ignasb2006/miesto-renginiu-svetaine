import bcrypt from "bcrypt";
import db from "./db.js";
import dotenv from "dotenv";
dotenv.config();

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

function seedAdmin() {
  const existing = db.prepare("SELECT * FROM users WHERE role = 'admin'").get();
  if (existing) {
    console.log("Admin already exists:", existing.email);
    return;
  }

  const hashed = bcrypt.hashSync(ADMIN_PASSWORD, 10);
  db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'admin')")
    .run(ADMIN_EMAIL, hashed);

  console.log("Admin user created:", ADMIN_EMAIL);
}

export default seedAdmin;

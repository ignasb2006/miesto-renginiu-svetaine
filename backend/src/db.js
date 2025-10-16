import Database from "better-sqlite3";

const db = new Database("./db/database.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    liked_events TEXT DEFAULT '[]'
  )
`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT,
    description TEXT,
    imageSrc TEXT,
    created_by INTEGER,
    tag INTEGER,
    likes INTEGER DEFAULT 0 ,
    FOREIGN KEY (created_by) REFERENCES users(id)
  )
`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS pending_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT,
    description TEXT,
    imageSrc TEXT,
    tag INTEGER,
    created_by INTEGER,
    FOREIGN KEY (created_by) REFERENCES users(id)
  )
`).run();

export default db;

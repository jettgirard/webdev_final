
import db from "../lib/db";

db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    sport TEXT NOT NULL,
    skill_level TEXT NOT NULL,
    terrain TEXT NOT NULL,
    bio TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    creator_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    date TEXT NOT NULL,
    skill_level TEXT NOT NULL,
    description TEXT DEFAULT '',
    FOREIGN KEY (creator_id) REFERENCES profiles(id)
  );

  CREATE TABLE IF NOT EXISTS ride_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender_id INTEGER NOT NULL,
    receiver_id INTEGER NOT NULL,
    status TEXT DEFAULT 'pending',
    FOREIGN KEY (sender_id) REFERENCES profiles(id),
    FOREIGN KEY (receiver_id) REFERENCES profiles(id)
  );
`);

console.log("SlopeMates database initialized!");

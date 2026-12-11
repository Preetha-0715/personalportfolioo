import Database from 'better-sqlite3';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolioData } from '../frontend/src/data/portfolio.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.sqlite');

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    category TEXT DEFAULT 'Project',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS portfolio_data (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Remove old dummy seed rows if present
db.prepare(
  "DELETE FROM items WHERE title IN ('MCA Portfolio Website', 'REST API with SQLite')"
).run();

// Seed actual portfolio_data if empty
const hasPortfolio = db
  .prepare('SELECT COUNT(*) AS count FROM portfolio_data')
  .get().count;
if (hasPortfolio === 0) {
  db.prepare(
    'INSERT INTO portfolio_data (id, data, updated_at) VALUES (1, ?, CURRENT_TIMESTAMP)'
  ).run(JSON.stringify(portfolioData));
}

// Seed items with actual projects from portfolioData if empty
const hasItems = db.prepare('SELECT COUNT(*) AS count FROM items').get().count;
if (hasItems === 0 && Array.isArray(portfolioData.projects)) {
  const insert = db.prepare(
    'INSERT INTO items (title, description, category) VALUES (?, ?, ?)'
  );
  for (const project of portfolioData.projects) {
    insert.run(
      project.title,
      project.description || project.tagline || '',
      project.tag || 'Project'
    );
  }
}

export default db;

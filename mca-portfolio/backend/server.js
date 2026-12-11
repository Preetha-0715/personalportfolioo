import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'portfolio.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS portfolio (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mca-portfolio-backend', database: 'sqlite' });
});

app.get('/api/portfolio', (_req, res) => {
  const row = db.prepare('SELECT data, updated_at FROM portfolio WHERE id = 1').get();
  if (!row) {
    return res.status(404).json({ error: 'No saved portfolio data yet.' });
  }
  res.json(JSON.parse(row.data));
});

app.put('/api/portfolio', (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ error: 'Invalid portfolio payload.' });
  }
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO portfolio (id, data, updated_at)
    VALUES (1, ?, ?)
    ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at
  `).run(JSON.stringify(req.body), now);

  res.json({ ok: true, message: 'Portfolio saved to SQLite.', updatedAt: now });
});

app.get('/api/contact', (_req, res) => {
  const rows = db.prepare('SELECT id, name, email, message, created_at AS createdAt FROM messages ORDER BY id DESC').all();
  res.json(rows);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const createdAt = new Date().toISOString();
  const result = db
    .prepare('INSERT INTO messages (name, email, message, created_at) VALUES (?, ?, ?, ?)')
    .run(name.trim(), email.trim(), message.trim(), createdAt);

  res.status(201).json({
    ok: true,
    entry: {
      id: result.lastInsertRowid,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio backend running at http://localhost:${PORT} (SQLite: ${DB_PATH})`);
});

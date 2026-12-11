import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// --- Database Viewer API & HTML ---
app.get('/api/db', (_req, res) => {
  const portfolioRow = db
    .prepare('SELECT id, data, updated_at FROM portfolio_data WHERE id = 1')
    .get();
  const items = db.prepare('SELECT * FROM items ORDER BY id DESC').all();
  const contactMessages = db
    .prepare('SELECT * FROM contact_messages ORDER BY id DESC')
    .all();

  res.json({
    database: 'backend/database.sqlite',
    tables: {
      portfolio_data: portfolioRow
        ? [{ id: portfolioRow.id, updated_at: portfolioRow.updated_at, data: JSON.parse(portfolioRow.data) }]
        : [],
      items,
      contact_messages: contactMessages,
    },
  });
});

app.get('/db', (_req, res) => {
  const portfolioRow = db
    .prepare('SELECT id, data, updated_at FROM portfolio_data WHERE id = 1')
    .get();
  const items = db.prepare('SELECT * FROM items ORDER BY id DESC').all();
  const contactMessages = db
    .prepare('SELECT * FROM contact_messages ORDER BY id DESC')
    .all();

  const escapeHtml = (str) =>
    String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');

  const itemsRows = items
    .map(
      (r) =>
        `<tr><td>${r.id}</td><td>${escapeHtml(r.title)}</td><td>${escapeHtml(r.description)}</td><td>${escapeHtml(r.category)}</td><td>${escapeHtml(r.created_at)}</td></tr>`
    )
    .join('');

  const msgRows = contactMessages
    .map(
      (r) =>
        `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.email)}</td><td>${escapeHtml(r.message)}</td><td>${escapeHtml(r.created_at)}</td></tr>`
    )
    .join('');

  res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>SQLite Database Viewer — MCA Portfolio</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 1000px; margin: 2rem auto; padding: 0 1rem; color: #1e293b; background: #f8fafc; }
    h1 { margin-bottom: 0.25rem; }
    .sub { color: #64748b; margin-bottom: 2rem; font-size: 0.9rem; }
    h2 { margin-top: 2rem; font-size: 1.15rem; }
    table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
    th, td { text-align: left; padding: 0.65rem 0.85rem; border-bottom: 1px solid #e2e8f0; font-size: 0.88rem; vertical-align: top; }
    th { background: #f1f5f9; font-weight: 600; }
    pre { background: #0f172a; color: #e2e8f0; padding: 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.8rem; max-height: 360px; }
  </style>
</head>
<body>
  <h1>SQLite Database Viewer</h1>
  <p class="sub">File: <code>backend/database.sqlite</code> &middot; JSON API: <a href="/api/db">/api/db</a></p>

  <h2>1. items (${items.length} rows)</h2>
  <table>
    <thead><tr><th>id</th><th>title</th><th>description</th><th>category</th><th>created_at</th></tr></thead>
    <tbody>${itemsRows || '<tr><td colspan="5">No rows</td></tr>'}</tbody>
  </table>

  <h2>2. contact_messages (${contactMessages.length} rows)</h2>
  <table>
    <thead><tr><th>id</th><th>name</th><th>email</th><th>message</th><th>created_at</th></tr></thead>
    <tbody>${msgRows || '<tr><td colspan="5">No messages yet</td></tr>'}</tbody>
  </table>

  <h2>3. portfolio_data (${portfolioRow ? '1 row' : '0 rows'})</h2>
  <pre>${escapeHtml(portfolioRow ? JSON.stringify(JSON.parse(portfolioRow.data), null, 2) : 'No data')}</pre>
</body>
</html>`);
});

// --- Portfolio Data API ---
app.get('/api/portfolio', (_req, res) => {
  const row = db
    .prepare('SELECT data, updated_at FROM portfolio_data WHERE id = 1')
    .get();
  if (!row) {
    return res.status(404).json({ error: 'No saved portfolio yet.' });
  }
  res.json(JSON.parse(row.data));
});

app.put('/api/portfolio', (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ error: 'Invalid portfolio payload.' });
  }

  db.prepare(`
    INSERT INTO portfolio_data (id, data, updated_at)
    VALUES (1, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET
      data = excluded.data,
      updated_at = CURRENT_TIMESTAMP
  `).run(JSON.stringify(req.body));

  res.json({ ok: true, message: 'Portfolio saved to SQLite.' });
});

// --- Contact Messages API ---
app.get('/api/contact', (_req, res) => {
  const messages = db
    .prepare('SELECT id, name, email, message, created_at FROM contact_messages ORDER BY id DESC')
    .all();
  res.json(messages);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const result = db
    .prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)')
    .run(name.trim(), email.trim(), message.trim());

  const created = db
    .prepare('SELECT id, name, email, message, created_at FROM contact_messages WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

// --- Portfolio Items API ---
app.get('/api/items', (_req, res) => {
  const items = db
    .prepare('SELECT id, title, description, category, created_at FROM items ORDER BY id DESC')
    .all();
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { title, description = '', category = 'Project' } = req.body || {};
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required.' });
  }

  const result = db
    .prepare('INSERT INTO items (title, description, category) VALUES (?, ?, ?)')
    .run(title.trim(), String(description).trim(), String(category).trim() || 'Project');

  const created = db
    .prepare('SELECT id, title, description, category, created_at FROM items WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(created);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id.' });
  }

  const result = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Item not found.' });
  }

  res.json({ ok: true, deletedId: id });
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});

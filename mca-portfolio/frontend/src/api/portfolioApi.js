const API_BASE = '/api';

export async function fetchPortfolio() {
  const res = await fetch(`${API_BASE}/portfolio`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to load portfolio');
  return res.json();
}

export async function savePortfolio(data) {
  const res = await fetch(`${API_BASE}/portfolio`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to save portfolio');
  return res.json();
}

export async function submitContact({ name, email, message }) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to send message');
  }
  return res.json();
}

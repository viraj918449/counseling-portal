const API_BASE = 'http://localhost:5000/api';

export async function getNews() {
  const res = await fetch(`${API_BASE}/news`);
  if (!res.ok) throw new Error('Failed to load news');
  return res.json();
}

export async function getFaqs() {
  const res = await fetch(`${API_BASE}/faqs`);
  if (!res.ok) throw new Error('Failed to load FAQs');
  return res.json();
}

export async function getPrograms() {
  const res = await fetch(`${API_BASE}/programs`);
  if (!res.ok) throw new Error('Failed to load programs');
  return res.json();
}

export async function getLeaders() {
  const res = await fetch(`${API_BASE}/leaders`);
  if (!res.ok) throw new Error('Failed to load leaders');
  return res.json();
}

export async function getDocuments() {
  const res = await fetch(`${API_BASE}/documents`);
  if (!res.ok) throw new Error('Failed to load documents');
  return res.json();
}
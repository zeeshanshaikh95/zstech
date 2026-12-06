// Public website content published from the ZS Tech admin panel.
// The anon/publishable key is safe in the browser: site_content is public-read.

const SUPABASE_URL = 'https://thovgqchnwutunufmeml.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_OJisIF9vTJIow4vZfqTqhg_IbcjuN3H';

let cache = null;

export function loadSiteContent() {
  if (cache) return cache;
  cache = fetch(
    `${SUPABASE_URL}/rest/v1/site_content?select=kind,title,subtitle,body,sort_order,visible&order=sort_order.asc`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } }
  )
    .then((response) => (response.ok ? response.json() : []))
    .catch(() => []);
  return cache;
}

const norm = (value) => String(value || '').trim().toLowerCase();

const initials = (value) =>
  String(value || '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const slugify = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function mergeSiteData(base, rows) {
  const list = Array.isArray(rows) ? rows : [];
  const byKind = (kind) => list.filter((row) => row.kind === kind);

  const services = [...(base.services || [])];
  byKind('services').forEach((row) => {
    const slug = slugify(row.title);
    const index = services.findIndex(
      (item) => norm(item.title) === norm(row.title) || item.id === slug
    );
    if (!row.visible) {
      if (index >= 0) services.splice(index, 1);
      return;
    }
    const existing = index >= 0 ? services[index] : null;
    const next = {
      id: existing?.id || slugify(row.title),
      num: existing?.num || String(services.length + 1).padStart(2, '0'),
      title: row.title,
      description: row.body || row.subtitle || existing?.description || '',
      tags: existing?.tags || [],
      icon: existing?.icon || 'code',
    };
    if (index >= 0) services[index] = next;
    else services.push(next);
  });

  const testimonials = [...(base.testimonials || [])];
  byKind('testimonials').forEach((row) => {
    const index = testimonials.findIndex((item) => norm(item.name) === norm(row.title));
    if (!row.visible) {
      if (index >= 0) testimonials.splice(index, 1);
      return;
    }
    const existing = index >= 0 ? testimonials[index] : null;
    const next = {
      initials: existing?.initials || initials(row.title),
      gradient: existing?.gradient || 'linear-gradient(135deg,#0b7ce6,#38d8f0)',
      name: row.title,
      role: row.subtitle || existing?.role || '',
      text: row.body || existing?.text || '',
    };
    if (index >= 0) testimonials[index] = next;
    else testimonials.push(next);
  });

  const faq = [...(base.faq || [])];
  byKind('faqs').forEach((row) => {
    const index = faq.findIndex((item) => norm(item.q) === norm(row.title));
    if (!row.visible) {
      if (index >= 0) faq.splice(index, 1);
      return;
    }
    const next = { q: row.title, a: row.body || row.subtitle || '' };
    if (index >= 0) faq[index] = next;
    else faq.push(next);
  });

  return { ...base, services, testimonials, faq };
}

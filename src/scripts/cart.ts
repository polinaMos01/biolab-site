// Front-end only cart, persisted in localStorage.
const KEY = 'biolab-cart-v1';
export type Cart = Record<string, number>;

function safeRead(): Cart {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : {};
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}
function safeWrite(cart: Cart) {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('cart:change', { detail: cart }));
}

export const cart = {
  get: safeRead,
  count(): number {
    return Object.values(safeRead()).reduce((a, b) => a + b, 0);
  },
  add(slug: string, qty = 1) {
    const c = safeRead();
    c[slug] = Math.min(99, (c[slug] ?? 0) + qty);
    safeWrite(c);
  },
  set(slug: string, qty: number) {
    const c = safeRead();
    if (qty <= 0) delete c[slug];
    else c[slug] = Math.min(99, qty);
    safeWrite(c);
  },
  remove(slug: string) {
    const c = safeRead();
    delete c[slug];
    safeWrite(c);
  },
  clear() { safeWrite({}); },
};

// Sync between tabs
window.addEventListener('storage', (e) => {
  if (e.key === KEY) window.dispatchEvent(new CustomEvent('cart:change', { detail: safeRead() }));
});

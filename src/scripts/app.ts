import { cart } from './cart';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T & Element>(sel) as T | null;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll(sel)) as T[];

/* ---------------- Toast ---------------- */
let toastTimer: number | undefined;
export function toast(msg: string) {
  const el = $('[data-toast]');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.add('hidden'), 2600);
}

/* ---------------- Cart badge ---------------- */
function renderBadge() {
  const n = cart.count();
  $$('[data-cart-count]').forEach((b) => {
    b.textContent = String(n);
    b.classList.toggle('hidden', n === 0);
  });
  $$<HTMLAnchorElement>('[data-cart-link]').forEach((a) => {
    const tpl = a.dataset.labelTemplate;
    if (tpl) a.setAttribute('aria-label', tpl.replace('{count}', String(n)));
  });
}
window.addEventListener('cart:change', renderBadge);
renderBadge();

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  // Add to cart
  const add = target.closest<HTMLElement>('[data-add-to-cart]');
  if (add) {
    const qtyInput = add.dataset.qtyFrom ? $<HTMLInputElement>(add.dataset.qtyFrom) : null;
    const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
    cart.add(add.dataset.addToCart!, qty);
    toast(document.body.dataset.msgAdded ?? 'Added to cart');
    const label = add.querySelector('[data-label]');
    if (label && add.dataset.addedLabel) {
      const prev = label.textContent;
      label.textContent = add.dataset.addedLabel + ' ✓';
      window.setTimeout(() => (label.textContent = prev), 1400);
    }
    return;
  }

  // Buy in one click
  const one = target.closest<HTMLElement>('[data-buy-one-click]');
  if (one) {
    const dlg = $<HTMLDialogElement>('#oneclick-modal');
    const name = $('[data-oneclick-name]', dlg!);
    if (name) name.textContent = one.dataset.name ?? '';
    openDialog(dlg, one);
    return;
  }

  // Open modal
  const opener = target.closest<HTMLElement>('[data-open]');
  if (opener) {
    e.preventDefault();
    closeMenu();
    openDialog($<HTMLDialogElement>(`#${opener.dataset.open}`), opener);
    return;
  }

  // Close modal
  const closer = target.closest<HTMLElement>('[data-close]');
  if (closer) {
    closer.closest('dialog')?.close();
    return;
  }

  // Click on backdrop closes dialog
  if (target instanceof HTMLDialogElement) target.close();
});

/* ---------------- Dialogs ---------------- */
let lastOpener: HTMLElement | null = null;
function openDialog(dlg: HTMLDialogElement | null, opener?: HTMLElement) {
  if (!dlg) return;
  lastOpener = opener ?? null;
  resetForms(dlg);
  if (dlg.id === 'quiz-modal') quiz.start();
  dlg.showModal();
  document.documentElement.style.overflow = 'hidden';
}
$$<HTMLDialogElement>('dialog').forEach((d) =>
  d.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    lastOpener?.focus();
  }),
);

/* ---------------- Demo forms ---------------- */
function resetForms(root: ParentNode) {
  $$<HTMLFormElement>('form[data-demo-form]', root).forEach((f) => {
    f.reset();
    $$('[data-success]', f).forEach((s) => s.classList.add('hidden'));
    $$('[aria-invalid]', f).forEach((i) => i.removeAttribute('aria-invalid'));
  });
}
document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (!form.matches('[data-demo-form]')) return;
  e.preventDefault();
  const invalid = $$<HTMLInputElement>('input, textarea', form).filter((i) => !i.checkValidity());
  $$('[aria-invalid]', form).forEach((i) => i.removeAttribute('aria-invalid'));
  if (invalid.length) {
    invalid.forEach((i) => i.setAttribute('aria-invalid', 'true'));
    invalid[0].focus();
    invalid[0].reportValidity();
    return;
  }
  const ok = $('[data-success]', form);
  ok?.classList.remove('hidden');
  $$<HTMLInputElement>('input:not([type=checkbox]), textarea', form).forEach((i) => (i.value = ''));
  form.dispatchEvent(new CustomEvent('demo:success', { bubbles: true }));
});

/* ---------------- Mobile menu ---------------- */
const menu = $('[data-mobile-menu]');
const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
function closeMenu() {
  if (!menu || menu.classList.contains('hidden')) return;
  menu.classList.add('hidden');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', toggle.dataset.openLabel ?? toggle.getAttribute('aria-label') ?? '');
  document.documentElement.style.overflow = '';
}
toggle?.addEventListener('click', () => {
  if (!menu) return;
  const open = menu.classList.contains('hidden');
  if (!toggle.dataset.openLabel) toggle.dataset.openLabel = toggle.getAttribute('aria-label') ?? '';
  if (open) {
    menu.classList.remove('hidden');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', document.body.dataset.msgClose ?? 'Close menu');
    document.documentElement.style.overflow = 'hidden';
    $<HTMLInputElement>('input', menu)?.focus();
  } else closeMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu && !menu.classList.contains('hidden')) {
    closeMenu();
    toggle?.focus();
  }
});
window.matchMedia('(min-width: 64rem)').addEventListener('change', (m) => m.matches && closeMenu());

/* ---------------- Search ---------------- */
type SearchItem = { slug: string; name: string; short: string; category: string; price: number };
const searchData = (() => {
  try { return JSON.parse($('#search-data')?.textContent ?? '{}'); } catch { return {}; }
})() as { items?: SearchItem[]; base?: string; catalog?: string; noResults?: string; seeAll?: string };

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function searchProducts(q: string): SearchItem[] {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return (searchData.items ?? []).filter((it) => {
    const hay = norm(`${it.name} ${it.short} ${it.category}`);
    return terms.every((t) => hay.includes(t));
  });
}

$$('[data-search]').forEach((box) => {
  const input = $<HTMLInputElement>('[data-search-input]', box)!;
  const results = $('[data-search-results]', box)!;
  let active = -1;
  const render = () => {
    const q = input.value.trim();
    if (!q) {
      results.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
      return;
    }
    const found = searchProducts(q).slice(0, 6);
    active = -1;
    results.innerHTML = '';
    if (!found.length) {
      const p = document.createElement('p');
      p.className = 'px-3 py-2 text-sm text-ink-muted';
      p.textContent = searchData.noResults ?? '';
      results.append(p);
    }
    found.forEach((it, i) => {
      const a = document.createElement('a');
      a.href = `${searchData.base}/${it.slug}`;
      a.id = `${results.id}-opt-${i}`;
      a.setAttribute('role', 'option');
      a.className = 'flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-surface aria-selected:bg-surface';
      const left = document.createElement('span');
      left.className = 'flex flex-col';
      const n = document.createElement('span');
      n.className = 'font-display font-bold text-sm';
      n.textContent = it.name;
      const s = document.createElement('span');
      s.className = 'text-xs text-ink-muted';
      s.textContent = it.short;
      left.append(n, s);
      const pr = document.createElement('span');
      pr.className = 'font-display font-bold text-brand-blue text-sm whitespace-nowrap';
      pr.textContent = `€${it.price.toLocaleString(document.documentElement.lang)}`;
      a.append(left, pr);
      results.append(a);
    });
    const all = document.createElement('a');
    all.href = `${searchData.catalog}?q=${encodeURIComponent(q)}`;
    all.className = 'mt-1 block rounded-lg px-3 py-2 text-sm text-brand-blue underline';
    all.textContent = searchData.seeAll ?? '';
    results.append(all);
    results.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');
  };
  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', (e) => {
    const opts = $$<HTMLAnchorElement>('[role=option]', results);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!opts.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
      input.setAttribute('aria-activedescendant', opts[active].id);
    } else if (e.key === 'Enter' && active >= 0 && opts[active]) {
      e.preventDefault();
      window.location.href = opts[active].href;
    } else if (e.key === 'Escape') {
      results.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('click', (e) => {
    if (!box.contains(e.target as Node)) {
      results.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
    }
  });
});

/* ---------------- Carousels ---------------- */
$$('[data-carousel]').forEach((c) => {
  const track = $('[data-track]', c)!;
  const prev = $<HTMLButtonElement>('[data-prev]', c)!;
  const next = $<HTMLButtonElement>('[data-next]', c)!;
  const step = () => {
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const w = first ? first.getBoundingClientRect().width + gap : track.clientWidth;
    return Math.max(w, Math.floor(track.clientWidth / w) * w);
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    const hideArrows = track.scrollWidth <= track.clientWidth + 2;
    prev.hidden = next.hidden = hideArrows;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step() }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step() }); }
  });
  new ResizeObserver(update).observe(track);
  update();
});

/* ---------------- Quiz ---------------- */
type QuizData = { questions: { q: string; a: { label: string; score: string }[] }[]; step: string; categories: Record<string, { name: string; text: string; href: string }> };
const quiz = (() => {
  const root = $('[data-quiz]');
  let data: QuizData | null = null;
  try { data = JSON.parse($('#quiz-data')?.textContent ?? 'null'); } catch { data = null; }
  let idx = 0;
  let answers: string[] = [];
  const render = () => {
    if (!root || !data) return;
    const total = data.questions.length;
    const done = idx >= total;
    $('[data-quiz-step]', root)!.textContent = done ? '' : data.step.replace('{n}', String(idx + 1)).replace('{total}', String(total));
    $('[data-quiz-question]', root)!.textContent = done ? '' : data.questions[idx].q;
    const box = $('[data-quiz-answers]', root)!;
    box.innerHTML = '';
    $('[data-quiz-result]', root)!.classList.toggle('hidden', !done);
    $('[data-quiz-back]', root)!.classList.toggle('hidden', idx === 0 || done);
    if (done) {
      const score: Record<string, number> = {};
      answers.forEach((a, i) => (score[a] = (score[a] ?? 0) + (i === 1 ? 2 : 1)));
      const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'biological';
      const cat = data.categories[best];
      $('[data-quiz-result-name]', root)!.textContent = cat.name;
      $('[data-quiz-result-text]', root)!.textContent = cat.text;
      $<HTMLAnchorElement>('[data-quiz-result-link]', root)!.href = cat.href;
      $<HTMLAnchorElement>('[data-quiz-result-link]', root)!.focus();
      return;
    }
    data.questions[idx].a.forEach((ans) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'w-full rounded-2xl border border-brand-blue/50 px-5 py-3 text-left text-base transition hover:border-brand-blue hover:bg-brand-blue/5';
      b.textContent = ans.label;
      b.addEventListener('click', () => {
        answers[idx] = ans.score;
        idx++;
        render();
      });
      box.append(b);
    });
    (box.firstElementChild as HTMLElement | null)?.focus();
  };
  root?.querySelector('[data-quiz-back]')?.addEventListener('click', () => { idx = Math.max(0, idx - 1); render(); });
  root?.querySelector('[data-quiz-restart]')?.addEventListener('click', () => start());
  function start() { idx = 0; answers = []; render(); }
  return { start };
})();

/**
 * Tiny dependency-free PDF writer for build-time sample documents.
 * Supports a title, headings and wrapped body text in Helvetica (WinAnsi encoding).
 */
type Block = { text: string; size?: number; bold?: boolean; gap?: number; color?: [number, number, number] };

const PAGE_W = 595.28; // A4
const PAGE_H = 841.89;
const MARGIN = 56;

// Map a JS string to WinAnsi (cp1252) bytes; unsupported characters become '?'.
const cp1252Extra: Record<string, number> = {
  '€': 0x80, '‚': 0x82, 'ƒ': 0x83, '„': 0x84, '…': 0x85, '†': 0x86, '‡': 0x87, 'ˆ': 0x88, '‰': 0x89, 'Š': 0x8a, '‹': 0x8b, 'Œ': 0x8c,
  'Ž': 0x8e, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, '˜': 0x98, '™': 0x99, 'š': 0x9a, '›': 0x9b,
  'œ': 0x9c, 'ž': 0x9e, 'Ÿ': 0x9f,
};
function encode(s: string): number[] {
  const out: number[] = [];
  for (const ch of s.replace(/ | /g, ' ')) {
    const c = ch.codePointAt(0)!;
    if (cp1252Extra[ch] !== undefined) out.push(cp1252Extra[ch]);
    else if (c < 256) out.push(c);
    else if (ch === '·') out.push(0xb7);
    else out.push(0x3f);
  }
  return out;
}
function pdfString(s: string) {
  return '(' + encode(s).map((b) => (b === 0x28 || b === 0x29 || b === 0x5c ? '\\' + String.fromCharCode(b) : b < 32 || b > 126 ? '\\' + b.toString(8).padStart(3, '0') : String.fromCharCode(b))).join('') + ')';
}

// Approximate Helvetica widths (per 1000 em) – good enough for wrapping.
function width(text: string, size: number, bold: boolean) {
  let w = 0;
  for (const ch of text) w += /[il.,:;'|!]/.test(ch) ? 278 : /[mwMW]/.test(ch) ? 833 : /[A-Z]/.test(ch) ? 667 : ch === ' ' ? 278 : 556;
  return (w * size * (bold ? 1.05 : 1)) / 1000;
}
function wrap(text: string, size: number, bold: boolean, max: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (width(next, size, bold) > max && line) { lines.push(line); line = w; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export function makePdf(title: string, blocks: Block[]): Uint8Array {
  const pages: string[] = [];
  let ops = '';
  let y = PAGE_H - MARGIN;
  const flush = () => { pages.push(ops); ops = ''; y = PAGE_H - MARGIN; };
  for (const b of blocks) {
    const size = b.size ?? 11;
    const lead = size * 1.35;
    y -= b.gap ?? 0;
    const [r, g, bl] = b.color ?? [0.13, 0.13, 0.13];
    for (const l of wrap(b.text, size, !!b.bold, PAGE_W - MARGIN * 2)) {
      if (y - lead < MARGIN) flush();
      y -= lead;
      ops += `BT /${b.bold ? 'F2' : 'F1'} ${size} Tf ${r} ${g} ${bl} rg ${MARGIN} ${y.toFixed(2)} Td ${pdfString(l)} Tj ET\n`;
    }
  }
  flush();

  const objs: string[] = [];
  const add = (s: string) => { objs.push(s); return objs.length; };
  const catalog = add(''); // placeholder 1
  const pagesId = add(''); // placeholder 2
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const info = add(`<< /Title ${pdfString(title)} /Producer (Biolab demo) >>`);
  const kids: number[] = [];
  for (const content of pages) {
    const stream = add(`<< /Length ${encode(content).length} >>\nstream\n${content}endstream`);
    kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${stream} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;

  const bytes: number[] = [];
  const push = (s: string) => { for (const b of encode(s)) bytes.push(b); };
  push('%PDF-1.4\n');
  bytes.push(0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a);
  const offsets: number[] = [];
  objs.forEach((o, i) => { offsets.push(bytes.length); push(`${i + 1} 0 obj\n${o}\nendobj\n`); });
  const xref = bytes.length;
  push(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`);
  push(`trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Uint8Array(bytes);
}

import { PDFDocument, PDFString, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { FONT_B64 } from './pdf-fonts';
import { continueNumbering, extractQuestions, findQuestion, plainText } from './tree';

// Turns one topic (a document of questions and answers) into a PDF. Used by the Pro-only download
// (/api/topics/[slug]/pdf). Pure JavaScript, no browser and no font files on disk, so it runs on any serverless host.

const PAGE = { w: 595.28, h: 841.89, left: 52, right: 52, top: 58, bottom: 64 };
const CONTENT_W = PAGE.w - PAGE.left - PAGE.right;
const BODY = 10.5;
const LH = 1.45; // line height as a multiple of the font size
const ASC = 1.07; // distance from the top of a line box to its baseline, in font sizes

const C = {
  ink: rgb(0.11, 0.12, 0.14),
  muted: rgb(0.4, 0.43, 0.48),
  line: rgb(0.87, 0.88, 0.91),
  accent: rgb(0.06, 0.5, 0.42),
  codeBg: rgb(0.955, 0.962, 0.972),
  link: rgb(0.1, 0.36, 0.8),
  mark: rgb(1, 0.95, 0.6),
  head: rgb(0.965, 0.97, 0.978),
};

const LEVEL_LABEL = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };

const b64 = (s) => Uint8Array.from(Buffer.from(s, 'base64'));

function parseColor(value) {
  const m = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(String(value ?? '').trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

class Writer {
  constructor(doc, fonts, chars) {
    this.doc = doc;
    this.fonts = fonts;
    this.chars = chars; // code points the fonts can draw
    this.dry = false; // measuring only: nothing is drawn and no page is added
    this.page = null;
    this.y = 0;
    this.newPage();
  }

  newPage() {
    if (this.dry) return;
    this.page = this.doc.addPage([PAGE.w, PAGE.h]);
    this.y = PAGE.h - PAGE.top;
  }

  /** Makes sure `h` points fit on this page, otherwise starts a new one. */
  ensure(h) {
    if (this.dry) return;
    if (this.y - h < PAGE.bottom) this.newPage();
  }

  /** Text the fonts can draw: control characters removed, emoji and unknown symbols turned into "?". */
  clean(text) {
    let out = '';
    for (const ch of String(text ?? '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ')) {
      const cp = ch.codePointAt(0);
      if (ch === '\n') out += ch;
      else if (cp < 32 || cp === 0x7f || (cp >= 0x200b && cp <= 0x200f) || cp === 0xfe0f || cp === 0xfeff) continue;
      else if (cp === 0xa0) out += ' ';
      else out += this.chars.has(cp) ? ch : '?';
    }
    return out;
  }

  width(text, face, size) {
    return this.fonts[face].widthOfTextAtSize(text, size);
  }

  rect(x, yTop, w, h, color) {
    if (this.dry) return;
    this.page.drawRectangle({ x, y: yTop - h, width: w, height: h, color });
  }

  box(x, yTop, bw, bh) {
    if (this.dry) return;
    this.page.drawRectangle({ x, y: yTop - bh, width: bw, height: bh, borderColor: C.line, borderWidth: 0.6 });
  }

  hline(x1, x2, y, color = C.line, thickness = 0.7) {
    if (this.dry) return;
    this.page.drawLine({ start: { x: x1, y }, end: { x: x2, y }, thickness, color });
  }

  text(str, x, baseline, face, size, color) {
    if (this.dry || !str) return;
    this.page.drawText(str, { x, y: baseline, font: this.fonts[face], size, color });
  }

  link(url, x, baseline, w, size) {
    if (this.dry || !/^https?:\/\//i.test(url)) return;
    const annot = this.doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [x, baseline - size * 0.25, x + w, baseline + size * 0.9],
      Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    });
    this.page.node.addAnnot(this.doc.context.register(annot));
  }

  /**
   * Lays out inline runs as wrapped lines and draws them.
   * runs: [{ text, face, size?, color?, link?, mark?, underline?, strike?, br? }]
   * box:  { x, width, size, bars: [x of each quote bar] }
   */
  paragraph(runs, box) {
    const size = box.size;
    const lh = size * LH;
    const lines = this.wrap(runs, box.width, size);
    for (const line of lines) {
      this.ensure(lh);
      const top = this.y;
      const baseline = top - size * ASC;
      for (const bx of box.bars ?? []) this.rect(bx, top, 2, lh + (box.barExtra ?? 0), C.line);
      let x = box.x + (line.indent ?? 0);
      for (const seg of line.segs) {
        const rsize = seg.run.size ?? size;
        if (seg.run.mark) this.rect(x - 0.5, top - lh * 0.1, seg.w + 1, lh * 0.82, seg.run.mark);
        this.text(seg.text, x, baseline, seg.run.face, rsize, seg.run.color ?? C.ink);
        if (seg.run.underline || seg.run.link) this.hline(x, x + seg.w, baseline - rsize * 0.14, seg.run.color ?? C.ink, 0.6);
        if (seg.run.strike) this.hline(x, x + seg.w, baseline + rsize * 0.3, seg.run.color ?? C.ink, 0.6);
        if (seg.run.link) this.link(seg.run.link, x, baseline, seg.w, rsize);
        x += seg.w;
      }
      this.y -= lh;
    }
    return lines.length;
  }

  /** Greedy word wrap. Returns lines of segments { text, w, run }. */
  wrap(runs, width, size) {
    const lines = [];
    let segs = [];
    let used = 0;
    const flush = () => {
      while (segs.length && /^\s+$/.test(segs[segs.length - 1].text)) segs.pop();
      const last = segs[segs.length - 1];
      if (last) {
        const trimmed = last.text.replace(/\s+$/, '');
        if (trimmed !== last.text) {
          last.text = trimmed;
          last.w = this.width(trimmed, last.run.face, last.run.size ?? size);
        }
      }
      lines.push({ segs });
      segs = [];
      used = 0;
    };
    const push = (text, run, w) => {
      const prev = segs[segs.length - 1];
      if (prev && prev.run === run) {
        prev.text += text;
        prev.w += w;
      } else segs.push({ text, run, w });
      used += w;
    };

    for (const run of runs) {
      if (run.br) {
        flush();
        continue;
      }
      const rsize = run.size ?? size;
      for (const token of this.clean(run.text).replace(/\n/g, ' ').split(/(\s+)/)) {
        if (!token) continue;
        const isSpace = /^\s+$/.test(token);
        if (isSpace && used === 0) continue; // no leading spaces on a line
        let w = this.width(token, run.face, rsize);
        if (isSpace) {
          if (used + w <= width) push(token, run, w);
          continue;
        }
        if (used + w > width && used > 0) flush();
        if (w > width) {
          // a word longer than a line (a URL, say): break it by characters
          let chunk = '';
          for (const ch of token) {
            const cw = this.width(chunk + ch, run.face, rsize);
            if (cw > width - used && chunk) {
              push(chunk, run, this.width(chunk, run.face, rsize));
              flush();
              chunk = '';
            }
            chunk += ch;
          }
          if (chunk) push(chunk, run, this.width(chunk, run.face, rsize));
        } else {
          push(token, run, w);
        }
      }
    }
    if (segs.length || lines.length === 0) flush();
    return lines;
  }
}

/* --------------------------- document -> blocks --------------------------- */

const inlineRuns = (content, base = {}) => {
  const runs = [];
  for (const n of content ?? []) {
    if (n.type === 'hardBreak') {
      runs.push({ br: true });
      continue;
    }
    if (n.type !== 'text') {
      const inner = inlineRuns(n.content, base);
      runs.push(...inner);
      continue;
    }
    const run = { text: n.text ?? '', face: base.face ?? 'regular', color: base.color, size: base.size };
    for (const m of n.marks ?? []) {
      if (m.type === 'bold') run.face = run.face === 'mono' ? 'mono' : 'bold';
      else if (m.type === 'italic') run.face = run.face === 'regular' ? 'italic' : run.face;
      else if (m.type === 'code') {
        run.face = 'mono';
        run.size = (base.size ?? BODY) * 0.92;
        run.mark = C.codeBg;
      } else if (m.type === 'underline') run.underline = true;
      else if (m.type === 'strike') run.strike = true;
      else if (m.type === 'highlight') run.mark = parseColor(m.attrs?.color) ?? C.mark;
      else if (m.type === 'link' && m.attrs?.href) {
        run.link = m.attrs.href;
        run.color = C.link;
      } else if (m.type === 'textStyle') {
        const col = parseColor(m.attrs?.color);
        if (col && !run.link) run.color = col;
      }
    }
    runs.push(run);
  }
  return runs;
};

const HEADING = { 1: { size: 15, before: 10, after: 5 }, 2: { size: 13.5, before: 10, after: 5 }, 3: { size: 12, before: 8, after: 4 } };

function renderBlocks(w, nodes, ctx) {
  for (const node of nodes ?? []) renderBlock(w, node, ctx);
}

function renderBlock(w, node, ctx) {
  const box = { x: ctx.x, width: ctx.width, size: ctx.size ?? BODY, bars: ctx.bars };
  switch (node.type) {
    case 'paragraph': {
      const runs = inlineRuns(node.content, { color: ctx.color, face: ctx.face });
      if (!runs.length) {
        w.y -= (ctx.size ?? BODY) * 0.7; // an empty line
        return;
      }
      w.paragraph(runs, box);
      w.y -= 5;
      return;
    }
    case 'heading': {
      const h = HEADING[node.attrs?.level] ?? HEADING[3];
      w.ensure(h.before + h.size * LH * 2.2);
      w.y -= h.before;
      w.paragraph(inlineRuns(node.content, { face: 'bold', size: h.size }), { ...box, size: h.size });
      w.y -= h.after;
      return;
    }
    case 'bulletList':
    case 'orderedList':
    case 'taskList': {
      const ordered = node.type === 'orderedList';
      let n = Number(node.attrs?.start) > 0 ? Number(node.attrs.start) : 1;
      for (const item of node.content ?? []) {
        const marker = node.type === 'taskList' ? (item.attrs?.checked ? '☑' : '☐') : ordered ? `${n}.` : (ctx.depth ?? 0) > 0 ? '◦' : '•';
        n += 1;
        const indent = ordered ? 20 : 16;
        w.ensure((ctx.size ?? BODY) * LH * 1.5);
        const size = ctx.size ?? BODY;
        const top = w.y;
        w.text(marker, ctx.x + (ordered ? 12 - w.width(marker, 'regular', size) : 3), top - size * ASC, 'regular', size, C.muted);
        renderBlocks(w, item.content, { ...ctx, x: ctx.x + indent, width: ctx.width - indent, depth: (ctx.depth ?? 0) + 1 });
      }
      w.y -= 2;
      return;
    }
    case 'codeBlock': {
      codeBlock(w, node, ctx);
      return;
    }
    case 'blockquote': {
      const bars = [...(ctx.bars ?? []), ctx.x + 2];
      renderBlocks(w, node.content, { ...ctx, x: ctx.x + 12, width: ctx.width - 12, bars, color: C.muted });
      return;
    }
    case 'horizontalRule': {
      w.ensure(14);
      w.y -= 6;
      w.hline(ctx.x, ctx.x + ctx.width, w.y);
      w.y -= 8;
      return;
    }
    case 'image':
      image(w, node, ctx);
      return;
    case 'table':
      table(w, node, ctx);
      return;
    case 'details': {
      for (const part of node.content ?? []) {
        if (part.type === 'detailsSummary') {
          w.paragraph(inlineRuns(part.content, { face: 'bold' }), box);
          w.y -= 3;
        } else renderBlocks(w, part.content, { ...ctx, x: ctx.x + 10, width: ctx.width - 10 });
      }
      return;
    }
    default:
      if (node.content) renderBlocks(w, node.content, ctx);
  }
}

function codeBlock(w, node, ctx) {
  const size = 8.8;
  const lh = size * 1.42;
  const pad = 7;
  const cw = w.width('M', 'mono', size);
  const maxChars = Math.max(10, Math.floor((ctx.width - pad * 2) / cw));
  const lines = [];
  for (const raw of w.clean(plainText(node)).replace(/\n+$/, '').split('\n')) {
    if (!raw.length) lines.push('');
    for (let i = 0; i < raw.length; i += maxChars) lines.push(raw.slice(i, i + maxChars));
  }
  if (!lines.length) return;
  w.y -= 2;
  let i = 0;
  while (i < lines.length) {
    w.ensure(lh * 2 + pad * 2);
    const room = Math.max(1, Math.floor((w.y - PAGE.bottom - pad * 2) / lh));
    const chunk = w.dry ? lines.slice(i) : lines.slice(i, i + room);
    const h = chunk.length * lh + pad * 2;
    w.rect(ctx.x, w.y, ctx.width, h, C.codeBg);
    chunk.forEach((l, k) => w.text(l, ctx.x + pad, w.y - pad - k * lh - size * 1.02, 'mono', size, C.ink));
    w.y -= h;
    i += chunk.length;
    if (i < lines.length) w.newPage();
  }
  w.y -= 7;
}

function image(w, node, ctx) {
  const img = w.images.get(String(node.attrs?.src ?? ''));
  if (!img) {
    w.paragraph([{ text: '[image not shown in the PDF]', face: 'italic', color: C.muted }], { x: ctx.x, width: ctx.width, size: 9 });
    w.y -= 4;
    return;
  }
  const scale = Math.min(1, Math.min(ctx.width, 470) / img.width, 330 / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  w.ensure(dh + 8);
  if (!w.dry) w.page.drawImage(img, { x: ctx.x, y: w.y - dh, width: dw, height: dh });
  w.y -= dh + 8;
}

/** Runs `fn` without drawing and returns how much vertical space it would take. */
function measure(w, fn) {
  const was = { dry: w.dry, y: w.y };
  w.dry = true;
  const start = w.y;
  fn();
  const h = start - w.y;
  w.dry = was.dry;
  w.y = was.y;
  return h;
}

function table(w, node, ctx) {
  const rows = (node.content ?? []).filter((r) => r.type === 'tableRow');
  if (!rows.length) return;
  const span = (c) => Math.max(1, Number(c.attrs?.colspan) || 1);
  const cols = Math.max(1, ...rows.map((r) => (r.content ?? []).reduce((n, c) => n + span(c), 0)));
  const colW = ctx.width / cols;
  const pad = 5;
  const usable = PAGE.h - PAGE.top - PAGE.bottom;
  w.y -= 3;
  for (const row of rows) {
    const placed = [];
    let at = 0;
    for (const cell of row.content ?? []) {
      const s = Math.min(span(cell), cols - at);
      if (s < 1) break;
      const header = cell.type === 'tableHeader';
      placed.push({ cell, header, x: ctx.x + at * colW, width: s * colW });
      at += s;
    }
    const cellCtx = (p) => ({ x: p.x + pad, width: p.width - pad * 2, size: 9.4, depth: 0, bars: [], color: ctx.color, face: p.header ? 'bold' : undefined });
    const heights = placed.map((p) => measure(w, () => renderBlocks(w, p.cell.content, cellCtx(p))));
    const rowH = Math.max(12, ...heights) + pad * 2 - 3;
    if (rowH > usable) {
      for (const p of placed) renderBlocks(w, p.cell.content, { ...cellCtx(p), x: ctx.x + pad, width: ctx.width - pad * 2 }); // too tall for a page: stack the cells
      continue;
    }
    w.ensure(rowH);
    const top = w.y;
    for (const p of placed) {
      if (p.header) w.rect(p.x, top, p.width, rowH, C.head);
      w.box(p.x, top, p.width, rowH);
      w.y = top - pad;
      renderBlocks(w, p.cell.content, cellCtx(p));
    }
    w.y = top - rowH;
  }
  w.y -= 6;
}

/* ------------------------------- the public API ------------------------------- */

const collectImages = (nodes, out) => {
  for (const n of nodes ?? []) {
    if (n.type === 'image' && n.attrs?.src) out.add(String(n.attrs.src));
    collectImages(n.content, out);
  }
};

/**
 * @param {{ topic: { name: string, slug: string, content: object }, categoryLabel: string, licensee?: string, origin?: string }} input
 * `origin` (for example https://buncho.live) is used to load pictures that are files on the site, such as /content-images/...
 * @returns {Promise<Uint8Array>} the PDF
 */
export async function buildTopicPdf({ topic, categoryLabel, licensee = '', origin = '' }) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const [regular, bold, italic, mono] = await Promise.all(['regular', 'bold', 'italic', 'mono'].map((k) => doc.embedFont(b64(FONT_B64[k]), { subset: true })));
  const fonts = { regular, bold, italic, mono };
  const w = new Writer(doc, fonts, new Set(regular.getCharacterSet()));

  const questions = extractQuestions(topic.content);
  const found = questions.map((q) => findQuestion(topic.content, q.id));

  // pdf-lib embeds images asynchronously, so they are all embedded up front
  const srcs = new Set();
  found.forEach((f) => collectImages(f?.body, srcs));
  w.images = new Map();
  for (const src of srcs) {
    const m = /^data:image\/(png|jpe?g);base64,([A-Za-z0-9+/=\s]+)$/i.exec(src);
    if (!m) {
      // A picture that is a file on the site (the content/ folder copies them to /content-images/...)
      if (origin && src.startsWith('/') && !src.startsWith('//')) {
        try {
          const res = await fetch(new URL(src, origin));
          if (res.ok) {
            const bytes = new Uint8Array(await res.arrayBuffer());
            if (bytes[0] === 0x89 && bytes[1] === 0x50) w.images.set(src, await doc.embedPng(bytes));
            else if (bytes[0] === 0xff && bytes[1] === 0xd8) w.images.set(src, await doc.embedJpg(bytes));
          }
        } catch {
          /* an image that cannot be loaded is shown as a note */
        }
      }
      continue;
    }
    try {
      const bytes = b64(m[2].replace(/\s+/g, ''));
      w.images.set(src, /png/i.test(m[1]) ? await doc.embedPng(bytes) : await doc.embedJpg(bytes));
    } catch {
      /* an image that cannot be read is shown as a note */
    }
  }

  const title = w.clean(topic.name);
  doc.setTitle(`${title}: interview questions and answers`);
  doc.setAuthor('Buncho');
  doc.setCreator('buncho.live');
  doc.setProducer('buncho.live');

  // ---- header of the first page
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  w.paragraph([{ text: `BUNCHO  ·  ${categoryLabel.trim().toUpperCase()}`, face: 'bold', color: C.accent, size: 8.5 }], { x: PAGE.left, width: CONTENT_W, size: 8.5 });
  w.y -= 4;
  w.paragraph([{ text: title, face: 'bold', size: 22 }], { x: PAGE.left, width: CONTENT_W, size: 22 });
  w.y -= 3;
  w.paragraph(
    [{ text: `${questions.length} question${questions.length === 1 ? '' : 's'} with answers  ·  ${today}`, face: 'regular', color: C.muted, size: 9.5 }],
    { x: PAGE.left, width: CONTENT_W, size: 9.5 },
  );
  w.y -= 8;
  w.hline(PAGE.left, PAGE.w - PAGE.right, w.y, C.line, 1);
  w.y -= 12;

  // ---- the questions
  const ctx = { x: PAGE.left, width: CONTENT_W, size: BODY, depth: 0, bars: [] };
  questions.forEach((q, i) => {
    w.ensure(90);
    if (i > 0) {
      w.y -= 6;
      w.hline(PAGE.left, PAGE.w - PAGE.right, w.y);
      w.y -= 12;
    }
    w.paragraph(
      [
        { text: `Q${i + 1}.  `, face: 'bold', color: C.accent, size: 12.5 },
        { text: q.title, face: 'bold', size: 12.5 },
      ],
      { x: PAGE.left, width: CONTENT_W, size: 12.5 },
    );
    const meta = [];
    if (q.difficulty) meta.push(LEVEL_LABEL[q.difficulty]);
    if (q.pro) meta.push('Pro question');
    if (q.companies.length) meta.push(`Asked at ${q.companies.join(', ')}`);
    if (q.asked !== null) meta.push(`Asked in ${q.asked}% of interviews`);
    if (meta.length) {
      w.y -= 1;
      w.paragraph([{ text: meta.join('  ·  '), face: 'regular', color: C.muted, size: 8.8 }], { x: PAGE.left, width: CONTENT_W, size: 8.8 });
    }
    w.y -= 6;

    const body = continueNumbering(found[i]?.body ?? []);
    const hasText = body.some((n) => n.type !== 'paragraph' || (n.content ?? []).length);
    if (hasText) renderBlocks(w, body, ctx);
    else w.paragraph([{ text: 'The answer to this question is being written.', face: 'italic', color: C.muted }], { x: PAGE.left, width: CONTENT_W, size: BODY });
  });

  // ---- footer on every page
  const pages = doc.getPages();
  const left = w.clean(`buncho.live  ·  ${topic.name}`);
  const licence = licensee ? w.clean(`Personal copy for ${licensee}. Please do not share.`) : '';
  pages.forEach((page, i) => {
    page.drawLine({ start: { x: PAGE.left, y: 44 }, end: { x: PAGE.w - PAGE.right, y: 44 }, thickness: 0.6, color: C.line });
    page.drawText(left.slice(0, 90), { x: PAGE.left, y: 32, size: 8, font: regular, color: C.muted });
    const label = `Page ${i + 1} of ${pages.length}`;
    page.drawText(label, { x: PAGE.w - PAGE.right - regular.widthOfTextAtSize(label, 8), y: 32, size: 8, font: regular, color: C.muted });
    if (licence) page.drawText(licence.slice(0, 120), { x: PAGE.left, y: 21, size: 6.8, font: italic, color: C.muted });
  });

  return doc.save();
}
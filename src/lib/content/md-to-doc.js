// Markdown -> editor document (Tiptap JSON).
//
// The Markdown is turned into HTML with markdown-it, and the HTML is turned into document nodes with the SAME editor
// schema the site uses to read documents (lib/docs/extensions.js). So every feature the old admin editor had
// (tables, task lists, toggles, images with a size, colours, Python code blocks) ends up as the same nodes.
//
// Extra syntax on top of normal Markdown:
//   ==highlight==                    -> highlighted text
//   <mark data-color="#fde047">x</mark>, <span style="color:#e11d48">x</span>, <u>x</u>   -> raw HTML is allowed
//   ![alt](./images/a.png){size=85}  -> image shown at 85% of the page width (15 to 100, default 60)
//   :::details Summary text          -> a toggle block, closed with a line that only has :::
//   - [ ] todo / - [x] done          -> task list
import MarkdownIt from 'markdown-it';
import { generateJSON } from '@tiptap/html/server';
import { buildExtensions } from '../docs/extensions.js';

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- markdown-it plugins ---------------- */

// ==text==  ->  <mark>text</mark>
function markPlugin(md) {
  md.inline.ruler.before('emphasis', 'mark', (state, silent) => {
    const start = state.pos;
    const src = state.src;
    if (src.charCodeAt(start) !== 0x3d || src.charCodeAt(start + 1) !== 0x3d) return false;
    const end = src.indexOf('==', start + 2);
    if (end < 0 || end === start + 2) return false;
    const inner = src.slice(start + 2, end);
    if (/^\s/.test(inner) || /\s$/.test(inner)) return false;
    if (!silent) {
      const oldMax = state.posMax;
      state.push('mark_open', 'mark', 1);
      state.pos = start + 2;
      state.posMax = end;
      state.md.inline.tokenize(state);
      state.push('mark_close', 'mark', -1);
      state.posMax = oldMax;
    }
    state.pos = end + 2;
    return true;
  });
}

// "- [ ] a" / "- [x] b"  ->  the markup the editor's task list expects
function taskListPlugin(md) {
  md.core.ruler.after('inline', 'task_lists', (state) => {
    const t = state.tokens;
    for (let i = 0; i < t.length; i += 1) {
      if (t[i].type !== 'list_item_open') continue;
      const inline = t[i + 2];
      if (t[i + 1]?.type !== 'paragraph_open' || inline?.type !== 'inline') continue;
      const m = /^\[([ xX])\]\s+/.exec(inline.content);
      if (!m) continue;
      t[i].attrSet('data-type', 'taskItem');
      t[i].attrSet('data-checked', m[1] === ' ' ? 'false' : 'true');
      inline.content = inline.content.slice(m[0].length);
      const first = inline.children?.[0];
      if (first?.type === 'text') first.content = first.content.replace(/^\[([ xX])\]\s+/, '');
      for (let k = i - 1; k >= 0; k -= 1) {
        if (t[k].type === 'bullet_list_open' && t[k].level === t[i].level - 1) {
          t[k].attrSet('data-type', 'taskList');
          break;
        }
      }
    }
  });
}

// Images: "{size=NN}" after an image, relative file paths -> site paths, and a paragraph that only holds images
// loses its <p> (the editor's image is a block, not inline text).
function imagePlugin(md) {
  md.core.ruler.after('inline', 'doc_images', (state) => {
    const rewrite = state.env?.rewriteImage;
    const t = state.tokens;
    for (let i = 0; i < t.length; i += 1) {
      if (t[i].type !== 'inline' || !t[i].children) continue;
      const kids = t[i].children;
      for (let k = 0; k < kids.length; k += 1) {
        if (kids[k].type !== 'image') continue;
        const next = kids[k + 1];
        const m = next?.type === 'text' ? /^\{size=(\d{1,3})\}/.exec(next.content) : null;
        if (m) {
          kids[k].attrSet('data-size', m[1]);
          next.content = next.content.slice(m[0].length);
        }
        if (rewrite) kids[k].attrSet('src', rewrite(kids[k].attrGet('src')));
      }
      const onlyImages =
        kids.some((c) => c.type === 'image') &&
        kids.every((c) => c.type === 'image' || (c.type === 'text' && !c.content.trim()) || c.type === 'softbreak');
      if (onlyImages && t[i - 1]?.type === 'paragraph_open' && t[i + 1]?.type === 'paragraph_close') {
        t[i - 1].hidden = true;
        t[i + 1].hidden = true;
      }
    }
  });
}

const md = new MarkdownIt({ html: true, linkify: true, typographer: false, breaks: false })
  .use(markPlugin)
  .use(taskListPlugin)
  .use(imagePlugin);

/* ---------------- ":::details" blocks ---------------- */

/** Turns ":::details Title" ... ":::" into the HTML of a toggle block (code fences are left alone). */
export function expandDetails(source) {
  const lines = String(source ?? '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let fence = null;
  let depth = 0;
  for (const line of lines) {
    const f = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (fence) {
      if (f && f[1][0] === fence[0] && f[1].length >= fence.length && !line.slice(f[0].length).trim()) fence = null;
      out.push(line);
      continue;
    }
    if (f) {
      fence = f[1];
      out.push(line);
      continue;
    }
    const open = /^:::\s*details(?:\s+(.*))?$/.exec(line.trimEnd());
    if (open) {
      depth += 1;
      out.push('', '<div data-type="details">', `<summary>${escapeHtml((open[1] ?? '').trim())}</summary>`, '<div data-type="detailsContent">', '');
      continue;
    }
    if (depth > 0 && /^:::\s*$/.test(line)) {
      depth -= 1;
      out.push('', '</div>', '</div>', '');
      continue;
    }
    out.push(line);
  }
  return { text: out.join('\n'), unclosed: depth };
}

// HTML code blocks end with a line break that the editor never stored: drop it so the text stays identical.
function trimCodeBlocks(nodes) {
  for (const n of nodes ?? []) {
    if (n.type === 'codeBlock' && n.content?.length) {
      const last = n.content[n.content.length - 1];
      if (typeof last.text === 'string') last.text = last.text.replace(/\n$/, '');
      if (!last.text) n.content.pop();
      if (!n.content.length) delete n.content;
    }
    trimCodeBlocks(n.content);
  }
}

/* ---------------- public API ---------------- */

/**
 * @param {string} source Markdown
 * @param {{ rewriteImage?: (src: string) => string }} [options]
 * @returns {{ nodes: object[], errors: string[] }}
 */
export function markdownToNodes(source, { rewriteImage } = {}) {
  const errors = [];
  const { text, unclosed } = expandDetails(source);
  if (unclosed) errors.push('A ":::details" block is not closed (add a line with only ":::").');

  const env = { rewriteImage };
  const tokens = md.parse(text, env);
  for (const tok of tokens) {
    if (tok.type !== 'heading_open') continue;
    const line = tok.map ? ` (line ${tok.map[0] + 1})` : '';
    if (tok.tag === 'h1' || tok.tag === 'h2') {
      errors.push(`"${tok.markup} ..." heading${line}: the question title comes from the file, so inside an answer use ### for sub-headings.`);
    } else if (tok.tag !== 'h3') {
      errors.push(`"${tok.markup} ..." heading${line}: only ### sub-headings are supported inside an answer.`);
    }
  }

  const html = md.renderer.render(tokens, md.options, env);
  const json = generateJSON(html || '<p></p>', buildExtensions());
  const content = json.content ?? [];
  trimCodeBlocks(content);
  const nodes = content.length === 1 && content[0].type === 'paragraph' && !content[0].content?.length ? [] : content;
  return { nodes, errors };
}
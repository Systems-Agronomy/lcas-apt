/**
 * rehype-survey
 * Turns the plain-text conventions used in the LCAS module docs into
 * structured, styled HTML at build time, so authors can keep writing
 * simple Markdown:
 *
 *   1. **variable_name** (s): Question text      → variable chip + type badge + anchor
 *          Choices: Yes, No                      → choice chips
 *          Relevant: Only if ...                 → condition row
 *          Calculation: a - b                    → formula row
 *
 *   > [!NOTE] Optional title                     → callout box
 *   > Body text                                    (NOTE | TIP | IMPORTANT | WARNING | CAUTION)
 */
import { visit, SKIP } from 'unist-util-visit';

const TYPES = {
  t: 'Text', i: 'Integer', d: 'Decimal', s: 'Single select', m: 'Multi-select',
  da: 'Date', a: 'Auto-filled', c: 'Calculated', n: 'Note', geopoint: 'GPS point',
};
const TYPE_RE = /^\s*\((geopoint|da|t|i|d|s|m|a|c|n)\)\s*:?\s*:?\s*/;
const META_RE = /^\s*(Choices|Chocies|Relevant|Calculation|Calculate|Constraint|Type|Required)\s*:\s*/i;
const META_LABEL = {
  choices: 'Choices', chocies: 'Choices', relevant: 'Shown when', calculation: 'Calculation',
  calculate: 'Calculation', constraint: 'Constraint', type: 'Type', required: 'Required',
};
const CALLOUT_RE = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*([^\n]*)\n?/;
const CALLOUT_LABEL = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };

const h = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const t = (value) => ({ type: 'text', value });
const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');
const isBlank = (n) => n.type === 'text' && !n.value.trim();

/** Split "Choices: a, b\n Relevant: x" into labelled segments. */
function parseMeta(str) {
  const segments = [];
  for (const raw of str.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(META_RE);
    if (m) segments.push({ key: m[1].toLowerCase(), value: line.slice(m[0].length) });
    else if (segments.length) segments[segments.length - 1].value += ' ' + line;
  }
  return segments;
}

function splitChoices(value) {
  const out = [];
  let depth = 0, cur = '';
  for (const ch of value) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
}

function renderMeta(segments) {
  return h('div', { className: ['q-meta-group'] }, segments.map(({ key, value }) => {
    const label = META_LABEL[key] ?? key;
    const kind = label === 'Choices' ? 'choices' : label === 'Calculation' ? 'calc' : key;
    let body;
    if (kind === 'choices') {
      body = h('ul', { className: ['q-chips'] }, splitChoices(value).map((c) => h('li', {}, [t(c)])));
    } else if (kind === 'calc') {
      body = h('code', { className: ['q-formula'] }, [t(value.trim())]);
    } else {
      body = h('span', { className: ['q-meta-value'] }, [t(value.trim())]);
    }
    return h('div', { className: ['q-meta', `q-meta-${kind}`] }, [
      h('span', { className: ['q-meta-label'] }, [t(label)]),
      body,
    ]);
  }));
}

function transformVariables(tree) {
  visit(tree, 'element', (li) => {
    if (li.tagName !== 'li') return;
    const first = li.children.find((c) => !isBlank(c));
    if (!first) return;
    const container = first.type === 'element' && first.tagName === 'p' ? first : li;
    const idx = container.children.findIndex((c) => !isBlank(c));
    const strong = container.children[idx];
    const next = container.children[idx + 1];
    if (!strong || strong.type !== 'element' || strong.tagName !== 'strong') return;
    const name = textOf(strong).trim();
    if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) return;
    const typeMatch = next && next.type === 'text' ? next.value.match(TYPE_RE) : null;
    const colonOnly = !typeMatch && next?.type === 'text' && /^\s*:/.test(next.value) && name.includes('_');
    if (!typeMatch && !colonOnly) return;

    const nodes = [h('code', { className: ['q-var'] }, [t(name)])];
    if (typeMatch) {
      const code = typeMatch[1];
      nodes.push(t(' '), h('span', { className: ['q-type', `q-type-${code}`], title: TYPES[code] }, [t(TYPES[code])]));
      next.value = next.value.slice(typeMatch[0].length);
    } else {
      next.value = next.value.replace(/^\s*:\s*/, '');
    }
    const head = h('span', { className: ['q-head'] }, nodes);
    const question = h('span', { className: ['q-text'] }, [next]);
    container.children.splice(idx, 2, head, question);
    li.properties.id = `var-${name.toLowerCase()}`;
    li.properties.className = [...(li.properties.className ?? []), 'q-item'];
  });
}

function transformMeta(tree) {
  visit(tree, 'element', (node, index, parent) => {
    if (!parent || index === undefined) return;
    let str = null;
    if (node.tagName === 'pre') str = textOf(node);
    else if (node.tagName === 'p') str = textOf(node);
    if (str === null || !META_RE.test(str)) return;
    const segments = parseMeta(str);
    if (!segments.length) return;
    parent.children[index] = renderMeta(segments);
    return [SKIP, index];
  });
}

function transformCallouts(tree) {
  visit(tree, 'element', (node, index, parent) => {
    if (node.tagName !== 'blockquote' || !parent || index === undefined) return;
    const blocks = node.children.filter((c) => !isBlank(c));
    const firstP = blocks[0];
    if (!firstP || firstP.tagName !== 'p') return;
    const firstText = firstP.children[0];
    if (!firstText || firstText.type !== 'text') return;
    const m = firstText.value.match(CALLOUT_RE);
    if (!m) return;
    const kind = m[1];
    let title = CALLOUT_LABEL[kind];
    firstText.value = firstText.value.slice(m[0].length);
    const rest = textOf(firstP).trim();
    const sameLine = m[2].trim();
    const consumedNewline = m[0].endsWith('\n');
    if (sameLine) {
      if (!rest && blocks.length > 1) {
        title = sameLine; // "[!NOTE] Title" on its own paragraph
      } else if (consumedNewline) {
        title = sameLine; // "[!NOTE] Title\nbody…"
      } else {
        firstText.value = sameLine + firstText.value; // single-line note: keep as body
      }
    }
    const body = node.children.filter((c) => c !== firstP || textOf(firstP).trim());
    parent.children[index] = h('aside', { className: ['callout', `callout-${kind.toLowerCase()}`], role: 'note' }, [
      h('p', { className: ['callout-title'] }, [t(title)]),
      h('div', { className: ['callout-body'] }, body),
    ]);
    return SKIP;
  });
}

function wrapTables(tree) {
  visit(tree, 'element', (node, index, parent) => {
    if (node.tagName !== 'table' || !parent || index === undefined) return;
    if (parent.properties?.className?.includes?.('table-wrap')) return;
    parent.children[index] = h('div', { className: ['table-wrap'] }, [node]);
    return SKIP;
  });
}

export default function rehypeSurvey() {
  return (tree) => {
    wrapTables(tree);
    transformCallouts(tree);
    transformVariables(tree);
    transformMeta(tree);
  };
}

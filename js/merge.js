/* How one change to one saved record is described and applied. The same file runs in the page and in Google Apps Script,
   so both sides always agree. A change is one of:
     { v }        the whole value; with m: 1 it is laid over a value that is already there
     { p, u, a }  fields set, fields removed, items added to the end of a list inside the record
     { n }        add this much to a number (stock taken out by two people at once)
     { x: 1 }     removed */
function applyOp(cur, op) {
  if (op.x) return null;
  if ('n' in op) return Math.max(0, Math.round(((Number(cur) || 0) + op.n) * 100) / 100);
  if ('v' in op) return op.m && cur ? Object.assign({}, cur, op.v) : op.v;
  if (cur == null) return null;
  const out = Object.assign({}, cur, op.p || {});
  (op.u || []).forEach(k => { delete out[k]; });
  Object.keys(op.a || {}).forEach(k => { const have = Array.isArray(cur[k]) ? cur[k] : [], seen = have.map(x => JSON.stringify(x)); out[k] = have.concat(op.a[k].filter(x => !seen.includes(JSON.stringify(x)))); });
  return out;
}
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
/** The change that turns the saved value `was` into `now`. Both are JSON text; undefined means not there. */
function diffOp(key, was, now, absolute) {
  if (was === now) return null;
  if (now === undefined) return { x: 1 };
  const b = JSON.parse(now);
  if (was === undefined) return key.startsWith('sched/') ? { v: b, m: 1 } : { v: b };
  const a = JSON.parse(was);
  if (typeof a === 'number' && typeof b === 'number' && !absolute) return { n: Math.round((b - a) * 100) / 100 };
  if (!isObj(a) || !isObj(b)) return { v: b };
  const op = {};
  Object.keys(b).forEach(k => {
    const x = JSON.stringify(a[k]), y = JSON.stringify(b[k]); if (x === y || y === undefined) return;
    if (Array.isArray(a[k]) && Array.isArray(b[k]) && b[k].length > a[k].length && JSON.stringify(b[k].slice(0, a[k].length)) === x) (op.a = op.a || {})[k] = b[k].slice(a[k].length);
    else (op.p = op.p || {})[k] = b[k];
  });
  const gone = Object.keys(a).filter(k => b[k] === undefined); if (gone.length) op.u = gone;
  return op.p || op.u || op.a ? op : null;
}

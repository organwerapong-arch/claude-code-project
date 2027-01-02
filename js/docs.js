/* Hotel documents. Every text line is Thai|Lao|English. The documents themselves are in the other docs-*.js files.
   @id;number;category;department;who sees it;stage;only for;guest;group (HR documents, see docs-hr.js)
   first line  title          ~ why it exists        # section heading
   - numbered step            * numbered step that must not be skipped      . note
   ^ box to tick              ? line to fill in (?3 text = three more lines to write on, on paper)
   & box to tick with a line to write on
   ! note for HR: on the screen of HR and the owner, never on paper
   = number of empty rows;column;column      + cell;cell (a filled row of the table above)
   % signature;signature */
const DOCS = [];
const DTYPES = { SOP: _('ขั้นตอนการทำงาน|ຂັ້ນຕອນການເຮັດວຽກ|Work procedure'), FRM: _('แบบฟอร์ม|ແບບຟອມ|Form'), POL: _('นโยบาย|ນະໂຍບາຍ|Policy'), PLN: _('แผนงาน|ແຜນງານ|Plan'), GDE: _('คู่มือและสูตร|ຄູ່ມື ແລະ ສູດ|Guide') };
/* The day the texts were last written, shown as their date. */
const DOCDAY = '2027-01-02';
const docs = s => rows(s).forEach(l => {
  const c = l[0], x = l.slice(1).trim();
  if (c === '@') { const [id, no, cat, d, acc, ph, only, guest, g] = x.split(';'); DOCS.push({ id, no, type: no.slice(0, 3), cat, d, acc, ph: +ph, only: only || '', guest: !!guest, g: g || '', n: null, why: null, parts: [] }); return; }
  const D = DOCS[DOCS.length - 1];
  if (!D.n) D.n = _(l); else if (c === '~') D.why = _(x); else if (c === '=') { const [n, ...cols] = x.split(';'); D.parts.push({ t: '=', n: +n, cols: cols.map(_), rows: [] }); }
  else if (c === '+') D.parts[D.parts.length - 1].rows.push(x.split(';').map(_)); else if (c === '%') D.parts.push({ t: '%', l: x.split(';').map(_) });
  else if ('#-*.^?&!'.includes(c)) { const m = c === '?' && /^(\d) (.*)$/.exec(x); D.parts.push(m ? { t: c, x: _(m[2]), more: +m[1] } : { t: c, x: _(x) }); } else throw new Error('Document line not understood: ' + l);
});
/* Everything a document says, line by line, each line in the three languages. */
const docLines = d => [d.why, ...d.parts.flatMap(p => p.x ? [p.x] : p.l ? [] : [p.cols, ...p.rows].map(r => [0, 1, 2].map(i => r.map(c => c[i] ?? c[0]).filter(Boolean).join(' · '))))].filter(Boolean);
const docText = (d, i) => docLines(d).map(x => x[i]).join('\n');

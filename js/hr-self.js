/* Two screens without an app code: a person's own page on their own phone, and the house device where everyone clocks in. */

/* ================= my own page ================= */
async function meIn(tok, id, p) {
  Object.assign(ME, { on: 1, tok, id: id || String(tok).split('.')[0].slice(2), p: p || ST.prop, err: '' }); KIO.on = 0; ST.user = null; LS.set('stok', { t: tok, id: ME.id, p: ME.p }); hrForget(); finForget(); ST.prop = ME.p; saveUI(); render(); scrollTo(0, 0); await meLoad();
}
async function meLoad(ym) {
  try { const r = await hrCall('load', { ym }); if (!ME.on) return; ME.err = ''; ME.p = ST.prop = r.place; WHO[r.me.id] = r.me; srvClock(r.now); hrTake(ME.p, r); render(); }
  catch (e) { if (!ME.on) return; if (e.code === 'AUTH') return meOut(tr('eSession')); ME.err = hrWhy(e); if (!HR[ST.prop]) render(); else toast(ME.err, 'bad'); }
}
function meOut(msg) { ME.on = 0; ME.tok = null; LS.set('stok'); hrForget(); finForget(); closeDlg(); LX = { p: ST.prop, msg: msg || '' }; render(); scrollTo(0, 0); }
A.meOut = () => meOut(); A.meAgain = () => meLoad();
/** Follows Google's clock, so a wrong clock on a phone does no harm. */
function srvClock(now) { if (!GS || !now) return; const off = dparse(now.d).getTime() + now.m * 6e4 + 3e4 - Date.now(); if (Math.abs(off - CLK) > 6e4) CLK = off; }
const selfTop = () => `<header class="top"><div class="w topin"><span class="hl">${headLogo(ST.prop)}</span><div class="tr">${langSeg()}${btn(KIO.on ? 'kioOut' : 'meOut', '', ic('logout'), 'ib', `aria-label="${t('logout')}" title="${t('logout')}"`)}</div></div></header>`;
function meView() {
  const H = HR[ST.prop], s = WHO[ME.id]; if (!H || !s) return `${selfTop()}<main id="main"><div class="w pg self">${ME.err ? `<p class="tip bad">${ic('wifi-off')}<span>${esc(ME.err)}</span>${btn('meAgain', '', ic('refresh') + t('tryAgain'), 'btn')}</p>` : `<p class="empty" role="status">${ic('refresh')}<span>${t('loading')}</span></p>`}</div></main>`;
  const C = H.C, d = today(), m = hSheets([s], HRC.monthOf(C, d))[0], at = x => hget('att/' + x + '_' + s.id), open = HRC.openAt(at, nowT()), way = open ? 'o' : 'i', code = (H.sched[d] || {})[s.id], T = C.lt.filter(x => x.on), lv = hlist('leave').sort((a, b) => b.from.localeCompare(a.from)), ot = hlist('ot').sort((a, b) => b.d.localeCompare(a.d)), slips = hlist('slip').sort((a, b) => b.id.localeCompare(a.id)), e = hget('emp/' + s.id) || {};
  const days = Array.from({ length: 14 }, (_x, i) => addD(d, i)).filter(x => (H.sched[x] || {})[s.id]), mini = l => l.slice(0, 6).map(x => btn('hReq', x.g + '|' + x.id, `<span>${x.g === 'ot' ? `${fds(x.d)} ${x.a}–${x.b}` : esc(hType(x.k))}<small>${x.g === 'ot' ? esc(x.why || '') : hSpan(x) + ' · ' + t('hDaysN', x.days)}</small></span>${reqPill(x)}`, 'rw')).join('') || empty(t('hNoReq'));
  return `${selfTop()}<main id="main"><div class="w pg self"><h1>${t('meHi', L(s.n))}</h1>
  <section class="punch ${open ? 'on' : ''}"><p>${esc(longDate(d))}</p><b class="num clk" id="clk">${nowHM()}</b><p>${esc(hShift(s, d, code))}</p>${open ? `<p class="since">${t('meSince', open.i)}</p>` : ''}
  ${C.own === 'no' ? `<p class="mut2">${t('meHouse')}</p>` : `${C.pho ? `<div class="phr">${photoIn('mePh', t(ME.ph ? 'mePhOk' : 'mePhoto'))}</div>` : ''}<button type="button" class="btn big go1" data-a="mePunch" data-x="${way}">${ic('clock')}${t(way === 'i' ? 'hIn' : 'hOut')}</button>${btn('mePunch', way === 'i' ? 'o' : 'i', t(way === 'i' ? 'meForgotIn' : 'meForgotOut'), 'lnk')}`}</section>
  <section class="card"><h2>${t('meShifts')}</h2>${days.length ? `<div class="shx">${days.map(x => { const c = H.sched[x][s.id], q = HRC.shift(C, ST.prop, s.d, c); return `<div class="${x === d ? 'now' : ''}"><small>${h(DOW[dparse(x).getDay()])} ${fds(x)}</small><i class="sh s${c}">${t('shs_' + c)}</i><small>${q ? HRC.hhmm(q.a) + '–' + HRC.hhmm(q.b) : t('sh_' + c)}</small></div>`; }).join('')}</div>` : empty(t('meNoSched'), 'calendar-week')}</section>
  <section class="card"><h2>${t('meMonth')} <small>${esc(monName(HRC.monthOf(C, d)))}</small></h2><div class="kpis"><div><small>${t('hcWork')}</small><b class="num">${m.n.work}</b></div><div><small>${t('hcHours')}</small><b class="num">${hrs(m.reg)}</b></div><div><small>${t('hcLate')}</small><b class="num">${m.n.late}</b></div><div><small>${t('ht_ot')}</small><b class="num">${hrs(m.ot)}</b></div></div><details><summary>${t('meDays')}</summary>${perRows(m)}</details></section>
  <section class="card"><div class="ch"><h2>${t('ht_leave')}</h2>${btn('hLvNew', '', ic('plus') + t('hLvNew'), 'btn pri')}</div><div class="bal">${T.map(x => [x, HRC.balance(C, e, s.id, lv, x.k, d)]).filter(x => x[1].max != null && x[0].k !== 'maternity' || x[1].used).map(([x, b]) => `<div><small>${h(x.n)}</small><b class="num">${b.early ? '–' : b.left ?? b.used}</b><small>${b.early ? t('hwEarly', x.sm) : b.max == null ? t('meUsed') : t('meOf', b.max)}</small></div>`).join('')}</div>${mini(lv.map(x => ({ ...x, g: 'leave' })))}</section>
  <section class="card"><div class="ch"><h2>${t('ht_ot')}</h2>${btn('hOtNew', '', ic('plus') + t('hOtNew'), 'btn')}</div>${mini(ot.map(x => ({ ...x, g: 'ot' })))}</section>
  ${meDocs(s)}
  <section class="card"><h2>${t('mePay')}</h2>${slips.map(x => btn('meSlip', x.id.slice(0, 7), `<span>${esc(monName(x.id.slice(0, 7)))}</span><b class="num">${money(x.c.net)} ${t('kip')}</b>`, 'rw')).join('') || empty(t('meNoPay'), 'files')}</section>${KIO.on ? '' : phoneBtn('btn outb inst')}</div></main>`;
}
PHOTO.mePh = u => { ME.ph = u; render(); };
A.mePunch = way => hrDo(async () => { const C = hC(); if (C.pho && !ME.ph) throw { code: 'PHOTO' }; const g = C.own === 'gps' ? await whereAmI() : {}, r = await hrCall('punch', { way, ...g, ph: ME.ph }); ME.ph = ''; hrTake(ST.prop, r); render(); toast(tr(way === 'i' ? 'hInOk' : 'hOutOk', r.at), 'ok'); });
A.meSlip = ym => { const c = hget('slip/' + ym + '_' + ME.id).c; DL = { ym }; dlg(`${t('hSlipT')} · ${esc(monName(ym))}`, slipBox(c), btn('hSlipPrint', ME.id, ic('printer') + t('print'), 'btn outb')); };

/* ================= the house clock device ================= */
A.kioAsk = () => dlg(t('kioMake'), `<p>${t('kioS', PROPS[ST.prop].name)}</p><ul class="pl"><li>${t('kioS1')}</li><li>${t('kioS2')}</li><li>${t('kioS3')}</li></ul>`, btn('close', '', t('cancel')) + btn('kioGo', '', t('kioMake'), 'btn pri'));
A.kioGo = () => hrDo(async () => { const p = ST.prop, r = await hrCall('kiosk', { p }); if (GS) { Sync.flush(p); for (let i = 0; i < 40 && Sync.pending(); i++) await new Promise(x => setTimeout(x, 200)); } A.logout(); if (ST.user) return; LS.set('ktok', { t: r.t, p }); kioIn(r.t, p); });
function kioIn(tok, p) { Object.assign(KIO, { on: 1, tok, p, list: null, err: '' }); ME.on = 0; ST.user = null; ST.prop = p; saveUI(); render(); kioLoad(); }
async function kioLoad() {
  try { const r = await hrCall('load', { p: KIO.p }); if (!KIO.on) return; srvClock(r.now); KIO.list = r.staff; KIO.pho = r.pho; KIO.err = ''; }
  catch (e) { if (!KIO.on) return; if (e.code === 'AUTH') return kioOff(tr('kioEnded')); KIO.err = hrWhy(e); }
  if (!$('dlg').open) render();
}
function kioOff(msg) { KIO.on = 0; KIO.tok = null; LS.set('ktok'); closeDlg(); LX = { p: ST.prop, msg: msg || '' }; render(); }
function kioView() {
  const l = KIO.list; return `${selfTop()}<main id="main"><div class="w pg kio"><div class="kioh"><div><b class="num clk" id="clk">${nowHM()}</b><p>${esc(longDate(today()))}</p></div><h1>${t('kioT')}</h1></div>
  ${KIO.err ? `<p class="tip bad">${ic('wifi-off')}<span>${esc(KIO.err)}</span>${btn('kioAgain', '', ic('refresh') + t('tryAgain'), 'btn')}</p>` : ''}${!l ? `<p class="empty" role="status">${ic('refresh')}<span>${t('loading')}</span></p>` : `<div class="kdeps">` + DKEYS[ST.prop].map(k => [k, l.filter(s => s.d === k)]).filter(x => x[1].length).map(([k, q]) => `<section><h2>${esc(dn(k))}</h2><div class="kng">${q.map(s => btn('kioPick', s.id, `<b>${h(s.n)}</b><small>${s.in ? t('meSince', s.in) : s.code ? t('kioOutNow') : t('kioNoCode')}</small>`, 'kn' + (s.in ? ' on' : ''), s.code ? '' : 'disabled')).join('')}</div></section>`).join('') + '</div>'}</div></main>`;
}
A.kioAgain = () => kioLoad();
A.kioPick = id => { const s = KIO.list.find(x => x.id === id); KIO.pin = ''; KIO.s = s; KIO.ph = ''; kioPad(); };
const kioPad = () => { const s = KIO.s; dlg(h(s.n), `<p class="ctr">${t('kioPin')}</p><p class="dots" role="status" aria-label="${KIO.pin.length}/4">${[0, 1, 2, 3].map(i => `<i class="${i < KIO.pin.length ? 'f' : ''}"></i>`).join('')}</p>${KIO.msg ? `<p class="em ctr" role="alert">${esc(KIO.msg)}</p>` : ''}<div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '<'].map(n => n === '' ? '<span></span>' : btn('kioKey', n, n === '<' ? ic('arrow-left') : n, 'pk', n === '<' ? `aria-label="${t('remove')}"` : '')).join('')}</div>${KIO.pho ? `<div class="phr ctr">${photoIn('kioPh', t(KIO.ph ? 'mePhOk' : 'mePhoto'))}</div>` : ''}<div class="g2 pr">${['i', 'o'].map(w => btn('kioHit', w, ic(w === 'i' ? 'arrow-right' : 'logout') + t(w === 'i' ? 'hIn' : 'hOut'), 'btn big' + ((w === 'o') === !!s.in ? ' pri' : ''), KIO.pin.length === 4 && (!KIO.pho || KIO.ph) ? '' : 'disabled')).join('')}</div>`, '', 'kiod'); };
A.kioKey = n => { KIO.msg = ''; if (n === '<') KIO.pin = KIO.pin.slice(0, -1); else if (KIO.pin.length < 4) KIO.pin += n; kioPad(); };
document.addEventListener('keydown', e => { if (!KIO.on || !$('dlg').open || !$('dlg').classList.contains('kiod')) return; if (/^\d$/.test(e.key)) A.kioKey(e.key); else if (e.key === 'Backspace') A.kioKey('<'); });
PHOTO.kioPh = u => { KIO.ph = u; kioPad(); };
A.kioHit = way => hrDo(async () => {
  const s = KIO.s; try { const r = await hrCall('punch', { p: KIO.p, s: s.id, pin: KIO.pin, way, ph: KIO.ph }); KIO.pin = ''; s.in = way === 'i' ? r.at : ''; dlg(h(s.n), `<div class="kdone">${ic('circle-check')}<b class="num">${r.at}</b><p>${t(way === 'i' ? 'kioIn' : 'kioOut2', L(s.n))}</p></div>`, '', 'kiod done'); clearTimeout(KIO.tm); KIO.tm = setTimeout(() => { if ($('dlg').classList.contains('done')) closeDlg(); render(); kioLoad(); }, 3500); }
  catch (e) { KIO.pin = ''; KIO.msg = hrWhy(e); if (e.code === 'AUTH') return kioOff(tr('kioEnded')); kioPad(); }
});
A.kioOut = () => { DL = {}; dlg(t('kioLeave'), `<p>${t('kioLeaveS')}</p>${field(t('code'), '<input id="koC" type="password" inputmode="numeric" autocomplete="off" data-m="D.c">')}`, btn('kioOutYes', '', t('kioLeave'), 'btn pri')); };
A.kioOutYes = () => hrDo(async () => { const c = (DL.c || '').trim(); if (GS) { try { await Sync.call('apiLogin', { code: c, p: KIO.p, dev: LS.get('dev', 'kiosk') }).then(r => { if (r.staff) throw { code: 'CODE' }; }); } catch (e) { return err('koC', tr(e.code === 'LOCKED' ? 'eLocked' : e.code === 'CODE' || e.code === 'PLACE' ? 'eCodeBad' : 'eServer', 15)); } } else if (!Object.prototype.hasOwnProperty.call(USERS, c)) return err('koC', tr('eCodeBad')); kioOff(); });

/* ---------- keeping both screens fresh ---------- */
setInterval(() => { const e = $('clk'); if (e) e.textContent = nowHM(); }, 5000);
setInterval(() => { if (document.visibilityState !== 'visible' || $('dlg').open || HBUSY) return; if (KIO.on) kioLoad(); else if (ME.on) meLoad(); }, 3e5);
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible' || $('dlg').open || HBUSY) return; if (KIO.on) kioLoad(); else if (ME.on && HR[ST.prop]) meLoad(); });
/** First screen of this device. */
function start() { if (!OURS) { $('root').innerHTML = `<div class="boot"><p>${t('badTop')}</p></div>`; return; } if (HOST) window.top.postMessage('davoni:ready', '*'); const k = LS.get('ktok', null), s = LS.get('stok', null); if (k && k.t) return kioIn(k.t, k.p); if (s && s.t) return meIn(s.t, s.id, s.p); if (GS) Sync.boot(); else { render(); hrWarm(); finWarm(); } }

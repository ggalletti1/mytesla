/* core: helpers, data load */
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const day = s => { if (!s) return '—'; const [y, m, d] = s.split('-').map(Number); return `${MON[m - 1]} ${d}`; };
const usd = (v, dp = 0) => v == null ? '—' : (v < 0 ? '−' : '') + '$' + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});
const num = (v, dp = 0) => v == null ? '—' : Number(v).toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});
const row = (k, v, cls = '') => `<div class="row ${cls}"><span>${esc(k)}</span><b>${v}</b></div>`;
const card = (title, body) => `<h2>${esc(title)}</h2>${body}`;
async function loadStats() {
  const r = await fetch('data/stats.json?nc=' + Date.now(), {cache: 'no-store'});
  if (!r.ok) throw new Error('stats ' + r.status);
  return r.json();
}

// Static validation for the scenario bank. Run: node tests/validate.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../scenarios.js', import.meta.url), 'utf8'), ctx);
const S = ctx.window.JKD_SCENARIOS, SRC = ctx.window.JKD_SOURCES;
const issues = [];
if (S.length !== 24) issues.push('scenario count ' + S.length);
const scam = S.filter(s => s.type === 'scam').length;
const safe = S.filter(s => s.type === 'safe').length;
if (scam !== 16 || safe !== 8) issues.push(`mix ${scam}/${safe}`);
if (new Set(S.map(s => s.id)).size !== S.length) issues.push('duplicate ids');
for (const s of S) {
  if (!SRC[s.source]) issues.push(s.id + ' missing source');
  if (s.chips.length !== 6) issues.push(s.id + ' chip count');
  const signs = s.chips.filter(c => c.sign).length;
  if (s.type === 'scam' && signs !== 3) issues.push(s.id + ' sign count ' + signs);
  if (s.type === 'safe' && signs !== 0) issues.push(s.id + ' safe sign count ' + signs);
  if (s.responses.map(r => r.points).sort().join(',') !== '0,1,3') issues.push(s.id + ' response points');
  for (const lang of ['id', 'en']) {
    const lens = s.responses.map(r => r[lang].length);
    if (Math.max(...lens) / Math.min(...lens) > 1.45) issues.push(s.id + ' ' + lang + ' response lengths ' + lens);
  }
}
console.log(JSON.stringify({ total: S.length, scam, safe, sources: Object.keys(SRC).length, issues }, null, 2));
process.exit(issues.length ? 1 : 0);

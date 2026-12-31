/* LE CARRÉ À VISER : une adresse devient des cases, lues par l'appareil photo de n'importe quel téléphone (norme ISO 18004, octets, correction M, versions 1 à 13).
   qr9(texte) rend un dessin SVG. Aucun service du dehors : l'adresse de paiement ne sort pas d'ici. */
'use strict';
const qr9 = (() => {
  const EC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22], BL = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9], X = [], L = []; { let x = 1; for (let i = 0; i < 255; i++) { X[i] = x; L[x] = i; x <<= 1; if (x & 256) x ^= 285 } }
  const fois = (a, b) => a && b ? X[(L[a] + L[b]) % 255] : 0;
  /** les octets de correction d'un bloc */
  const reste = (d, n) => { let g = [1]; for (let i = 0; i < n; i++) { const h = Array(g.length + 1).fill(0); g.forEach((c, j) => { h[j] ^= c; h[j + 1] ^= fois(c, X[i]) }); g = h } const r = [...d, ...Array(n).fill(0)]; for (let i = 0; i < d.length; i++) { const c = r[i]; if (c) g.forEach((v, j) => { r[i + j] ^= fois(v, c) }) } return r.slice(d.length) };
  const coins = v => { if (v < 2) return []; const n = Math.floor(v / 7) + 2, t = 4 * v + 17, pas = Math.ceil((t - 13) / (2 * n - 2)) * 2, r = [6]; for (let p = t - 7; r.length < n; p -= pas) r.splice(1, 0, p); return r };
  const place = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36 } return r >> 3 };
  const MASQUE = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  function cases(texte) {
    const o = [...new TextEncoder().encode(texte)]; let v = 1; while (v < 14 && o.length > place(v) - EC[v - 1] * BL[v - 1] - (v > 9 ? 3 : 2)) v++; if (v > 13) throw new Error('trop long');
    const bits = [], met = (n, k) => { for (let i = k - 1; i >= 0; i--) bits.push(n >> i & 1) }, cap = place(v) - EC[v - 1] * BL[v - 1]; met(4, 4); met(o.length, v > 9 ? 16 : 8); o.forEach(b => met(b, 8)); met(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const d = []; for (let i = 0; i < bits.length; i += 8) d.push(bits.slice(i, i + 8).reduce((a, b) => a << 1 | b, 0)); for (let p = 236; d.length < cap; p ^= 253) d.push(p);
    /* les blocs, puis leurs octets entremêlés */
    const nb = BL[v - 1], ec = EC[v - 1], tot = place(v), court = nb - tot % nb, lg = Math.floor(tot / nb) - ec, B = []; for (let i = 0, k = 0; i < nb; i++) { const s = d.slice(k, k += lg + (i < court ? 0 : 1)); B.push([s, reste(s, ec)]) }
    const S = []; for (let i = 0; i <= lg; i++) B.forEach(([s]) => i < s.length && S.push(s[i])); for (let i = 0; i < ec; i++) B.forEach(([, e]) => S.push(e[i]));
    const t = 4 * v + 17, G = Array.from({ length: t }, () => Array(t).fill(0)), F = Array.from({ length: t }, () => Array(t).fill(0)), pose = (x, y, n) => { if (x >= 0 && y >= 0 && x < t && y < t) { G[y][x] = n ? 1 : 0; F[y][x] = 1 } };
    for (let i = 0; i < t; i++) { pose(6, i, i % 2 === 0); pose(i, 6, i % 2 === 0) }
    for (const [cx, cy] of [[3, 3], [t - 4, 3], [3, t - 4]]) for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++) { const m = Math.max(Math.abs(x), Math.abs(y)); pose(cx + x, cy + y, m !== 2 && m !== 4) }
    const C = coins(v), z = C.length - 1; C.forEach((cx, i) => C.forEach((cy, j) => { if (i === 0 && j === 0 || i === 0 && j === z || i === z && j === 0) return; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) pose(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1) }));
    const forme = m => { let r = m; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 1335; const b = (m << 10 | r) ^ 21522, q = i => b >> i & 1; for (let i = 0; i < 6; i++) pose(8, i, q(i)); pose(8, 7, q(6)); pose(8, 8, q(7)); pose(7, 8, q(8)); for (let i = 9; i < 15; i++) pose(14 - i, 8, q(i)); for (let i = 0; i < 8; i++) pose(t - 1 - i, 8, q(i)); for (let i = 8; i < 15; i++) pose(8, t - 15 + i, q(i)); pose(8, t - 8, 1) };
    forme(0); if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 7973; const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = t - 11 + i % 3, c = Math.floor(i / 3), n = b >> i & 1; pose(a, c, n); pose(c, a, n) } }
    let k = 0; for (let x = t - 1; x > 0; x -= 2) { if (x === 6) x = 5; for (let i = 0; i < t; i++) for (let j = 0; j < 2; j++) { const X1 = x - j, y = (x + 1 & 2) === 0 ? t - 1 - i : i; if (!F[y][X1] && k < S.length * 8) { G[y][X1] = S[k >> 3] >> 7 - (k & 7) & 1; k++ } } }
    /* le masque qui laisse le moins de grandes plages */
    const peine = M => { let p = 0; for (const lire of [(a, b) => M[a][b], (a, b) => M[b][a]]) for (let a = 0; a < t; a++) { let n = 0, av = -1, s = ''; for (let b = 0; b < t; b++) { const c = lire(a, b); s += c; if (c === av) { n++; if (n === 5) p += 3; else if (n > 5) p++ } else { av = c; n = 1 } } for (let i = 0; i < t - 10; i++) { const w = s.substr(i, 11); if (w === '10111010000' || w === '00001011101') p += 40 } }
      let noir = 0; for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { noir += M[y][x]; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) p += 3 } return p + Math.floor(Math.abs(noir * 20 - t * t * 10) / (t * t)) * 10 };
    let best = null; for (let m = 0; m < 8; m++) { forme(m); const M = G.map((r, y) => r.map((c, x) => F[y][x] ? c : c ^ (MASQUE[m](x, y) === 0 ? 1 : 0))), p = peine(M); if (!best || p < best[0]) best = [p, M] } return best[1];
  }
  /** m : la marge blanche, sans elle un téléphone ne lit rien */
  const dessin = (texte, m = 3) => { const M = cases(texte), t = M.length; let d = ''; M.forEach((r, y) => { for (let x = 0; x < t; x++) if (r[x]) { let n = 1; while (r[x + n]) n++; d += `M${x + m} ${y + m}h${n}v1h-${n}z`; x += n } }); return `<svg class="qr9" viewBox="0 0 ${t + 2 * m} ${t + 2 * m}" shape-rendering="crispEdges" role="img" aria-label="Code à viser avec un téléphone"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#102629"/></svg>` };
  dessin.cases = cases; return dessin;
})();

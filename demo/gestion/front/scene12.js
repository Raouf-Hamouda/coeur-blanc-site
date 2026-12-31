/* LA PHOTO D'UNE RECETTE : la photo de la boutique dans le cœur de la marque, posé sur la couleur du fromage, avec son épaisseur. Tout est dessiné ici, sans rien demander dehors.
   scene12({ c, im, x, y, z }, 'l' | 'p' | 'r' | 'v') rend un canvas : l = la grande (ordinateur), p = le téléphone, r = l'assiette ronde, v = la photo seule, en hauteur. */
'use strict';
const ton12 = (h, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))).toString(16).padStart(2, '0') }).join('');
const nuit12 = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 < 128 };
const CADRE12 = { l: [2880, 1500, 60, 170, 1120], p: [1920, 2160, 40, 470, 800], r: [900, 900], v: [1200, 1500] };
/** la photo couvre un cadre ; x et y (0 à 1) disent où elle se pose, z de combien elle grandit */
function couvre12(g, im, X, Y, W, H, D) { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, e = Math.max(W / w, H / h) * (D.z || 1), a = w * e, b = h * e; g.imageSmoothingQuality = 'high'; g.drawImage(im, X + (W - a) * (D.x ?? .5), Y + (H - b) * (D.y ?? .5), a, b) }
function scene12(D, sorte, k = 1) {
  const [W, H, hx, hy, hw] = CADRE12[sorte], v = document.createElement('canvas'); v.width = Math.round(W * k); v.height = Math.round(H * k); const g = v.getContext('2d'); g.scale(k, k); g.imageSmoothingQuality = 'high';
  if (sorte === 'v') { couvre12(g, D.im, 0, 0, W, H, D); return v }
  if (sorte === 'r') { g.save(); g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 2, 0, 7); g.clip(); couvre12(g, D.im, 0, 0, W, H, D); g.restore(); return v }
  const L = MARQUE.logo, e = hw / 794, tout = new Path2D(L.tout), blanc = new Path2D(L.coeur), bord = new Path2D(L.croute), pose = (dx = 0, dy = 0) => g.setTransform(e * k, 0, 0, e * k, (hx - 83 * e + dx) * k, (hy - 141 * e + dy) * k);
  const F = g.createLinearGradient(0, 0, W, 0); F.addColorStop(0, ton12(D.c, .07)); F.addColorStop(.55, ton12(D.c, -.04)); F.addColorStop(1, ton12(D.c, -.04)); g.fillStyle = F; g.fillRect(0, 0, W, H);
  /* la lumière vient d'en haut à gauche, comme sur les autres photos */
  const cx = hx + hw * .5, cy = hy + hw * .5, R = g.createRadialGradient(cx - hw * .2, cy - hw * .1, hw * .1, cx, cy, hw * 1.05); R.addColorStop(0, 'rgba(255,255,255,.17)'); R.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = R; g.fillRect(0, Math.max(0, cy - hw * 1.05), W, hw * 2.1);
  /* aucune ombre dessinée : une ombre inventée se voit toujours */
  /* l'épaisseur : la tranche turquoise recule vers le haut et la gauche */
  const E = hw * .052, bl = nuit12(D.c) ? '#D8A91F' : '#5A9296'; for (let i = 24; i > 0; i--) { pose(-E * .55 * i / 24, -E * i / 24); g.fillStyle = ton12(bl, i > 12 ? .16 : .04 * (i - 6) / 6); g.fill(bord) }
  g.save(); pose(); g.clip(tout); g.setTransform(k, 0, 0, k, 0, 0); const h2 = hw * 822 / 794; couvre12(g, D.im, hx, hy, hw, h2, D);
  g.restore();
  pose(); g.fillStyle = bl; g.fill(bord); g.fillStyle = '#FBF8F1'; g.fill(blanc); const G = g.createLinearGradient(83, 141, 700, 900); G.addColorStop(0, 'rgba(255,255,255,0)'); G.addColorStop(1, 'rgba(120,104,84,.20)'); g.fillStyle = G; g.fill(blanc); g.setTransform(1, 0, 0, 1, 0, 0); return v;
}

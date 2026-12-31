/* L'HISTORIQUE : un jour, puis une ligne par chose. Dix changements du même prix font une ligne : la première valeur, la dernière, et combien de fois. */
'use strict';
const FH = { quoi: 'tout', qui: '' }, SUJETS = [['tout', 'Tout'], ['ventes', 'Commandes'], ['tournees', 'Tournées'], ['prix', 'Prix'], ['boutique', 'Boutique'], ['clients', 'Clients'], ['papiers', 'Factures'], ['site', 'Le site'], ['equipe', 'Équipe']];
const lisV = s => { try { return JSON.parse(s) } catch (e) { return s === '' ? null : s } };
/** de quoi parle une ligne : [famille, clé de groupe, signe ou image, nom, lien, champ] */
function sujetJ(j) {
  if (j.sujet === 'commande') return ['ventes', 'c' + j.ref, () => mk('orders'), [j.nom || 'Commande', j.numero && H('small', { class: 'num' }, j.numero)], 'commandes/' + j.ref, j.quoi];
  if (j.sujet === 'client') return ['clients', 'p' + j.ref, () => petit(j.nom), j.nom || 'Client', 'clients/' + j.ref, j.quoi];
  if (j.sujet === 'tournee') { const [d, z] = j.ref.split('/'); return ['tournees', 't' + j.ref, () => mk('delivery'), [`Tournée ${zonId(z)?.n || z}`, H('small', {}, jourMots(d, 0))], 'tournees/' + j.ref, j.quoi] }
  if (j.sujet === 'site') return ['site', 'site', () => mk('site'), 'Le site', 'site', j.quoi];
  if (j.sujet === 'papier') return ['papiers', 'f' + (j.ref || j.id), () => mk('files'), j.ref ? 'Devis et factures' : 'Mes papiers', 'papiers' + (j.ref ? '/' + j.ref : ''), j.quoi];
  if (j.sujet === 'paiement') return ['boutique', 'pay' + j.id, () => mk('pay'), 'Paiement', 'paiement', ''];
  if (j.sujet === 'equipe') return ['equipe', 'e' + j.id, () => mk('team'), j.quoi, S.moi.chef ? 'equipe' : '', ''];
  const [k, c = ''] = j.ref.split(/\.(.*)/s), pack = k.startsWith('pack_') && k.slice(5), prix = /^(p\d*|l\d+|u|ta)$/.test(c) || k === 'objets';
  return [prix && k !== 'livraison' ? 'prix' : 'boutique', k + '.' + c, () => F[k] ? vig(k, 'mini1') : pack ? vigP(pack, 'mini1') : mk({ plateau: 'plateau', objets: 'packs', livraison: 'region', maison: 'places' }[k] || 'settings'), sujetDe(k), F[k] ? 'fromages/' + k : pack ? 'packs/' + pack : { plateau: 'plateau', objets: 'plateau', livraison: 'livraison', maison: 'horaires' }[k] || '', c];
}
/** la valeur d'avant et celle d'après, telles qu'on les lit. Les régions : ce que cette personne a changé, ni plus ni moins, même si une autre a réglé autre chose entre-temps */
const LISTE9 = /^livraison\.(zones|x)$/, avantApres = (g, j = { ...g.der, avant: g.prem.avant }) => { if (LISTE9.test(j.ref) && !g.L.every((x, i) => !i || g.L[i - 1].avant === x.apres)) return ['', [...g.L].reverse().map(x => geste(x).replace('Livraison : ', '')).join(' ; ')]; const t = geste(j), i = t.indexOf(' : '); if (LISTE9.test(j.ref)) return ['', t.slice(i + 3)]; const [a, b] = t.slice(i + 3).split(' → '); return [t.slice(0, i).replace(sujetDe(j.ref.split('.')[0]) + ', ', ''), a, b] };
/** les lignes d'un jour, ramassées. Une commande ou un client : une ligne, quelle que soit la main. Un même réglage : une ligne ; revenu à son point de départ, il ne se montre pas */
function ramasse(L) {
  const G = [], lots = {}; for (const j of L) if (j.sujet === 'regle') (lots[j.le + '|' + j.qui] ||= []).push(j); const vus = new Set();
  for (const j of L) { if (vus.has(j.id)) continue; const [fam, k, sg, nom, lien, c] = sujetJ(j), lot = j.sujet === 'regle' ? lots[j.le + '|' + j.qui] : null, ks = lot ? new Set(lot.map(x => x.ref.split('.')[0])) : null;
    if (ks && ks.size > 2) { lot.forEach(x => vus.add(x.id)); G.push({ fam, lot, ks: [...ks], qui: j.qui, le: j.le, der: j }); continue }
    if (lot && ks.size === 1 && lot.length > 1 && /^pack_/.test([...ks][0]) && !lot.some(x => vus.has(x.id))) { lot.forEach(x => vus.add(x.id)); G.push({ fam: 'boutique', lot, ks: [...ks], pack: [...ks][0].slice(5), sg, nom, lien, qui: j.qui, le: j.le, der: j }); continue }
    const g = G.find(x => !x.lot && x.k === k && (j.sujet !== 'regle' || x.qui === j.qui)); if (g) { g.L.push(j); g.prem = j; g.qui ||= j.qui } else G.push({ fam, k, sg, nom, lien, c, qui: j.qui, le: j.le, der: j, prem: j, L: [j] }) }
  return G.filter(g => { if (g.lot || g.L[0].sujet !== 'regle') return true; const [, a, b] = avantApres(g), x = lisV(g.prem.avant), y = lisV(g.der.apres); if ((x ?? '') === (y ?? '')) return false; return b === undefined ? J(lisV(g.prem.avant)) !== J(lisV(g.der.apres)) : a !== b });
}
/** ce qui a changé, en peu de mots : la valeur d'avant barrée, la nouvelle en noir */
function direG(g) {
  if (g.pack) { const c = [...new Set(g.lot.map(x => x.ref.split('.')[1]))], neuf = c.includes('n') && c.includes('l') && !C.PACKS[g.pack] && g.lot.every(x => x.avant === '' || x.avant === 'null'); return H('span', { class: 'q1' }, neuf ? 'nouveau pack' : grand([...new Set(c.filter(x => !['pl', 'im', 'o'].includes(x) || c.every(y => ['pl', 'im', 'o'].includes(y))).map(x => /^l\d/.test(x) ? 'prix des produits' : NOMC[x] || x))].join(', ')).toLowerCase() + ' changés') }
  if (g.lot) return H('span', { class: 'q1' }, `${s1(g.lot.length, '1 prix changé', '% prix changés')} d’un coup`);
  if (g.L[0].sujet === 'regle') { const [w, a, b] = avantApres(g); return [H('span', { class: 'q1' }, w), b === undefined ? H('b', {}, a) : [H('s', {}, a), H('i', {}, '→'), H('b', {}, b)]] }
  if (g.fam === 'ventes') { const E = [...g.L].reverse(), et = E.filter(j => j.quoi === 'État'), w = E.find(j => /^(Reçue|Écrite)/.test(j.quoi)), pa = E.filter(j => j.quoi === 'Passage').at(-1), seul = j => /^(Changée|Rouverte|Départ)/.test(j.quoi), seuls = [...new Set(E.filter(seul).map(j => j.quoi.toLowerCase()))], argent9 = [...new Set(E.filter(j => DITP9.test(j.quoi)).map(j => geste(j)))], autres = E.filter(j => j !== w && j.quoi !== 'État' && j.quoi !== 'Passage' && !seul(j) && !DITP9.test(j.quoi)).map(j => j.quoi === 'Encaissé' ? 'montant encaissé' : j.quoi.toLowerCase()); return [pa?.apres === 'absent' && H('span', { class: 'st off bad9' }, 'Absent'), et.length > 0 && H('span', { class: 'st ' + (ETAT[et.at(-1).apres]?.[1] || '') }, ETAT[et.at(-1).apres]?.[0] || et.at(-1).apres), w && H('span', { class: 'q1' }, w.quoi.toLowerCase()), seuls.length > 0 && H('span', { class: 'q1' }, seuls.join(', ')), argent9.length > 0 && H('span', { class: 'q1' }, argent9.join(' ; ')), autres.length > 0 && H('span', { class: 'q1' }, [...new Set(autres)].join(', ') + (autres.length > 1 ? ' changés' : ' changé'))] }
  if (g.fam === 'tournees') return H('span', { class: 'q1' }, [...g.L].reverse().map(j => j.quoi === 'Livreur' ? j.apres ? `livreur ${j.apres}` : 'sans livreur' : j.quoi === 'Finie' ? `terminée, ${j.apres}` : j.quoi.toLowerCase()).filter((m, i, M) => M.lastIndexOf(m) === i).join(' ; '));
  if (g.fam === 'clients') return H('span', { class: 'q1' }, [...new Set(g.L.map(j => j.quoi.toLowerCase()))].join(', ')); return '';
}
/** refaire à l'envers, sur la liste Z d'aujourd'hui, ce qui était allé de av à ap. Le reste n'y bouge pas, et un endroit passé depuis dans une autre région y reste */
function defaitZ(Z, ap, av) {
  const { z, l } = diffZ(ap, av), Z0 = Z; Z = neuf9(Z);
  for (const [id, d] of Object.entries(z)) { let n = Z.findIndex(x => x.id === id); if (!d) { if (n >= 0) Z.splice(n, 1); continue } if (n < 0) { if (!d.neuve) continue; n = Math.min(d.r, Z.length); Z.splice(n, 0, { id, n: '', v: [], j: [], p: null, g: null, m: null, ok: true, c: 0 }) } const x = Z[n]; for (const c of CZ9) if (c in d) x[c] = d[c]; x.j = SEM9.filter(i => d.j?.[i] ?? x.j.includes(i)) }
  for (const [g, id] of Object.entries(l)) { const x = Z.find(x => x.id === id); if (ouZ9(Z0, g) !== ouZ9(ap, g) || (id && !x)) continue; for (const y of Z) y.v = y.v.filter(v => v !== g); x?.v.push(g) } return Z;
}
const defaitX = (X, ap, av) => diffX(ap, av).reduce((L, e) => [...L.filter(y => cleX(y) !== cleX(e)), ...(e.ok === null || !zonId(e.z) ? [] : [e])], X);
async function remet(g) {
  if (!g.lot && LISTE9.test(g.k)) {   // les régions et les exceptions : on défait ce que cette ligne a changé, du dernier geste au premier
    const zo = g.c === 'zones', D = C.DEPART.livraison.zones, L = g.L.map(j => [lisV(j.apres), lisV(j.avant)]); if (L.flat().some(v => typeof v === 'string')) return dis('Cette ligne est trop ancienne pour revenir en arrière');
    if (await metL(({ zones, x }) => { for (const [ap, av] of L) zo ? zones = defaitZ(zones, ap || D, av || D) : x = defaitX(x, ap || [], av || []); return zo ? { zones } : { x } }, `Livraison : ${zo ? 'régions' : 'passages'} comme avant`)) encore(); return;
  }
  if (g.lot) { const l = {}; for (const j of g.lot) { const [k, c] = j.ref.split(/\.(.*)/s); (l[k] ||= {})[c] = lisV(j.avant) } try { await regles(l); dis('C’est remis comme avant'); encore() } catch (e) { rate(e) } return }
  const [k, c] = g.k.split(/\.(.*)/s); if (await change(k, { [c]: lisV(g.prem.avant) }, `${sujetDe(k)} : comme avant`)) encore();
}
const ligneH = (g, jour) => {
  const ouvre = H('div', { class: 'dedans1', hidden: true }), l = g.lot || g.L, n = l.length, h = j => aUTC(j.le).toLocaleTimeString(FR, { hour: '2-digit', minute: '2-digit' });
  const plus = x => { const v = ouvre.hidden; ouvre.hidden = !v; x.currentTarget.setAttribute('aria-expanded', String(v)); if (v && !ouvre.firstChild) ouvre.append(...l.slice(0, 80).map(j => H('div', { class: 'hl2' }, H('span', { class: 'when num' }, h(j)), H('span', {}, geste(j))))) };
  const e = H('div', { class: 'hl1' + (jour ? ' j1' : '') }, H('h3', {}, jour || ''), H('span', { class: 'when num' }, h(g.der)), g.lot && !g.pack ? mk('codes') : g.sg(), H('p', {}, g.lot && !g.pack ? H('b', { class: 'n2' }, s1(g.ks.length, '1 fromage', '% fromages')) : H(g.lien ? 'a' : 'b', g.lien ? { href: '#/' + g.lien, class: 'n2' } : { class: 'n2' }, typeof g.nom === 'string' ? g.nom : g.nom.map(x => x?.cloneNode ? x.cloneNode(true) : x)), H('span', { class: 'd2' }, direG(g))), n > 1 ? H('button', { type: 'button', class: 'fois1 num', 'aria-expanded': 'false', title: 'Voir chaque changement', onclick: plus }, n + NB + 'fois', ic('down')) : H('span'), H('span', { class: 'qui1', title: g.qui || 'Le site' }, g.qui ? petit(g.qui) : ic('world')), (g.lot || g.L[0].sujet === 'regle') ? act('undo', 'Remettre comme avant', () => remet(g), 'lt') : H('span'));
  return H('div', { class: 'hg1' }, e, ouvre);
};
V.historique = async () => {
  const me = tour, r = await api('journal'); if (me !== tour) return; let rows = r.rows, fini = rows.length < 600; const box = H('div', { class: 'histo1' }), haut = H('div', { class: 'bar2' }), courtJ = k => { const n = loin(k); return n === 0 ? 'Aujourd’hui' : n === -1 ? 'Hier' : midi(k).toLocaleDateString(FR, { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '') };
  const trace = () => {
    const qui = [...new Set(rows.map(j => j.qui))], L = rows.filter(j => (FH.quoi === 'tout' || sujetJ(j)[0] === FH.quoi) && (FH.qui === '' || (j.qui || 'Le site') === FH.qui)), jours = []; for (const j of L) { const k = cle(aUTC(j.le)); if (jours.at(-1)?.[0] !== k) jours.push([k, []]); jours.at(-1)[1].push(j) }
    const a = seg(SUJETS.filter(([k]) => k === 'tout' || rows.some(j => sujetJ(j)[0] === k)), FH.quoi, v => { FH.quoi = v; trace() }, 'Quoi'); remplit(haut, a, qui.length > 1 && liste1([['', 'Tout le monde'], ...qui.map(q => [q || 'Le site', q || 'Le site'])], FH.qui, v => { FH.qui = v; trace() }, { class: 'pick push', 'aria-label': 'Qui' }));
    const G = jours.map(([k, l]) => [k, ramasse(l)]).filter(x => x[1].length); remplit(box, G.length ? G.map(([k, l]) => H('section', {}, l.map((g, i) => ligneH(g, i ? '' : grand(courtJ(k)))))) : vide('history', FH.quoi === 'tout' ? 'Rien encore' : 'Rien ici'), !fini && H('div', { class: 'row', style: 'justify-content:center;padding:18px 0' }, btn('Plus ancien', 'down', async e => { e.currentTarget.classList.add('busy'); const n = await api('journal?avant=' + rows.at(-1).id); rows = rows.concat(n.rows); fini = n.rows.length < 600; trace() })));
  };
  pose(barre('history', 'Historique'), haut, box); trace();
};

/* LA PAGE OU L'ON PAIE : un seul envoi par geste, et la page change d'elle-meme quand quelqu'un vient de payer */
'use strict';
(() => {
  const F = [...document.querySelectorAll('form')], rend = () => { document.body.classList.remove('att'); document.querySelectorAll('.vo.la').forEach(e => e.classList.remove('la')) };
  let part = 0;
  for (const f of F) f.addEventListener('submit', e => { if (part) return e.preventDefault(); part = 1; document.body.classList.add('att'); e.submitter?.classList.add('la') });
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); part = 0; rend() });
  /* « il reste a payer » : on regarde de temps en temps si c'est fait, par exemple depuis un autre telephone */
  if (!document.body.classList.contains('attend')) return;
  /* sur un ordinateur, un code a viser : on paie depuis son telephone, et cette page le voit */
  const Q = document.querySelector('.qr'); if (Q && matchMedia('(min-width:761px) and (min-aspect-ratio:1/1)').matches) try { Q.firstChild.innerHTML = qr9(Q.dataset.u); Q.hidden = false } catch (e) {}
  const ou = location.pathname.replace(/^(.*\/r\/[a-f0-9]{32}).*$/, '$1'); let n = 0, t;
  const voit = async () => { clearTimeout(t); if (document.hidden || part || n > 240) return; n++; try { const r = await fetch(ou + '?json=1', { cache: 'no-store', credentials: 'omit' }), j = await r.json(); if (j.ok && j.ou !== 'attend') return location.replace(ou) } catch (e) {} t = setTimeout(voit, n < 40 ? 5000 : 15000) };
  t = setTimeout(voit, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) voit() });
})();

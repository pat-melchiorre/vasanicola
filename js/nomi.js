/* ===================== CHE PIANTA È? =====================
   Si vede la pianta e si dice come si chiama: prima scegliendo fra quattro nomi, poi, dopo NAME_TYPE_AFTER
   risposte giuste su quella pianta, scrivendolo. Le domande non sono scritte a mano: si aggiungono a ogni lezione.
   Stato salvato: S.named = { pianta: quante volte l'hai riconosciuta }. */
const NAME_TYPE_AFTER = 2;
const namedOf = p => (S.named || {})[p] || 0;
const countName = p => { (S.named = S.named || {})[p] = namedOf(p) + 1; };
const mustType = it => namedOf(it.a) >= NAME_TYPE_AFTER;

// Quattro nomi: quello giusto più tre, presi prima fra le piante della casella e poi fra quelle già scoperte
function nameOptions(p, near){
  const ok = x => x !== p && (!isRare(x) || S.discovered.includes(x));
  const wrong = [...new Set([...shuffle(near), ...shuffle(S.discovered), ...shuffle(Object.keys(PLANTS))])].filter(ok).slice(0, 3);
  return shuffle([p, ...wrong]);
}
const nameItem = (p, near) => ({ t:"name", key:"name:" + p, q:`Che pianta è quella ${FLORA[p]?.support ? "sul legno" : "nel vaso"}?`, plant:p, a:p, o:nameOptions(p, near), why:PLANT_HINT[p] });

// Aggiunge le domande sul nome a una lezione: due dove le domande sono poche (ripasso di zona, lezioni corte,
// caselle con un mazzo piccolo), una altrove. Solo piante già incontrate, mai prima che la lezione le presenti.
function addNames(step, items){
  const pool = [...new Set(nodesOf(step).flatMap(writtenOf).map(x => x.plant).filter(p => p && PLANTS[p]))];
  const here = p => items.findIndex(x => x.plant === p);
  const few = step.icon === "star" || items.length <= 4 || writtenOf(step).length <= 24;
  // prima le piante che hai riconosciuto meno volte
  const picks = shuffle(pool.filter(p => S.discovered.includes(p) || here(p) >= 0)).sort((a, b) => namedOf(a) - namedOf(b)).slice(0, few ? 2 : 1);
  const out = items.slice();
  picks.forEach(p => {
    const first = out.findIndex(x => x.plant === p), from = Math.min(out.length, first < 0 ? 1 : first + 2);
    out.splice(from + Math.floor(Math.random() * (out.length - from + 1)), 0, nameItem(p, pool));
  });
  return out;
}

// Il confronto ignora maiuscole, accenti, apostrofi, spazi e l'articolo; nei nomi lunghi perdona una lettera
const plainName = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^\s*(il |lo |la |l['’]|un |uno |una |un['’])/, "").replace(/[^a-z]/g, "");
function oneOff(a, b){
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const rest = (x, y) => a.slice(i + x) === b.slice(i + y);
  return rest(1, 1) || rest(1, 0) || rest(0, 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && rest(2, 2));
}
// "esatto", "quasi" (un refuso) oppure "" se è un altro nome
function matchName(typed, p){
  const P = PLANTS[p], t = plainName(typed);
  const names = [P.name, P.name.replace(/\s*\(.*\)/, ""), P.sci || "", ...(PLANT_FORMS[p] || []).filter(f => !f.endsWith("*"))].map(plainName).filter(Boolean);
  if (names.includes(t)) return "esatto";
  return names.some(n => n.length >= 6 && oneOff(t, n)) ? "quasi" : "";
}

EXTYPES.name = { kind:"Come si chiama?",
  q: it => esc(it.q),
  body: it => mustType(it)
    ? `<form class="nameform" autocomplete="off"><input class="field" id="nameIn" aria-label="Nome della pianta" placeholder="Scrivi il nome" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="40"></form>`
    : `<div class="chips">${it.o.map(p => `<button class="opt" data-k="${p}" aria-pressed="false">${esc(PLANTS[p].name)}</button>`).join("")}</div>`,
  // solo quando si scrive: la scelta fra quattro funziona come le altre domande a risposta secca
  setup: (it, check) => {
    const inp = document.getElementById("nameIn"); if (!inp) return false;
    inp.oninput = () => { check.disabled = !inp.value.trim(); };
    inp.closest("form").onsubmit = e => { e.preventDefault(); if (!check.disabled) check.onclick(); };
    check.onclick = () => {
      const m = matchName(inp.value, it.a), name = PLANTS[it.a].name;
      inp.blur(); inp.disabled = true; check.disabled = true; inp.classList.add(m ? "ok" : "ko");
      feedback(!!m, m === "quasi" ? `Si scrive ${name}. ${it.why}` : it.why, it.plant);
    };
    return true;
  } };

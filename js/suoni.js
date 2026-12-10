/* =====================================================================
   Suoni. Tutto sintetizzato al volo con Web Audio: nessun file da scaricare.
   Tavolozza "cozy": kalimba morbida (sinusoide + un armonico che si spegne presto),
   tonfi di legno e coccio, fruscii di terra e foglie, un filo di riverbero da stanza.
   Uso: sfx("ok"), sfx("ok", { streak: 3 }), ambience({ area, weather, night }), ambience(null).
   ===================================================================== */
const SND = (() => {
  let ctx = null, out = null, verb = null, noiseBuf = null;
  // Niente interruttore per ora: chi non vuole i suoni mette il telefono in silenzioso (vedi audioSession più sotto).
  // Quando ci sarà la sezione Impostazioni, il controllo tornerà qui.
  const isOn = () => true;

  // Il browser fa partire l'audio solo dopo un gesto dell'utente: il contesto nasce al primo tocco
  function init(){
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    // "ambient" su Safari: rispetta il tasto silenzioso dell'iPhone e non interrompe la musica dell'utente
    try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch (e) {}
    ctx = new AC();
    // Catena finale: tutto passa da un passa-basso morbido (niente frequenze taglienti) e da un compressore leggero
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = .005; comp.release.value = .2;
    const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 7000; tone.Q.value = .4;
    out = ctx.createGain(); out.gain.value = .55;
    out.connect(tone); tone.connect(comp); comp.connect(ctx.destination);
    // Riverbero da stanza piccola: rumore che si spegne in 1,4 s, ascoltato attraverso un convolutore
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 1.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    verb.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = .22; verb.connect(wet); wet.connect(out);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return ctx;
  }
  // Sblocco dell'audio su iPhone. Safari accende l'audio solo dentro un gesto "vero": touchend, click o tasto.
  // pointerdown e touchstart non bastano (era il motivo per cui su iPhone non si sentiva niente).
  // Al primo gesto valido si fa partire un suono muto di un campione: da lì in poi l'audio resta sbloccato.
  // Si riprova a ogni gesto, perché iOS sospende l'audio quando l'app va in background o arriva una chiamata.
  let unlocked = false;
  function unlock(){
    if (!init()) return;
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    if (!unlocked) { const b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(0); unlocked = true; }
  }
  ["touchend", "click", "keydown"].forEach(ev => addEventListener(ev, unlock, { capture: true, passive: true }));

  // Uscita di una voce: volume, posizione destra/sinistra, quanto va nel riverbero
  function bus(gain = 1, pan = 0, rev = .5){
    const g = ctx.createGain(); g.gain.value = gain;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; g.connect(p); p.connect(out); } else g.connect(out);
    if (rev) { const s = ctx.createGain(); s.gain.value = rev; g.connect(s); s.connect(verb); }
    return g;
  }
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);   // nota MIDI → frequenza

  // Kalimba: fondamentale lunga + armonico a ×4 (il "tin" metallico) che dura un attimo
  function kal(note, t, { gain = .22, dur = .9, pan = 0, rev = .55 } = {}){
    const b = bus(1, pan, rev), f = hz(note);
    [[1, gain, dur], [4.02, gain * .22, dur * .18], [2, gain * .12, dur * .4]].forEach(([m, g0, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f * m;
      env(g, t, .004, g0, d); o.connect(g); g.connect(b); o.start(t); o.stop(t + d + .05); });
  }
  // Tonfo: sinusoide che scende di tono (il corpo) + un soffio di rumore filtrato (l'impatto)
  function thump(t, { f0 = 150, f1 = 60, dur = .2, gain = .45, click = .12, clickF = 1600, lp = 500, pan = 0, rev = .25 } = {}){
    const b = bus(1, pan, rev);
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * .8);
    env(g, t, .003, gain, dur); o.connect(g); g.connect(b); o.start(t); o.stop(t + dur + .05);
    noise(t, { dur: .05, type: "lowpass", f: lp, gain: gain * .55, b });
    if (click) noise(t, { dur: .025, type: "bandpass", f: clickF, q: 2.5, gain: click, b });
  }
  // Rumore filtrato: fruscii, acqua, terra, vento
  function noise(t, { dur = .2, type = "bandpass", f = 1000, f2 = null, q = 1, gain = .1, a = .004, b = null, pan = 0, rev = .3 } = {}){
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = ctx.createGain(); env(g, t, a, gain, dur);
    src.connect(fl); fl.connect(g); g.connect(b || bus(1, pan, rev));
    src.start(t, Math.random() * 1.5); src.stop(t + a + dur + .05);
  }
  // Goccia: sinusoide breve che sale di colpo (il "plip")
  function drop(t, { f = 1400, gain = .08, pan = 0 } = {}){
    const b = bus(1, pan, .4), o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + .05);
    env(g, t, .002, gain, .07); o.connect(g); g.connect(b); o.start(t); o.stop(t + .12);
  }
  // Accordo morbido di sottofondo (per i traguardi): sinusoidi con attacco lento
  function pad(notes, t, { gain = .05, dur = 1.6 } = {}){
    const b = bus(1, 0, .7);
    notes.forEach((n, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "triangle"; o.frequency.value = hz(n); o.detune.value = (i % 2 ? 4 : -4);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .25); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(b); o.start(t); o.stop(t + dur + .05); });
  }

  // Scala pentatonica di do: qualunque combinazione suona bene, niente note stonate
  const PENTA = [0, 2, 4, 7, 9];
  const pn = (deg, base = 72) => base + PENTA[((deg % 5) + 5) % 5] + 12 * Math.floor(deg / 5);
  const R = (a, b) => a + Math.random() * (b - a);

  const SOUNDS = {
    // Risposta giusta: due note che salgono. Con le risposte di fila salgono di un gradino ogni volta (come Duolingo)
    ok: (t, o = {}) => { const s = Math.min(o.streak || 0, 6); kal(pn(2 + s), t, { gain: .2 }); kal(pn(4 + s), t + .085, { gain: .2 }); if (s >= 3) kal(pn(7 + s), t + .17, { gain: .09, dur: .6 }); },
    // Sbagliata: due note gravi e attutite che scendono. Ti dice "no" senza sgridarti
    ko: t => { [[57, 0], [53, .11]].forEach(([n, d]) => { const b = bus(1, 0, .2), o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      o.type = "triangle"; o.frequency.value = hz(n); fl.type = "lowpass"; fl.frequency.value = 700; env(g, t + d, .006, .2, .32);
      o.connect(fl); fl.connect(g); g.connect(b); o.start(t + d); o.stop(t + d + .4); }); },
    // Tocco su bottoni e opzioni: un tic di legno, appena percettibile
    tap: t => { noise(t, { dur: .018, f: 2200, q: 3, gain: .05, rev: .1 }); kal(91, t, { gain: .015, dur: .05, rev: 0 }); },
    // Scegliere una risposta (prima di verificare): un tic un po' più rotondo
    pick: t => { thump(t, { f0: 520, f1: 380, dur: .06, gain: .09, click: .03, clickF: 2600, lp: 1200, rev: .1 }); },
    // Fine lezione: arpeggio di kalimba sopra un accordo morbido
    done: t => { [0, 2, 4, 5, 7].forEach((d, i) => kal(pn(d), t + i * .09, { gain: .17, dur: 1.2, pan: (i - 2) * .15 })); pad([60, 64, 67, 72], t + .05, { gain: .045, dur: 2.2 }); },
    // Livello nuovo: come la fine lezione, più in alto e con un luccichio
    level: t => { [2, 4, 5, 7, 9, 10].forEach((d, i) => kal(pn(d), t + i * .075, { gain: .15, dur: 1.3, pan: (i - 2.5) * .15 })); pad([65, 69, 72, 76], t, { gain: .04, dur: 2.4 });
      for (let i = 0; i < 5; i++) kal(pn(12 + i), t + .5 + i * .05, { gain: .03, dur: .5, pan: R(-.6, .6) }); },
    // Annaffiare: acqua che scorre (rumore che "gorgoglia") e qualche goccia
    water: t => { noise(t, { dur: .75, f: 700, f2: 1300, q: 1.6, gain: .09, a: .08, rev: .4 });
      for (let i = 0; i < 6; i++) noise(t + .05 + i * .11, { dur: .05, f: R(900, 1600), q: 6, gain: .05 });
      [.5, .66, .78].forEach(d => drop(t + d, { f: R(1100, 1700), gain: .06, pan: R(-.3, .3) })); },
    // Troppa acqua: lo stesso scroscio, più pesante, e niente gocce allegre
    slosh: t => { noise(t, { dur: .9, f: 450, f2: 300, q: 1.2, gain: .12, a: .06 }); thump(t + .25, { f0: 120, f1: 70, dur: .25, gain: .12, click: 0, lp: 300 }); },
    // Dito nella terra: due fruscii bassi
    feel: t => { noise(t, { dur: .12, type: "lowpass", f: 700, gain: .1 }); noise(t + .14, { dur: .1, type: "lowpass", f: 600, gain: .08 }); },
    // Toccare una pianta: fruscio di foglie e una nota piccola
    leaf: t => { noise(t, { dur: .16, type: "highpass", f: 3000, gain: .035, a: .02 }); kal(pn(9, 72), t + .03, { gain: .05, dur: .4 }); },
    // Prendere in mano un vaso: un "tuk" leggero di coccio che si stacca da terra
    lift: t => { thump(t, { f0: 330, f1: 260, dur: .08, gain: .16, click: .05, clickF: 2000, lp: 900, rev: .15 }); noise(t + .02, { dur: .1, type: "highpass", f: 2500, gain: .02 }); },
    // Passare sopra un posto libero mentre trascini: un tic leggerissimo
    hover: t => { kal(pn(7), t, { gain: .04, dur: .12, rev: .2 }); },
    // Posare un vaso: "tuc" profondo come un mattone, con il coccio che tintinna e un piccolo assestamento
    place: t => { thump(t, { f0: 150, f1: 58, dur: .22, gain: .55, click: .1, clickF: 1700, lp: 420, rev: .2 });
      thump(t + .075, { f0: 120, f1: 70, dur: .1, gain: .12, click: .03, clickF: 1900, lp: 380, rev: .1 });
      noise(t + .01, { dur: .12, type: "lowpass", f: 900, gain: .05 }); },
    // Cambiare stanza: soffio d'aria, come una porta che si apre
    door: t => { noise(t, { dur: .4, f: 350, f2: 1400, q: .8, gain: .06, a: .12, rev: .5 }); },
    // Piantare: due colpetti sulla terra e un luccichio
    plant: t => { thump(t, { f0: 110, f1: 70, dur: .12, gain: .22, click: 0, lp: 350 }); thump(t + .16, { f0: 110, f1: 70, dur: .12, gain: .2, click: 0, lp: 350 });
      noise(t + .02, { dur: .25, type: "lowpass", f: 800, gain: .06 }); [4, 7, 9].forEach((d, i) => kal(pn(d), t + .38 + i * .07, { gain: .12 })); },
    // Strappare un'erbaccia: "plop" elastico e fruscio
    pull: t => { const b = bus(1, 0, .3), o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
      o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(820, t + .09); env(g, t, .004, .22, .12);
      o.connect(g); g.connect(b); o.start(t); o.stop(t + .2); noise(t, { dur: .2, type: "lowpass", f: 1000, gain: .06 }); },
    // Comprare: due note alte, come monetine
    buy: t => { kal(pn(9), t, { gain: .14 }); kal(pn(12), t + .07, { gain: .14 }); },
    // La pianta cresce o fa un passo avanti: "pop" morbido
    grow: t => { const b = bus(1, 0, .4), o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
      o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(900, t + .08); env(g, t, .003, .16, .14);
      o.connect(g); g.connect(b); o.start(t); o.stop(t + .2); kal(pn(9), t + .07, { gain: .08 }); }
  };

  function play(name, opt){
    if (!isOn() || !SOUNDS[name] || matchMedia("(prefers-reduced-motion: reduce)").matches && name === "tap") return;
    if (!init() || ctx.state === "closed") return;
    if (ctx.state !== "running") ctx.resume().catch(() => {});   // "suspended" o "interrupted" (iOS): si riprova
    try { SOUNDS[name](ctx.currentTime + .01, opt); } catch (e) {}
  }

  /* ---------- Ambiente della serra ----------
     Stanza: suoni da fuori, attutiti dal vetro (passa-basso). Balcone: gli stessi suoni, aperti.
     Pioggia → scroscio e gocce; temporale → pioggia forte e tuoni lontani; neve, nebbia, nuvole → vento leggero;
     sereno → uccellini di giorno, grilli di notte. Tutto a volume basso. */
  let amb = null;
  function ambience(cfg){
    const key = cfg && isOn() ? `${cfg.area}|${cfg.weather}|${cfg.night ? "n" : "d"}` : "";
    if (amb && amb.key === key) return;
    if (amb) { const a = amb; amb = null; a.stop(); }
    if (!key || !init()) return;
    const inside = cfg.area !== "balcone", t0 = ctx.currentTime;
    const master = ctx.createGain(); master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(1, t0 + 1.5);
    const glass = ctx.createBiquadFilter(); glass.type = "lowpass"; glass.frequency.value = inside ? 900 : 8000;
    master.connect(glass); glass.connect(out);
    const vol = inside ? .45 : 1, timers = [], nodes = [];
    const bed = (type, f, q, g) => { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      const gg = ctx.createGain(); gg.gain.value = g * vol; s.connect(fl); fl.connect(gg); gg.connect(master); s.start(); nodes.push(s); return { fl, gg }; };
    const every = (min, max, fn) => { const tick = () => { if (amb !== me) return; fn(ctx.currentTime + .05); timers.push(setTimeout(tick, R(min, max) * 1000)); }; timers.push(setTimeout(tick, R(min, max) * 500)); };
    // le voci occasionali usano bus(), che porta direttamente all'uscita: qui le facciamo passare dal "vetro"
    const voice = (g = 1, pan = 0) => { const v = ctx.createGain(); v.gain.value = g * vol; const p = ctx.createStereoPanner(); p.pan.value = pan; v.connect(p); p.connect(master); return v; };
    const w = cfg.weather;
    if (w === "pioggia" || w === "temporale") {
      bed("lowpass", 2600, .3, w === "temporale" ? .07 : .045); bed("bandpass", 5200, .8, .012);
      every(.15, .5, t => { const v = voice(1, R(-.8, .8)), o = ctx.createOscillator(), g = ctx.createGain(), f = R(1800, 3600);
        o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.6, t + .04); env(g, t, .002, .02, .05); o.connect(g); g.connect(v); o.start(t); o.stop(t + .1); });
      if (w === "temporale") every(14, 28, t => { const v = voice(1, R(-.5, .5)), s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
        const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 110; const g = ctx.createGain();
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .4); g.gain.linearRampToValueAtTime(.2, t + 1.2); g.gain.exponentialRampToValueAtTime(.001, t + 4);
        s.connect(fl); fl.connect(g); g.connect(v); s.start(t, R(0, 1)); s.stop(t + 4.2); });
    } else if (w === "neve" || w === "nebbia" || w === "nuvoloso") {
      const { fl, gg } = bed("bandpass", 420, .6, w === "nuvoloso" ? .018 : .028);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = 180; lfo.connect(lg); lg.connect(fl.frequency); lfo.start(); nodes.push(lfo);
      const lfo2 = ctx.createOscillator(), lg2 = ctx.createGain(); lfo2.frequency.value = .11; lg2.gain.value = .01 * vol; lfo2.connect(lg2); lg2.connect(gg.gain); lfo2.start(); nodes.push(lfo2);
    }
    if (!cfg.night && w !== "pioggia" && w !== "temporale" && w !== "neve") {
      // Uccellini: 2–5 cinguettii veloci, ognuno una nota che sale e scende
      every(inside ? 7 : 3.5, inside ? 14 : 8, t => { const v = voice(inside ? .5 : 1, R(-.8, .8)), n = 2 + Math.floor(R(0, 4)), f = R(2600, 3800);
        for (let i = 0; i < n; i++) { const tt = t + i * R(.07, .12), o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
          o.frequency.setValueAtTime(f, tt); o.frequency.exponentialRampToValueAtTime(f * R(1.2, 1.5), tt + .03); o.frequency.exponentialRampToValueAtTime(f * .9, tt + .06);
          env(g, tt, .005, .025, .06); o.connect(g); g.connect(v); o.start(tt); o.stop(tt + .1); } });
    } else if (cfg.night && w !== "pioggia" && w !== "temporale" && w !== "neve") {
      // Grilli: treni di impulsi acuti
      every(.8, 1.8, t => { const v = voice(.6, R(-.6, .6)), o = ctx.createOscillator(), g = ctx.createGain(), am = ctx.createOscillator(), ag = ctx.createGain();
        o.frequency.value = R(4300, 4700); am.frequency.value = 28; ag.gain.value = .5; am.connect(ag); ag.connect(g.gain);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.008, t + .03); g.gain.linearRampToValueAtTime(0, t + .35);
        o.connect(g); g.connect(v); o.start(t); am.start(t); o.stop(t + .4); am.stop(t + .4); });
    }
    const me = amb = { key, stop(){ timers.forEach(clearTimeout); const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + .6);
      setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); master.disconnect(); }, 700); } };
  }
  // App in background: si spegne l'ambiente e si sospende l'audio, al ritorno riparte
  let lastAmb = null;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { lastAmb = amb ? amb.key : null; ambience(null); ctx?.suspend(); }
    else { ctx?.resume(); if (lastAmb) { const [area, weather, n] = lastAmb.split("|"); ambience({ area, weather, night: n === "n" }); } }
  });
  return { play, ambience, names: Object.keys(SOUNDS) };
})();
const sfx = (n, o) => SND.play(n, o);
const ambience = c => SND.ambience(c);

// Tic sui tocchi: bottoni e tab "tap", opzioni di risposta "pick". I bottoni che hanno già un suono loro (annaffia,
// verifica, compra…) non fanno il tic, altrimenti due suoni si pestano i piedi.
document.addEventListener("click", e => {
  const b = e.target.closest("button, [role=button]"); if (!b || b.disabled) return;
  if (b.matches("[data-water], [data-feel], [data-buypot], [data-sow], [data-try], .rpot, [data-rp], [data-room], #check, .weed")) return;
  sfx(b.matches(".opt, .chip, .chips button, [data-opt], [data-ans]") ? "pick" : "tap");
}, true);

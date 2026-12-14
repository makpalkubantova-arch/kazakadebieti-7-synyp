/* ── Ойын форматындағы жаңа тапсырмалар: «Құпия сөз», «Жетісу квесті», «Жоғалған шумақ», «Құпия хат», «Жыр дүлдүлі — миллионер» ── */
(function () {
  const $ = s => document.querySelector(s), esc = window.esc || (t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  const G = DATA.groups, GN = {}, GC = {}; G.forEach(g => { GN[g.id] = g.name; GC[g.id] = g.color; });
  const st = (k, d) => { try { const v = localStorage.getItem("dq_g_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem("dq_g_" + k, JSON.stringify(v)); } catch (e) {} };
  const star = (g, n = 1) => { if (typeof window.add === "function") window.add(g, n); };
  const boom = n => { if (typeof window.confetti === "function") window.confetti(n); };
  const say = m => { if (typeof window.toast === "function") window.toast(m); };
  const pz = g => (window.PZ ? window.PZ(g) : "");
  const grpBtns = (cls, sel) => `<div class="g-grp">${G.map(g => `<button class="${cls}${sel === g.id ? " on" : ""}" data-gg="${g.id}" style="--c:${g.color}">${pz(g.id)}${g.name}</button>`).join("")}</div>`;

  /* ═════ 1. «Құпия сөз» — Wordle ═════ */
  (() => {
    const box = $("#wordBox"); if (!box) return;
    const WORD = "ЖАРЛЫҚ", N = WORD.length, TRIES = 6;
    const HINT = ["1916 жылғы 25 маусымда шыққан құжат", "Өлеңнің екінші атауында бар: «Июнь …»", "Патшаның бұйрығы, ресми құжат"];
    const ROWS = ["ӘІҢҒҮҰҚӨҺ", "ЙЦУКЕНГШЩЗХ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ"];
    let S = st("word", { g: [], cur: "", hint: 0, done: false, who: null });
    const score = w => { const r = Array(N).fill("x"), left = WORD.split(""); w.split("").forEach((c, i) => { if (c === WORD[i]) { r[i] = "g"; left[i] = null; } });
      w.split("").forEach((c, i) => { if (r[i] === "g") return; const k = left.indexOf(c); if (k > -1) { r[i] = "y"; left[k] = null; } }); return r; };
    function draw(flip) {
      const keyst = {}; S.g.forEach(w => score(w).forEach((s, i) => { const c = w[i], o = keyst[c]; if (s === "g" || (s === "y" && o !== "g") || (!o)) keyst[c] = s === "x" && o ? o : s; }));
      const rows = []; for (let r = 0; r < TRIES; r++) { const w = S.g[r], cur = r === S.g.length && !S.done ? S.cur : "";
        rows.push(`<div class="wd-row${r === S.g.length - 1 && flip ? " flip" : ""}">${Array.from({ length: N }, (_, i) => { const c = w ? w[i] : (cur[i] || ""), s = w ? score(w)[i] : ""; return `<i class="${s}${c && !w ? " typed" : ""}" style="--d:${i * 0.12}s">${c}</i>`; }).join("")}</div>`); }
      box.innerHTML = `<div class="g-head"><h3>🔐 «Құпия сөз»: бүгінгі сабақтың кілт сөзі</h3><p>6 әріпті сөзді табыңдар! <b class="gk g">Жасыл</b> — әріп орнында, <b class="gk y">сары</b> — сөзде бар, бірақ басқа орында, <b class="gk x">сұр</b> — сөзде жоқ. 6 мүмкіндік бар.</p></div>
      <div class="wd"><div class="wd-grid">${rows.join("")}</div>
       <div class="wd-side">${S.done ? `<div class="wd-win"><b>🎉 ЖАРЛЫҚ!</b><span>1916 жылғы 25 маусымдағы патша жарлығы — Жамбылдың «Зілді бұйрық» өлеңінің өзегі.</span><div class="wd-img"></div></div>` : `<div class="wd-hints"><small>🗝 Кеңес (басқан сайын біреуі ашылады)</small>${HINT.map((h, i) => `<button class="wd-h${i < S.hint ? " op" : ""}" data-wh="${i}">${i < S.hint ? h : "🗝 " + (i + 1) + "-кеңес"}</button>`).join("")}</div>`}
        <small class="g-lbl">Қай топ тапты?</small>${grpBtns("g-pick", S.who)}
        <button class="btn glass sm" id="wdReset">↺ Қайта бастау</button></div></div>
      ${S.done ? "" : `<div class="wd-kb">${ROWS.map((r, ri) => `<div>${ri === 3 ? `<button class="wide" data-k="Enter">↵ Тексеру</button>` : ""}${r.split("").map(c => `<button data-k="${c}" class="${keyst[c] || ""}">${c}</button>`).join("")}${ri === 3 ? `<button class="wide" data-k="Back">⌫</button>` : ""}</div>`).join("")}</div>`}`;
    }
    function key(k) { if (S.done) return;
      if (k === "Back") S.cur = S.cur.slice(0, -1);
      else if (k === "Enter") { if (S.cur.length < N) { say("6 әріп теріңдер"); return; } S.g.push(S.cur); const win = S.cur === WORD; S.cur = "";
        if (win) { S.done = true; boom(120); say("🔐 Құпия сөз ашылды: ЖАРЛЫҚ!"); } else if (S.g.length >= TRIES) { S.done = true; say("Сөз: ЖАРЛЫҚ"); }
        sv("word", S); draw(true); return; }
      else if (S.cur.length < N) S.cur += k;
      sv("word", S); draw(); }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.k) key(b.dataset.k);
      else if (b.dataset.wh != null) { S.hint = Math.max(S.hint, +b.dataset.wh + 1); sv("word", S); draw(); }
      else if (b.dataset.gg) { if (S.who !== b.dataset.gg) { S.who = b.dataset.gg; star(S.who, 1); } sv("word", S); draw(); }
      else if (b.id === "wdReset") { S = { g: [], cur: "", hint: 0, done: false, who: null }; sv("word", S); draw(); } });
    addEventListener("keydown", e => { if (!box.offsetParent || e.target.closest("input,textarea")) return; const k = e.key.toUpperCase();
      if (e.key === "Enter") key("Enter"); else if (e.key === "Backspace") key("Back"); else if (ROWS.join("").includes(k) && k.length === 1) key(k); });
    draw();
  })();

  /* ═════ 2. «Жетісу квесті» — үй тапсырмасы картасы ═════ */
  const ST = [["Жамбыл тауы", 12, 70], ["Ұзынағаш", 28, 52], ["Қарғалы", 44, 66], ["Самсы", 58, 42], ["Шиен", 74, 58], ["Верный", 88, 34]];
  window.QMAP = function (i, res) {
    const path = ST.map(([, x, y]) => `${x},${y}`).join(" ");
    const doneN = Object.keys(res || {}).length;
    return `<div class="qm"><div class="qm-bg"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="qm-svg"><polyline points="${path}" class="qm-path"/><polyline points="${ST.slice(0, Math.max(1, doneN + 1)).map(([, x, y]) => `${x},${y}`).join(" ")}" class="qm-done"/></svg>
      ${ST.map(([n, x, y], k) => { const r = (res || {})[k]; return `<button class="qm-st${k === i ? " cur" : ""}${r ? (r.ok ? " ok" : " no") : ""}" data-k="${k}" style="left:${x}%;top:${y}%;${r ? `--c:${GC[r.g]}` : ""}"><b>${r ? (r.ok ? "✓" : "✗") : k + 1}</b><span>${n}</span></button>`; }).join("")}
      <div class="qm-ak" style="left:${ST[i][1]}%;top:${ST[i][2]}%">🎒</div>
      <div class="qm-cap">🗺 «Жетісу квесті»: ақынның ізімен ${doneN}/${ST.length} бекет</div></div>`;
  };

  /* ═════ 3. «Жоғалған шумақ» детективі ═════ */
  (() => {
    const box = $("#lostBox"); if (!box) return;
    const P = DATA.poem, GL = DATA.gloss || {};
    const clean = l => l.replace(/[{}]/g, "");
    const rounds = [0, 2, 4, 6, 9, 12].filter(i => P[i]).map(i => { const st4 = P[i]; let gw = null, li = -1;
      st4.forEach((l, k) => { const m = l.match(/\{([^}]+)\}/); if (m && !gw) { gw = m[1]; li = k; } }); return { i, lines: st4.map(clean), gw, li }; });
    let S = st("lost", { r: 0, order: null, placed: [], checked: false, gap: null, who: null });
    const shuf = n => { const a = [...Array(n).keys()]; do { a.sort(() => Math.random() - .5); } while (a.every((v, k) => v === k)); return a; };
    function draw() { const R = rounds[S.r]; if (!S.order) { S.order = shuf(4); S.placed = []; S.checked = false; S.gap = null; sv("lost", S); }
      const allIn = S.placed.length === 4, ok = allIn && S.placed.every((v, k) => v === k);
      const others = Object.keys(GL).filter(w => w !== R.gw).sort(() => .5 - Math.random()).slice(0, 2);
      const opts = S.gopts && S.gopts.r === S.r ? S.gopts.o : (S.gopts = { r: S.r, o: [R.gw, ...others].sort(() => .5 - Math.random()) }).o;
      const lineHTML = (k, gapOn) => { let t = R.lines[k]; if (gapOn && k === R.li && R.gw && S.gap !== "ok") t = t.replace(clean(R.gw), "<em class='gap'>❓ ? ? ?</em>"); return t; };
      box.innerHTML = `<div class="g-head"><h3>🕵️ «Жоғалған шумақ» детективі · ${S.r + 1}/${rounds.length}</h3><p><b>1-қадам:</b> жолдар араласып кетті — басып, дұрыс ретпен шумаққа қойыңдар. <b>2-қадам:</b> жоғалған сөзді «Сөзмаржаннан» табыңдар. Сосын шумақты мәнерлеп оқыңдар!</p></div>
      <div class="ls"><div class="ls-pool"><small>🧩 Араласқан жолдар</small>${S.order.map(k => S.placed.includes(k) ? `<div class="ls-card ghost"></div>` : `<button class="ls-card" data-ln="${k}">${R.lines[k]}</button>`).join("")}</div>
       <div class="ls-st ${S.checked ? (ok ? "good" : "bad") : ""}"><small>📜 Шумақ</small>${[0, 1, 2, 3].map(s => { const k = S.placed[s]; return k == null ? `<div class="ls-slot">${s + 1}-жол</div>` : `<button class="ls-slot on ${S.checked ? (k === s ? "ok" : "no") : ""}" data-un="${s}">${S.checked && ok ? lineHTML(k, true) : R.lines[k]}</button>`; }).join("")}
        ${allIn && !S.checked ? `<button class="btn gold" id="lsCheck">🔍 Тексеру</button>` : ""}
        ${S.checked && !ok ? `<button class="btn glass" id="lsRetry">↺ Қайта көру</button>` : ""}
        ${S.checked && ok && R.gw ? (S.gap === "ok" ? `<div class="ls-win">✅ Шумақ қалпына келді! «${esc(clean(R.gw))}» — ${esc(GL[R.gw] || GL[clean(R.gw)] || "")}</div>` : `<div class="ls-gap"><b>2-қадам: жоғалған сөз қайсы?</b>${opts.map(o => `<button data-gw="${esc(o)}" class="${S.gap === o ? "no" : ""}">${esc(clean(o))}</button>`).join("")}</div>`) : ""}
        ${S.checked && ok && (S.gap === "ok" || !R.gw) ? `<div class="ls-read">🎙 Енді топ шумақты мәнерлеп оқиды!</div>` : ""}
       </div></div>
      <div class="ls-foot"><small class="g-lbl">Қай топ шешті?</small>${grpBtns("g-pick", S.who)}<button class="btn glass sm" id="lsPrev">← Алдыңғы</button><button class="btn gold sm" id="lsNext">Келесі шумақ →</button></div>`;
    }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const R = rounds[S.r];
      if (b.dataset.ln != null) { if (S.placed.length < 4 && !S.checked) S.placed.push(+b.dataset.ln); }
      else if (b.dataset.un != null) { if (!S.checked) S.placed.splice(+b.dataset.un, 1); }
      else if (b.id === "lsCheck") { S.checked = true; if (S.placed.every((v, k) => v === k)) { boom(60); say("🕵️ Шумақ табылды!"); } else say("Ретін қайта қараңдар"); }
      else if (b.id === "lsRetry") { S.checked = false; S.placed = []; }
      else if (b.dataset.gw) { if (b.dataset.gw === R.gw) { S.gap = "ok"; boom(80); say("✅ Жоғалған сөз табылды!"); } else { S.gap = b.dataset.gw; say("Басқа сөзді байқап көріңдер"); } }
      else if (b.dataset.gg) { if (S.who !== b.dataset.gg) { S.who = b.dataset.gg; star(S.who, 1); } }
      else if (b.id === "lsNext" || b.id === "lsPrev") { S.r = (S.r + (b.id === "lsNext" ? 1 : rounds.length - 1)) % rounds.length; S.order = null; S.who = null; S.gopts = null; }
      sv("lost", S); draw(); });
    draw();
  })();

  /* ═════ 4. «Құпия хат» шифры ═════ */
  (() => {
    const box = $("#cipherBox"); if (!box) return;
    const AB = "АӘБВГҒДЕЁЖЗИЙКҚЛМНҢОӨПРСТУҰҮФХҺЦЧШЩЪЫІЬЭЮЯ".split("");
    const C = DATA.court.map(c => { const m = c.q.match(/«(.+)»/); return { line: m ? m[1] : c.q, ...c }; });
    let S = st("cipher", { i: 0, open: 0, ans: {}, who: null });
    const enc = ch => { const k = AB.indexOf(ch.toUpperCase()); return k < 0 ? null : k + 1; };
    function draw() { const c = C[S.i], words = c.line.split(/\s+/), a = S.ans[S.i];
      box.innerHTML = `<div class="g-head"><h3>✉️ «Құпия хат» · 1916 жылғы хабар · ${S.i + 1}/${C.length}</h3><p>Ауылға жасырын хат келді! Әр сан — әліпбидегі әріптің реті (А=1, Ә=2 …). Кілтпен шешіп, өлең жолын табыңдар — сосын ондағы <b>көркемдегіш құралды</b> анықтаңдар.</p></div>
      <div class="cp-road">${C.map((_, k) => `<button data-ci="${k}" class="${k === S.i ? "on" : ""} ${S.ans[k] != null ? (S.ans[k] === C[k].a ? "ok" : "no") : ""}">${S.ans[k] != null ? (S.ans[k] === C[k].a ? "✓" : "✗") : k + 1}</button>`).join("")}</div>
      <div class="cp-letter"><div class="cp-seal">1916</div>${words.map((w, wi) => `<span class="cp-w${wi < S.open ? " op" : ""}">${w.split("").map((ch, ci) => { const n = enc(ch); return n ? `<i style="--d:${ci * 0.05}s"><b>${n}</b><em>${ch}</em></i>` : `<i class="p"><em>${ch}</em></i>`; }).join("")}</span>`).join("")}</div>
      <div class="cp-tools">${S.open < words.length ? `<button class="btn gold" id="cpOne">🔓 Бір сөзді ашу</button><button class="btn glass" id="cpAll">🔓 Хатты толық ашу</button>` : `<span class="cp-ok">📜 Хат шешілді!</span>`}</div>
      ${S.open >= words.length ? `<div class="cp-q"><b>${c.q.replace(/«.+»\s*—?\s*/, "")}</b><div class="cp-o">${c.o.map((o, k) => `<button data-co="${k}" class="${a != null ? (k === c.a ? "ok" : (k === a ? "no" : "")) : ""}">${"АӘБ"[k]}. ${o}</button>`).join("")}</div>${a != null ? `<div class="cp-e">${a === c.a ? "✅" : "❌"} ${c.e}</div>` : ""}</div>` : ""}
      <details class="cp-key"><summary>🔑 Шифр кілті (әліпби)</summary><div>${AB.map((ch, k) => `<span><b>${k + 1}</b>${ch}</span>`).join("")}</div></details>
      <div class="ls-foot"><small class="g-lbl">Қай топ шешті?</small>${grpBtns("g-pick", S.who)}<button class="btn gold sm" id="cpNext">Келесі хат →</button></div>`;
    }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const c = C[S.i], n = c.line.split(/\s+/).length;
      if (b.id === "cpOne") S.open = Math.min(n, S.open + 1);
      else if (b.id === "cpAll") S.open = n;
      else if (b.dataset.co != null && S.ans[S.i] == null) { S.ans[S.i] = +b.dataset.co; if (+b.dataset.co === c.a) { boom(70); say("💎 Дұрыс! Сөз зергерісің!"); } }
      else if (b.dataset.gg) { if (S.who !== b.dataset.gg) { S.who = b.dataset.gg; star(S.who, 1); } }
      else if (b.dataset.ci != null) { S.i = +b.dataset.ci; S.open = 0; S.who = null; }
      else if (b.id === "cpNext") { S.i = (S.i + 1) % C.length; S.open = 0; S.who = null; }
      sv("cipher", S); draw(); });
    draw();
  })();

  /* ═════ 5. «Жыр дүлдүлі — миллионер» ═════ */
  (() => {
    const box = $("#milBox"); if (!box) return;
    const Q = DATA.quiz, LAD = ["100", "200", "300", "500", "1 000", "2 000", "4 000", "8 000", "16 000", "1 000 000"], SAFE = [4, 9];
    let S = st("mil", { i: 0, pick: null, life: { f: 1, h: 1, c: 1 }, hide: [], poll: null, call: 0, g: 0, win: {} });
    function draw() { const q = Q[S.i], gid = G[S.g % G.length].id, done = S.i >= Q.length;
      if (done) { const best = G.slice().sort((a, b) => (S.win[b.id] || 0) - (S.win[a.id] || 0));
        box.innerHTML = `<div class="ml-end"><h3>🏆 «Жыр дүлдүлі — миллионер» аяқталды!</h3>${best.map((g, k) => `<div class="ml-res" style="--c:${g.color}">${["🥇", "🥈", "🥉"][k]} ${pz(g.id)}<b>${g.name}</b><span>${S.win[g.id] || 0} дұрыс жауап</span></div>`).join("")}<button class="btn gold" id="mlReset">↺ Қайта ойнау</button></div>`; return; }
      box.innerHTML = `<div class="ml"><div class="ml-main">
        <div class="ml-top"><span class="ml-turn" style="--c:${GC[gid]}">${pz(gid)} Кезек: <b>${GN[gid]}</b> тобы</span>
          <div class="ml-life"><button data-lf="f" ${S.life.f ? "" : "disabled"} title="Екі қате жауапты алып тастайды">50:50</button><button data-lf="h" ${S.life.h ? "" : "disabled"} title="Сынып дауыс береді">👥 Залдан көмек</button><button data-lf="c" ${S.life.c ? "" : "disabled"} title="30 секунд досыңнан сұра">📞 Досқа қоңырау</button></div></div>
        <div class="ml-q"><small>${S.i + 1}-сұрақ · ${LAD[S.i]} ұпай</small><b>${q[0]}</b></div>
        <div class="ml-o">${q[1].map((o, k) => { const hid = S.hide.includes(k), cls = S.pick == null ? "" : (k === q[2] ? "ok" : (k === S.pick ? "no" : "")); return `<button data-mo="${k}" class="${cls}${hid ? " hid" : ""}" ${hid || S.pick != null ? "disabled" : ""}><i>${"ABCD"[k]}</i>${o}${S.poll ? `<u style="width:${S.poll[k]}%"></u><em>${S.poll[k]}%</em>` : ""}</button>`; }).join("")}</div>
        ${S.call ? `<div class="ml-call">📞 Досыңнан сұра! <b id="mlT">30</b> сек</div>` : ""}
        ${S.pick != null ? `<div class="ml-next">${S.pick === q[2] ? `✅ Дұрыс! ${GN[gid]} тобына ⭐` : "❌ Қате — келесі топқа кезек"}<button class="btn gold" id="mlNext">Келесі сұрақ →</button></div>` : ""}
       </div><ol class="ml-lad" reversed>${LAD.map((l, k) => `<li class="${k === S.i ? "on" : ""}${k < S.i ? " past" : ""}${SAFE.includes(k) ? " safe" : ""}">${k + 1}. ${l}</li>`).reverse().join("")}</ol></div>`;
      if (S.call) { let t = 30; clearInterval(window.__mlT); window.__mlT = setInterval(() => { t--; const e = $("#mlT"); if (e) e.textContent = t; if (t <= 0) { clearInterval(window.__mlT); S.call = 0; sv("mil", S); draw(); } }, 1000); }
    }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const q = Q[S.i];
      if (b.dataset.lf && S.life[b.dataset.lf]) { const lf = b.dataset.lf; S.life[lf] = 0;
        if (lf === "f") { const wr = [0, 1, 2, 3].filter(k => k !== q[2]).sort(() => Math.random() - .5); S.hide = wr.slice(0, 2); }
        if (lf === "h") { const p = [0, 0, 0, 0], c = 50 + Math.floor(Math.random() * 25); p[q[2]] = c; let rest = 100 - c; const o = [0, 1, 2, 3].filter(k => k !== q[2] && !S.hide.includes(k)); o.forEach((k, j) => { const v = j === o.length - 1 ? rest : Math.floor(Math.random() * rest); p[k] = v; rest -= v; }); S.poll = p; }
        if (lf === "c") S.call = 1; }
      else if (b.dataset.mo != null && S.pick == null) { S.pick = +b.dataset.mo; S.call = 0; clearInterval(window.__mlT); const gid = G[S.g % G.length].id;
        if (S.pick === q[2]) { S.win[gid] = (S.win[gid] || 0) + 1; star(gid, 1); boom(S.i === Q.length - 1 ? 200 : 50); } }
      else if (b.id === "mlNext") { S.i++; S.g++; S.pick = null; S.hide = []; S.poll = null; S.call = 0; }
      else if (b.id === "mlReset") S = { i: 0, pick: null, life: { f: 1, h: 1, c: 1 }, hide: [], poll: null, call: 0, g: 0, win: {} };
      sv("mil", S); draw(); });
    draw();
  })();
})();

/* ═════ 6. «Жыр жолы» — үстел ойыны (кубик + фишкалар + сұрақтар) ═════ */
(function () {
  const $ = s => document.querySelector(s), box = $("#boardBox"); if (!box) return;
  const G = DATA.groups, GC = {}, GN = {}; G.forEach(g => { GC[g.id] = g.color; GN[g.id] = g.name; });
  const st = (k, d) => { try { const v = localStorage.getItem("dq_g_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem("dq_g_" + k, JSON.stringify(v)); } catch (e) {} };
  const star = (g, n = 1) => { if (typeof window.add === "function") window.add(g, n); };
  const boom = n => { if (typeof window.confetti === "function") window.confetti(n); };
  /* жол: 8×5 тордағы ирек жол, 26 бекет */
  const PATH = []; [[0, 4, 0, 7], [1, 7, 1, 7], [2, 7, 2, 0], [3, 0, 3, 0], [4, 0, 4, 7]].forEach(([r, a, , b]) => { });
  const rowsDef = [[4, [0, 1, 2, 3, 4, 5, 6, 7]], [3, [7]], [2, [7, 6, 5, 4, 3, 2, 1, 0]], [1, [0]], [0, [0, 1, 2, 3, 4, 5, 6, 7]]];
  rowsDef.forEach(([r, cs]) => cs.forEach(c => PATH.push([r, c])));
  const N = PATH.length; // 26
  const SPEC = { 4: "box", 9: "dec", 13: "dom", 17: "box", 20: "dec", 23: "dom" };
  const SPN = { box: ["🎁", "Сыр сандық: +2 қадам алға!"], dec: ["📜", "Патша жарлығы: 2 қадам артқа!"], dom: ["🪕", "Домбыра үні: тобыңа +1 ⭐"] };
  /* сұрақтар қоры */
  const QS = [];
  DATA.quiz.forEach(q => QS.push({ t: "📘 Тест", q: q[0], o: q[1], a: q[2] }));
  DATA.court.forEach(c => QS.push({ t: "💎 Сөз зергері", q: c.q, o: c.o, a: c.a, e: c.e }));
  const B = DATA.relay.bins, bi = Object.fromEntries(B.map((b, k) => [b[0], k]));
  DATA.relay.facts.forEach(f => QS.push({ t: "🧺 Қай себетке?", q: f[0] + " — бұл не?", o: B.map(b => b[2]), a: bi[f[1]] }));
  let S = st("board", null);
  const fresh = () => ({ pos: Object.fromEntries(G.map(g => [g.id, 0])), turn: 0, die: 1, q: null, used: [], msg: "Іле тобынан бастаймыз — кубикті лақтырыңдар!", win: null, rolling: false });
  if (!S || !S.pos) S = fresh();
  const cell = (r, c) => PATH.findIndex(([a, b]) => a === r && b === c);
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const face = n => `<div class="dz-f">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<i class="${PIPS[n].includes(k) ? "on" : ""}"></i>`).join("")}</div>`;
  const pawn = g => `<svg viewBox="0 0 40 52" class="bp" style="--c:${GC[g]}"><ellipse cx="20" cy="48" rx="15" ry="4" fill="rgba(0,0,0,.25)"/><path d="M8 46 Q8 34 15 30 Q11 25 13 19 Q15 12 20 12 Q25 12 27 19 Q29 25 25 30 Q32 34 32 46Z" fill="var(--c)" stroke="rgba(0,0,0,.25)"/><circle cx="20" cy="11" r="8" fill="var(--c)" stroke="rgba(0,0,0,.25)"/><ellipse cx="17" cy="8" rx="3" ry="2.2" fill="#fff" opacity=".7"/><path d="M12 36 Q14 33 18 33" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
  function draw() {
    const g = G[S.turn % G.length];
    let grid = "";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const k = cell(r, c);
      if (k < 0) { grid += `<div class="bt void"></div>`; continue; }
      const sp = SPEC[k], here = G.filter(x => S.pos[x.id] === k);
      grid += `<div class="bt${here.length ? " hit" : ""}${k === 0 ? " start" : ""}${k === N - 1 ? " fin" : ""}${sp ? " " + sp : ""}" data-n="${k}"><small>${k === 0 ? "СТАРТ" : k === N - 1 ? "🏁" : k}</small>${sp ? `<em>${SPN[sp][0]}</em>` : ""}<div class="pw">${here.map(x => pawn(x.id)).join("")}</div></div>`; }
    box.innerHTML = `<div class="g-head"><h3>🎲 «Жыр жолы»: үстел ойыны</h3><p>Топтар кезекпен кубик лақтырады. Фишка тоқтаған жерде сұрақ шығады: дұрыс — орнында қалып, тобына ⭐; қате — 2 қадам артқа. 🎁 — алға, 📜 — артқа, 🪕 — қосымша жұлдыз. Мәреге бірінші жеткен топ — <b>Жыр дүлдүлі!</b></p></div>
    <div class="bd-wrap"><div class="bd-stage"><div class="bd-board">${grid}<span class="bd-deco" style="left:14%;top:30%">⛰</span><span class="bd-deco" style="left:44%;top:30%">🏕</span><span class="bd-deco" style="left:30%;top:68%">🐎</span><span class="bd-deco" style="left:62%;top:68%">🪕</span><span class="bd-deco" style="left:78%;top:30%">🌲</span></div></div>
     <div class="bd-side">
      <div class="bd-turn" style="--c:${GC[g.id]}">${S.win ? `🏆 <b>${GN[S.win]}</b> тобы жеңді!` : `${pawn(g.id)}<span>Кезек:<b>${GN[g.id]}</b></span>`}</div>
      <div class="dz-wrap"><div class="dz${S.rolling ? " roll" : ""}" data-v="${S.die}">${[1, 2, 3, 4, 5, 6].map(n => `<div class="dz-s s${n}">${face(n)}</div>`).join("")}</div></div>
      ${S.win ? `<button class="btn gold" id="bdNew">↺ Жаңа ойын</button>` : `<button class="btn gold bd-roll" id="bdRoll" ${S.q || S.rolling ? "disabled" : ""}>🎲 Лақтыру</button>`}
      <div class="bd-msg">${S.msg}</div>
      <div class="bd-score">${G.map(x => `<span style="--c:${x.color}">${pawn(x.id)}<b>${x.name}</b><i>${S.pos[x.id]}/${N - 1}</i></span>`).join("")}</div>
      <button class="btn glass sm" id="bdReset">↺ Басынан</button>
     </div></div>
    ${S.q ? `<div class="bd-q"><div class="bd-qc" style="--c:${GC[g.id]}"><small>${S.q.t} · ${GN[g.id]} тобы · ${S.q.cell}-бекет</small><b>${S.q.q}</b><div class="bd-o">${S.q.o.map((o, k) => `<button data-bo="${k}" class="${S.q.pick != null ? (k === S.q.a ? "ok" : (k === S.q.pick ? "no" : "")) : ""}" ${S.q.pick != null ? "disabled" : ""}>${"АӘБВ"[k]}. ${o}</button>`).join("")}</div>
      ${S.q.pick != null ? `<div class="bd-fb">${S.q.pick === S.q.a ? "✅ Дұрыс! Тобыңа ⭐" : "❌ Қате — 2 қадам артқа"}${S.q.e ? `<p>${S.q.e}</p>` : ""}<button class="btn gold" id="bdOk">Жалғастыру →</button></div>` : ""}</div></div>` : ""}`;
  }
  const nextQ = () => { let pool = QS.map((_, k) => k).filter(k => !S.used.includes(k)); if (!pool.length) { S.used = []; pool = QS.map((_, k) => k); } const k = pool[Math.floor(Math.random() * pool.length)]; S.used.push(k); return k; };
  function land() { const g = G[S.turn % G.length].id, p = S.pos[g];
    if (p >= N - 1) { S.pos[g] = N - 1; S.win = g; S.msg = `🏆 ${GN[g]} тобы мәреге жетті!`; star(g, 3); boom(220); return; }
    const sp = SPEC[p];
    if (sp === "box") { S.pos[g] = Math.min(N - 1, p + 2); S.msg = `🎁 ${GN[g]}: ${SPN.box[1]}`; boom(30); }
    else if (sp === "dec") { S.pos[g] = Math.max(0, p - 2); S.msg = `📜 ${GN[g]}: ${SPN.dec[1]}`; }
    else if (sp === "dom") { star(g, 1); S.msg = `🪕 ${GN[g]}: ${SPN.dom[1]}`; }
    if (sp) { S.turn++; return; }
    const k = nextQ(); S.q = { ...QS[k], cell: p, pick: null }; S.msg = `❓ ${GN[g]} тобы сұраққа жауап береді`; }
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "bdRoll" && !S.q && !S.rolling && !S.win) { S.rolling = true; const v = 1 + Math.floor(Math.random() * 6); S.die = v; draw();
      setTimeout(() => { S.rolling = false; const g = G[S.turn % G.length].id, from = S.pos[g], to = Math.min(N - 1, from + v); let cur = from;
        const step = () => { cur++; S.pos[g] = cur; draw(); if (cur < to) setTimeout(step, 260); else { land(); sv("board", S); draw(); } };
        S.msg = `🎲 ${v} түсті!`; if (to > from) setTimeout(step, 200); else { land(); sv("board", S); draw(); } }, 1100); return; }
    if (b.dataset.bo != null && S.q && S.q.pick == null) { const g = G[S.turn % G.length].id; S.q.pick = +b.dataset.bo;
      if (S.q.pick === S.q.a) { star(g, 1); boom(40); } else S.pos[g] = Math.max(0, S.pos[g] - 2); }
    else if (b.id === "bdOk") { S.q = null; S.turn++; S.msg = `Кезек: ${GN[G[S.turn % G.length].id]} тобы — кубикті лақтыр!`; }
    else if (b.id === "bdReset" || b.id === "bdNew") S = fresh();
    sv("board", S); draw(); });
  draw();
})();
if (typeof window.hwDraw === "function") window.hwDraw();

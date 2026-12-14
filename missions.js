/* «Мақсатқа жол»: 3 миссия — шақыру хаттағы 3 мақсатты ашады */
(function () {
  const $ = s => document.querySelector(s), esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const G = DATA.groups, GN = {}, GC = {}; G.forEach(g => { GN[g.id] = g.name; GC[g.id] = g.color; });
  const ld = (k, d) => { try { const v = localStorage.getItem("dq_m_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem("dq_m_" + k, JSON.stringify(v)); } catch (e) {} };
  const star = (g, n = 1) => { if (g && typeof window.add === "function") window.add(g, n); };
  const boom = n => { if (typeof window.confetti === "function") window.confetti(n); };
  const toast = m => { if (typeof window.toast === "function") window.toast(m); };
  const pz = g => (window.PZ ? window.PZ(g) : "");
  const clean = w => w.toLowerCase().replace(/[«»"“”.,!?:;()–—\-]/g, "");
  let AC = null; const beep = (f = 880, d = .09, v = .12) => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination); o.start(); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.stop(AC.currentTime + d); } catch (e) {} };
  const who = (sel, cur) => `<div class="tg-who"><small>Қай топ орындап жатыр?</small>${G.map(g => `<button data-${sel}="${g.id}" class="${cur === g.id ? "on" : ""}" style="--c:${g.color}">${pz(g.id)}${g.name}</button>`).join("")}</div>`;

  /* мақсат картасы */
  const DONE = () => ld("done", {});
  const MAP = [["🎙", "Ақынның бейнесі", "7.2.2.1"], ["💎", "Сөздің құдіреті", "7.2.3.1"], ["🕊", "Тағылымы", "тәрбие"]];
  const mapBar = cur => { const d = DONE(); return `<div class="mm-map">${MAP.map((m, k) => `<div class="mm-node${d[k] ? " ok" : ""}${k === cur ? " cur" : ""}"><i>${d[k] ? "✔" : m[0]}</i><b>${k + 1}-миссия</b><span>${m[1]}</span><small>${m[2]}</small></div>${k < 2 ? `<em class="${d[k] ? "ok" : ""}"></em>` : ""}`).join("")}</div>`; };
  const finish = k => { const d = DONE(); if (d[k]) return; d[k] = 1; sv("done", d); document.querySelectorAll(".mm-map").forEach(x => x.outerHTML = mapBar(-1)); };

  /* ═════ 1-миссия: «Ақынның жүрек соғысы» ═════ */
  (() => {
    const box = $("#m1Box"); if (!box) return;
    const ST = [1, 5, 8, 24].filter(i => DATA.poem[i]);
    const V = [["😢", "қайғырады", "#4f8dff", 0.9, 1], ["😠", "ашынады", "#ff5a4e", 1.0, 4], ["😨", "алаңдайды", "#b06bff", 0.7, 1], ["📣", "үндейді", "#ffc83d", 0.8, 2], ["🤝", "«біз» дейді", "#2ec4a6", 0.6, 3], ["👁", "куә болады", "#9fb3c8", 0.5, 0]];
    let S = ld("m1", { i: 0, pts: [], v: null, w: null, g: "" });
    function wave() { const c = $("#m1Cv"); if (!c) return; const x = c.getContext("2d"), W = c.width, H = c.height; x.clearRect(0, 0, W, H);
      x.strokeStyle = "rgba(46,196,166,.13)"; x.lineWidth = 1; for (let i = 0; i < W; i += 24) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let i = 0; i < H; i += 24) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke(); }
      const seg = W / ST.length, mid = H * .58; x.lineWidth = 3; x.shadowBlur = 12; let px = 0; x.beginPath(); x.moveTo(0, mid);
      S.pts.forEach((p, k) => { const v = V[p.v], a = v[3] * H * .42, x0 = k * seg; x.strokeStyle = v[2]; x.shadowColor = v[2];
        x.lineTo(x0 + seg * .3, mid); x.lineTo(x0 + seg * .38, mid + a * .2); x.lineTo(x0 + seg * .46, mid - a); x.lineTo(x0 + seg * .54, mid + a * .45); x.lineTo(x0 + seg * .62, mid); x.lineTo(x0 + seg, mid); px = x0 + seg; });
      x.stroke(); x.shadowBlur = 0; x.strokeStyle = "rgba(255,255,255,.25)"; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(px, mid); x.lineTo(W, mid); x.stroke(); x.setLineDash([]);
      S.pts.forEach((p, k) => { x.font = "26px serif"; x.fillText(V[p.v][0], k * seg + seg * .42, 30); });
    }
    function draw() { const done = S.pts.length >= ST.length, st = DATA.poem[ST[Math.min(S.i, ST.length - 1)]];
      const traits = [...new Set(S.pts.map(p => V[p.v][4]))];
      box.innerHTML = `<div class="g-head"><h3>🎙 1-миссия · «Ақынның жүрек соғысы»</h3><p>Шумақ сайын ақынның жүрегі қалай соғады? Ақынның үнін таңдап, оны дәлелдейтін <b>бір сөзді</b> шумақтан басыңдар — кардиограмма соғып, ақынның бейнесі ашыла бастайды.</p></div>${mapBar(0)}
      <div class="m1"><div class="m1-mon"><div class="m1-top"><span>❤ ЖАМБЫЛ · 1916</span><span>${S.pts.length}/${ST.length} шумақ</span></div><canvas id="m1Cv" width="900" height="230"></canvas>
        ${done ? "" : `<div class="m1-st"><small>${ST[S.i] + 1}-шумақ</small>${st.map(l => `<p>${l.replace(/[{}]/g, "").split(/\s+/).map((w, j) => `<span class="${S.w === l + j ? "on" : ""}" data-mw="${esc(l + j)}">${esc(w)}</span>`).join(" ")}</p>`).join("")}</div>`}</div>
       <div class="m1-side">${done ? "" : `<h4>1. Бұл шумақта ақын…</h4><div class="m1-v">${V.map((v, k) => `<button data-mv="${k}" class="${S.v === k ? "on" : ""}" style="--c:${v[2]}">${v[0]} ${v[1]}</button>`).join("")}</div><h4>2. Дәлел сөзді шумақтан басыңдар</h4><div class="m1-ev">${S.w ? "✔ дәлел сөз таңдалды" : "👈 сөзді басыңыз"}</div>${who("mg", S.g)}<button class="btn gold" id="m1Go" ${S.v == null || !S.w ? "disabled" : ""}>❤ Жүрек соғысын жазу</button>`}
        <div class="m1-por${traits.length ? " lit" : ""}" style="--p:${traits.length / 5}"><div class="m1-img"></div><div class="m1-tr">${DATA.author.map((a, k) => `<span class="${traits.includes(k) ? "on" : ""}">${esc(a[0])}</span>`).join("")}</div>
         ${done ? `<p class="m1-sum"><b>Ақынның бейнесі:</b> ${traits.map(k => esc(DATA.author[k][0].replace(/^\S+\s/, ""))).join(" · ")}. Жамбыл — оқиғаны жай баяндаушы емес, халықпен бірге жүрегі соққан ақын.</p><button class="btn glass sm" id="m1R">↺ Қайта</button>` : ""}</div></div></div>`;
      wave();
    }
    box.addEventListener("click", e => { const t = e.target.closest("[data-mw],button"); if (!t) return;
      if (t.dataset.mw) { S.w = t.dataset.mw; beep(660, .05, .06); }
      else if (t.dataset.mv) S.v = +t.dataset.mv; else if (t.dataset.mg) S.g = t.dataset.mg;
      else if (t.id === "m1Go") { S.pts.push({ v: S.v, i: ST[S.i] }); star(S.g, 1); S.i++; S.v = null; S.w = null; beep(880, .08); setTimeout(() => beep(990, .12), 160);
        if (S.pts.length >= ST.length) { finish(0); boom(160); toast("🎙 Ақынның бейнесі ашылды!"); } }
      else if (t.id === "m1R") S = { i: 0, pts: [], v: null, w: null, g: S.g };
      sv("m1", S); draw(); });
    draw();
  })();

  /* ═════ 2-миссия: «Сөз рентгені» ═════ */
  (() => {
    const box = $("#m2Box"); if (!box) return;
    const D = Object.fromEntries(DATA.devices.map(d => [d[0], d]));
    const C = [
      ["Анафора", ["Пристав келіп қалды бала сұрап,", "Пристав кетті: «Еріксіз аламын»"], w => w === "пристав", "Жол басында қайталанған сөзді тап"],
      ["Эпифора", ["Бәрін де ол пристав жаттап алды,", "Басшыларын қағазға хаттап алды.", "Басты-басты кісіні саптап алды."], w => w === "алды", "Жол соңында қайталанған сөзді тап"],
      ["Аллитерация", ["Қайғының күні-түні күйін тартып."], w => /^[қк]/.test(w), "Бір дауыссыз дыбыспен басталған сөздерді тап"],
      ["Ассонанс", ["Жылады сорлы халық, малын айтып,"], w => /а/.test(w), "«а» дауыстысы қайталанған сөздерді тап"],
      ["Риторикалық сұрақ", ["Шұбырып тауға қарап ел жөнелді,", "Не боларын соңының кім біледі?"], w => w === "кім", "Жауап күтпейтін сұрақтың сұрақ сөзін тап"],
      ["Синекдоха", ["Пристав келіп қалды бала сұрап,", "Қамалды абақтыға қырғыз, қазақ."], w => ["бала", "қырғыз", "қазақ"].includes(w), "Бөлшегі арқылы бүкіл елді білдіретін сөздерді тап"],
      ["Теңеу", ["Ел жатыр «Бермейміз» деп қойдай шулап,", "Елді сорған борсықтай болысына."], w => /(дай|дей|тай|тей)$/.test(w), "Салыстыру жұрнағы бар сөздерді тап"],
      ["Символ", ["Құйрығы бұйрығының тіпті зілді.", "«Жайлауда ту көтеріп шапқан кім?»"], w => ["зілді", "ту"].includes(w), "Терең мағынасы бар белгі-сөздерді тап"]
    ];
    let S = ld("m2", { c: 0, hit: [], miss: 0, fn: null, ok: {}, g: "" });
    const targets = c => { const r = []; C[c][1].forEach((l, li) => l.split(/\s+/).forEach((w, wi) => { if (C[c][2](clean(w))) r.push(li + ":" + wi); })); return r; };
    const fnOpts = c => { const right = D[C[c][0]][3], others = DATA.devices.filter(d => d[0] !== C[c][0]).map(d => d[3]); const o = [right, others[(c * 3 + 1) % others.length], others[(c * 5 + 4) % others.length]]; const sh = (c % 3); return o.slice(sh).concat(o.slice(0, sh)); };
    function draw() { const c = S.c, T = targets(c), found = T.every(t => S.hit.includes(t)), opts = fnOpts(c), right = D[C[c][0]][3], nOk = Object.keys(S.ok).length;
      box.innerHTML = `<div class="g-head"><h3>💎 2-миссия · «Сөз рентгені»</h3><p>Өлең жолдарын рентгенге саламыз! Тапсырманы оқып, құралды жасырып тұрған сөздерді басыңдар — олар неонмен жанады. Сосын бұл құрал өлеңде <b>не үшін</b> тұрғанын таңдаңдар.</p></div>${mapBar(1)}
      <div class="m2"><div class="m2-list">${C.map((x, k) => `<button data-mc="${k}" class="${k === c ? "on" : ""}${S.ok[k] ? " ok" : ""}">${S.ok[k] ? "✔" : "🔎"} ${x[0]}</button>`).join("")}<div class="m2-cnt">${nOk}/4 құрал ашылды${nOk >= 4 ? " ✔" : ""}<br><small>(8 құралдың кез келген 4-еуі жеткілікті)</small></div></div>
       <div class="m2-xr${found ? " found" : ""}"><div class="m2-scan"></div><div class="m2-tag">РЕНТГЕН · ${esc(C[c][0]).toUpperCase()}</div><div class="m2-task">🎯 ${C[c][3]} <i>(${S.hit.length}/${T.length})</i></div>
        <div class="m2-lines">${C[c][1].map((l, li) => `<p>${l.split(/\s+/).map((w, wi) => `<span data-mx="${li}:${wi}" class="${S.hit.includes(li + ":" + wi) ? "hit" : ""}">${esc(w)}</span>`).join(" ")}</p>`).join("")}</div>
        ${found ? `<div class="m2-fn"><b>Бұл ${esc(C[c][0].toLowerCase())} өлеңде не үшін тұр?</b>${opts.map((o, k) => `<button data-mf="${k}" class="${S.fn != null ? (o === right ? "ok" : (k === S.fn ? "no" : "")) : ""}" ${S.fn != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>` : ""}
        ${who("mg2", S.g)}</div></div>`;
    }
    box.addEventListener("click", e => { const t = e.target.closest("[data-mx],button"); if (!t) return; const c = S.c;
      if (t.dataset.mx) { if (S.hit.includes(t.dataset.mx)) return; if (targets(c).includes(t.dataset.mx)) { S.hit.push(t.dataset.mx); beep(1200, .07); if (targets(c).every(x => S.hit.includes(x))) { boom(30); beep(1500, .15); } } else { S.miss++; beep(180, .15, .15); t.classList.add("bad"); setTimeout(() => t.classList.remove("bad"), 400); return; } }
      else if (t.dataset.mc) { S.c = +t.dataset.mc; S.hit = []; S.fn = null; }
      else if (t.dataset.mg2) S.g = t.dataset.mg2;
      else if (t.dataset.mf) { S.fn = +t.dataset.mf; if (fnOpts(c)[S.fn] === D[C[c][0]][3]) { S.ok[c] = 1; star(S.g, 1); boom(60); toast("💎 " + C[c][0] + " ашылды!"); if (Object.keys(S.ok).length >= 4) finish(1); } else toast("Қайта ойланыңдар — мағынасын түсіндірейік"); }
      sv("m2", S); draw(); });
    draw();
  })();

  /* ═════ 3-миссия: «Уақыт капсуласы: 2026 → 1916» ═════ */
  (() => {
    const box = $("#m3Box"); if (!box) return;
    const TO = ["Қарғалыдағы боздақтарға", "Жамбыл атаға", "Баласын бермеген аналарға", "Бекболат пен Саттарға"];
    const VAL = ["🕊 Азаттық", "🤝 Бірлік", "🏔 Ерлік", "📜 Тарихи жад", "💛 Адалдық"];
    let S = ld("m3", { msgs: [], to: 0, val: 0, g: "" });
    const pos = k => { const a = k * 137.5 * Math.PI / 180, r = 18 + 6 * Math.sqrt(k + 1) * 2.4; return [50 + Math.cos(a) * Math.min(r, 42), 34 + Math.sin(a) * Math.min(r, 26) * .7]; };
    function draw(nw) {
      box.innerHTML = `<div class="g-head"><h3>🕊 3-миссия · «Уақыт капсуласы: 2026 → 1916»</h3><p>Біз — сол боздақтардың ұрпағымыз. 1916 жылға бір сөйлемдік хат жазыңдар: не үшін алғыс айтасыңдар, нені ұмытпаймыз? Хат капсулаға салынып, «Ұрпақ жадының» аспанына жұлдыз болып ұшады.</p></div>${mapBar(2)}
      <div class="m3"><div class="m3-sky"><div class="m3-bg"></div>${S.msgs.map((m, k) => { const [x, y] = pos(k); return `<button class="m3-star${nw && k === S.msgs.length - 1 ? " nw" : ""}" data-ms="${k}" style="left:${x}%;top:${y}%;--c:${GC[m.g] || "#ffc83d"}"><i></i><span><b>${esc(TO[m.to])}</b>${esc(m.t)}<em>${esc(VAL[m.val])} · ${m.g ? GN[m.g] : ""}</em></span></button>`; }).join("")}
         <div class="m3-cnt">✨ ${S.msgs.length} хат · Ұрпақ жады</div></div>
       <div class="m3-form"><label>Кімге?</label><div class="m3-ch">${TO.map((t, k) => `<button data-mt="${k}" class="${S.to === k ? "on" : ""}">${t}</button>`).join("")}</div>
        <label>Қандай құндылықты сақтаймыз?</label><div class="m3-ch">${VAL.map((t, k) => `<button data-mvv="${k}" class="${S.val === k ? "on" : ""}">${t}</button>`).join("")}</div>
        <label>Хат (бір сөйлем)</label><textarea id="m3T" maxlength="140" placeholder="Мысалы: Сіздердің ерлігіңіз арқасында біз азат елде оқып жүрміз…">${esc(S.txt || "")}</textarea>
        ${who("mg3", S.g)}<button class="btn gold" id="m3Go">🚀 Капсуланы 1916 жылға жіберу</button></div></div>`;
    }
    box.addEventListener("input", e => { if (e.target.id === "m3T") { S.txt = e.target.value; sv("m3", S); } });
    box.addEventListener("click", e => { const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.mt) S.to = +t.dataset.mt; else if (t.dataset.mvv) S.val = +t.dataset.mvv; else if (t.dataset.mg3) S.g = t.dataset.mg3;
      else if (t.dataset.ms) { t.classList.toggle("open"); return; }
      else if (t.id === "m3Go") { const v = ($("#m3T").value || "").trim(); if (v.length < 8) { toast("Бір сөйлем жазыңыз ✍️"); return; }
        S.msgs.push({ t: v, to: S.to, val: S.val, g: S.g }); S.txt = ""; sv("m3", S); star(S.g, 1); boom(50); [523, 659, 784, 1047].forEach((f, k) => setTimeout(() => beep(f, .18, .08), k * 120)); draw(true); if (S.msgs.length >= 3) finish(2); toast("🚀 Хат 1916 жылға жетті!"); return; }
      sv("m3", S); draw(); });
    draw();
  })();
})();

/* ═════ Үйге: «Екі ақиқат, бір жалған» ═════ */
(function () {
  const box = document.querySelector("#ttBox"); if (!box) return;
  const SETS = [
    [["Саттар Шиендегі ұрыста қаза тапты.", 1], ["Оқиға сарша тамызда, ораза кезінде болды.", 1], ["Жандарал ту көтерген деп Саттарды атады.", 0, "Жалған! Жандарал «Бекболат!» деп атады."]],
    [["Жігіттер Қарғалы өзенінің бойына жиылды.", 1], ["Халық баласын пристав сұрағанда бірден беріп жіберді.", 0, "Жалған! Халық: «Қырсаң да баламызды бермейміз» деді."], ["Самсыда Жәнібек қажы халыққа ара түсті.", 1]]
  ];
  let k = 0, open = {};
  const draw = () => { const S = SETS[k];
    box.innerHTML = `<p class="lead2"><b>🏠 Үй тапсырмасы: «Екі ақиқат, бір жалған».</b> Өлең бойынша 3 тұжырым жаз: екеуі — ақиқат, біреуі — жалған. Келесі сабақта сынып сенің жалғаныңды табуға тырысады! Жалғаны өлеңге сүйеніп, «сенімді» болып көрінсін.</p>
    <div class="tt-h">Үлгі ойын · ${k + 1}/${SETS.length} — жалғанын тап!</div>
    <div class="tt">${S.map((x, i) => `<button class="tt-c${open[i] ? (x[1] ? " ok" : " no") : ""}" data-tt="${i}"><b>${"АӘБ"[i]}</b><span>${x[0]}</span>${open[i] ? `<em>${x[1] ? "✔ Ақиқат" : "✘ " + x[2]}</em>` : ""}</button>`).join("")}</div>
    <div class="row gap"><button class="btn glass sm" id="ttN">Келесі үлгі →</button></div>
    <p class="say2"><b>Деңгейлер:</b> А — 3 тұжырым · В — 3 тұжырым + әрқайсысына дәлел жол · С — 3 тұжырым + жалғанының ішінде бір көркемдегіш құрал «жасыр».</p>`; };
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tt != null) { open[b.dataset.tt] = 1; if (!SETS[k][b.dataset.tt][1] && window.confetti) window.confetti(60); }
    else if (b.id === "ttN") { k = (k + 1) % SETS.length; open = {}; }
    draw(); });
  draw();
})();

/* ═════ «Бейне-детектив»: бейне өзі тоқтап, сұрақ қояды ═════ */
(function () {
  const v = document.querySelector("#vReal"), host = document.querySelector(".vplayer"); if (!v || !host) return;
  const G = DATA.groups;
  const STOPS = [
    { t: 49.0, q: "Жетісудан қанша адам тыл жұмысына алынуы тиіс еді?", o: ["87 мың", "400 мың", "19 мың"], a: 0 },
    { t: 106.0, q: "«Аттандық» деген сөз ақын туралы не айтады?", o: ["Ақын өзін халықпен бірге санайды", "Ақын жарлықты қолдайды", "Ақын оқиғаға бейтарап қарайды"], a: 0 },
    { t: 152.4, q: "«Бала сұрап» — «бала» сөзі бүкіл елдің жастарын білдіреді. Бұл қандай құрал?", o: ["Теңеу", "Символ", "Синекдоха"], a: 2 }
  ];
  let done = {}, on = true, n = 0;
  const ov = document.createElement("div"); ov.className = "vd"; ov.hidden = true; host.appendChild(ov);
  const tg = document.createElement("button"); tg.className = "btn glass sm vd-tg"; tg.textContent = "🕵 Бейне-детектив: қосулы"; (host.querySelector(".vctl") || host).appendChild(tg);
  tg.onclick = () => { on = !on; tg.textContent = on ? "🕵 Бейне-детектив: қосулы" : "🕵 Бейне-детектив: өшірулі"; };
  function show(k) { const S = STOPS[k], g = G[n % G.length]; v.pause();
    ov.hidden = false; ov.innerHTML = `<div class="vd-c"><div class="vd-chip" style="--c:${g.color}">⏸ Бейне-детектив · ${k + 1}/${STOPS.length} · жауап береді: <b>${g.name}</b> тобы</div><h3>${S.q}</h3>
      <div class="vd-o">${S.o.map((o, i) => `<button data-vo="${i}">${"АӘБ"[i]}. ${o}</button>`).join("")}</div><div class="vd-f"></div></div>`;
    ov.onclick = e => { const b = e.target.closest("[data-vo],[data-vgo]"); if (!b) return;
      if (b.dataset.vgo != null) { ov.hidden = true; n++; v.play(); return; }
      const i = +b.dataset.vo, ok = i === S.a; ov.querySelectorAll("[data-vo]").forEach((x, j) => { x.disabled = true; x.classList.toggle("ok", j === S.a); x.classList.toggle("no", j === i && !ok); });
      if (ok && typeof window.add === "function") window.add(g.id, 1); if (ok && typeof window.confetti === "function") window.confetti(50);
      ov.querySelector(".vd-f").innerHTML = `<p>${ok ? "✅ Дұрыс! " + g.name + " тобына ⭐" : "❌ Дұрыс жауап: " + S.o[S.a]}</p><button class="btn gold" data-vgo>▶ Бейнені жалғастыру</button>`; };
  }
  v.addEventListener("timeupdate", () => { if (!on || !ov.hidden) return; if (v.currentTime < 2) done = {};
    const k = STOPS.findIndex((S, i) => !done[i] && v.currentTime >= S.t && v.currentTime < S.t + 2.5); if (k >= 0) { done[k] = 1; show(k); } });
})();

/* ═════ «Пікір барометрі» (ПОПС-тың орнына) ═════ */
(function () {
  const box = document.querySelector("#pbBox"); if (!box) return;
  const G = DATA.groups, GC = {}, GN = {}; G.forEach(g => { GC[g.id] = g.color; GN[g.id] = g.name; });
  const ST = ["Жамбыл бұл өлеңде оқиғаның жай баяндаушысы емес — қатысушысы.", "Сәкен Сейфуллин: «Жамбыл жырлары теңіз түбінде шашылып жатқан маржан сықылды».", "Ақынның сөзі кейде қарудан да күшті болады."];
  const Z = [["💯", "Толық келісемін"], ["👍", "Келісемін"], ["🤔", "Ойланамын"], ["👎", "Келіспеймін"]];
  const ld = () => { try { return JSON.parse(localStorage.getItem("dq_m_pb")) || null; } catch (e) { return null; } };
  let S = ld() || { s: 0, g: "uly", d: [[], [], []] };
  const sv = () => { try { localStorage.setItem("dq_m_pb", JSON.stringify(S)); } catch (e) {} };
  const draw = nw => { const D = S.d[S.s];
    box.innerHTML = `<div class="pb"><div class="pb-h">🌡 <b>«Пікір барометрі»</b> — позицияңды белгіле де, өлеңнен <b>бір жолмен</b> дәлелде</div>
    <div class="pb-st">${ST.map((t, i) => `<button data-bs="${i}" class="${i === S.s ? "on" : ""}">${i + 1}</button>`).join("")}<p>«${ST[S.s]}»</p></div>
    <div class="pb-who">${G.map(g => `<button data-bg="${g.id}" class="${S.g === g.id ? "on" : ""}" style="--c:${g.color}">${g.name}</button>`).join("")}<small>топты таңда да, шкаладан орын бас</small></div>
    <div class="pb-bar">${Z.map((z, i) => `<button class="pb-z" data-bz="${i}"><i>${z[0]}</i><b>${z[1]}</b><span class="pb-dots">${D.filter(x => x.z === i).map((x, j, a) => `<em class="${nw && x === D[D.length - 1] ? "nw" : ""}" style="--c:${GC[x.g]}"></em>`).join("")}</span><small>${D.filter(x => x.z === i).length}</small></button>`).join("")}</div>
    <p class="pb-fr">🗣 <b>Сөйлем үлгісі:</b> «Мен … деп ойлаймын, себебі өлеңде «…» деген жол бар. Бұл жол … көрсетеді.»</p>
    <div class="row gap"><button class="btn glass sm" id="pbR">↺ Тазалау</button></div></div>`; };
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.bs) S.s = +b.dataset.bs; else if (b.dataset.bg) S.g = b.dataset.bg;
    else if (b.dataset.bz) { S.d[S.s].push({ z: +b.dataset.bz, g: S.g }); sv(); draw(true); if (typeof window.toast === "function") window.toast("🗣 Енді өлеңнен дәлел жол айт!"); return; }
    else if (b.id === "pbR") S.d[S.s] = [];
    sv(); draw(); });
  draw();
})();

/* ═════ 3 топ — 3 тапсырма: постер және «Музей экскурсиясы» ═════ */
(function () {
  const box = document.querySelector("#galBox"); if (!box) return;
  const G = DATA.groups;
  const T = {
    uly: { ttl: "🎙 «Ақынның портреті»", goal: "7.2.2.1 · автор бейнесі",
      steps: ["Постердің ортасына Жамбылдың бейнесін салыңдар.", "Айналасына ақынның 3 қырын жазыңдар: оқиғаның куәгері, халықтың жанашыры, әділетсіздікке қарсы (т.б.).", "Әр қырына өлеңнен бір дәлел жол келтіріңдер."],
      say: "«Біздің ойымызша, Жамбыл бұл өлеңде … ретінде көрінеді, себебі өлеңде «…» деген жол бар.»",
      d: ["ақынның 3 қырын анықтайды", "әр қырына өлеңнен дәлел келтіреді", "постерді түсінікті қорғайды"] },
    orta: { ttl: "💎 «Сөз рентгені»", goal: "7.2.3.1 · көркемдегіш құралдар",
      steps: ["Өлеңнен 4 көркемдегіш құрал табыңдар (анафора, эпифора, синекдоха, теңеу, символ, риторикалық сұрақ…).", "Кесте жасаңдар: өлең жолы → құралдың аты → не үшін қолданылған?", "Құралды жасап тұрған сөздің астын түрлі түспен сызыңдар."],
      say: "«Бұл жолда … бар. Ақын оны … үшін қолданған: ол … көрсетеді.»",
      d: ["4 құралды дұрыс табады", "әр құралдың қызметін түсіндіреді", "постерді түсінікті қорғайды"] },
    kishi: { ttl: "🕊 «Ақынның үні — халықтың үні»", goal: "7.2.2.1 + 7.2.3.1",
      steps: ["Өлеңнің сюжетін 4 баспалдақпен көрсетіңдер: жарлық → халықтың қарсылығы → қуғын → көтеріліс.", "Әр баспалдақта ақынның сезімін жазыңдар (қайғырады, ашынады, алаңдайды…).", "Әр баспалдаққа бір көркемдегіш құралы бар жол келтіріңдер."],
      say: "«Оқиғаның басында ақын …, ал соңында … Мұны «…» деген жолдағы … дәлелдейді.»",
      d: ["сюжетті ретімен көрсетеді", "ақынның сезімін дәлелмен ашады", "құралды тауып, постерді қорғайды"] }
  };
  const R = [["⭐", "Дәлелді"], ["💡", "Жаңа ой"], ["❓", "Сұрақ қойды"]];
  const ld = () => { try { return JSON.parse(localStorage.getItem("dq_m_gal")) || null; } catch (e) { return null; } };
  let S = ld() || { mode: "work", cur: 0, r: {} };
  const sv = () => { try { localStorage.setItem("dq_m_gal", JSON.stringify(S)); } catch (e) {} };
  let left = 0, iv = 0, run = false;
  const fmt = t => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
  const setT = t => { clearInterval(iv); run = false; left = t; const el = box.querySelector(".gl-t b"); if (el) el.textContent = fmt(left); };
  const card = (g, big) => { const t = T[g.id]; return `<div class="gl-c${big ? " big" : ""}" style="--c:${g.color}"><div class="gl-top"><b>${g.name} тобы</b><span>${t.goal}</span></div><h3>${t.ttl}</h3>
    <ol>${t.steps.map(x => `<li>${x}</li>`).join("")}</ol><div class="gl-say">🗣 <b>Қорғау үлгісі:</b> ${t.say}</div>
    <div class="gl-d"><b>Дескриптор:</b> ${t.d.map(x => `<span>✔ ${x}</span>`).join("")}</div></div>`; };
  function draw() {
    const work = S.mode === "work", g = G[S.cur];
    box.innerHTML = `<div class="gl-bar"><div class="gl-steps"><button data-gm="work" class="${work ? "on" : ""}">1. Постер жасау · 6 мин</button><button data-gm="tour" class="${work ? "" : "on"}">2. «Музей экскурсиясы» · әр топ 2 мин</button></div>
      <div class="gl-t"><b>${fmt(work ? 360 : 120)}</b><button class="btn gold sm" id="glPlay">▶</button><button class="btn glass sm" id="glRe">↺</button></div></div>
      ${work ? `<div class="gl-g">${G.map(x => card(x)).join("")}</div>`
      : `<div class="gl-tour"><div class="gl-who">${G.map((x, i) => `<button data-gc="${i}" class="${i === S.cur ? "on" : ""}" style="--c:${x.color}">${x.name}</button>`).join("")}<small>Экскурсоводтар постерді 2 минутта таныстырады, қалғандары сұрақ қояды</small></div>
        ${card(g, true)}<div class="gl-r">${R.map((r, i) => `<button data-gr="${i}"><i>${r[0]}</i>${r[1]}<b>${(S.r[g.id] || [0, 0, 0])[i]}</b></button>`).join("")}</div>
        <div class="row gap"><button class="btn gold" id="glNext">${S.cur < G.length - 1 ? "Келесі топ →" : "🏁 Экскурсия аяқталды"}</button></div></div>`}`;
    setT(work ? 360 : 120);
  }
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.gm) { S.mode = b.dataset.gm; sv(); draw(); }
    else if (b.dataset.gc) { S.cur = +b.dataset.gc; sv(); draw(); }
    else if (b.dataset.gr) { const g = G[S.cur].id; S.r[g] = S.r[g] || [0, 0, 0]; S.r[g][+b.dataset.gr]++; sv(); draw(); }
    else if (b.id === "glNext") { if (S.cur < G.length - 1) { S.cur++; sv(); draw(); } else { const best = G.map(x => [x.id, (S.r[x.id] || []).reduce((a, c) => a + c, 0)]).sort((a, c) => c[1] - a[1])[0]; if (best && best[1] && typeof window.add === "function") window.add(best[0], 2); if (typeof window.confetti === "function") window.confetti(120); if (typeof window.toast === "function") window.toast("🖼 Экскурсия аяқталды!"); } }
    else if (b.id === "glPlay") { if (run) { clearInterval(iv); run = false; b.textContent = "▶"; return; } run = true; b.textContent = "⏸"; iv = setInterval(() => { left = Math.max(0, left - 1); const el = box.querySelector(".gl-t b"); if (el) el.textContent = fmt(left); if (!left) { clearInterval(iv); run = false; b.textContent = "▶"; if (typeof window.toast === "function") window.toast("⏰ Уақыт бітті!"); } }, 1000); }
    else if (b.id === "glRe") draw(); });
  draw();
})();

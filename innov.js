/* ── Жаңа форматтағы әдістер: «Жамбылдың Telegram-арнасы», «Подкаст студиясы», «1916: жаңалықтар студиясы», «Әдеби сот» ── */
(function () {
  const $ = s => document.querySelector(s), esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const G = DATA.groups, GN = {}, GC = {}; G.forEach(g => { GN[g.id] = g.name; GC[g.id] = g.color; });
  const ls = (k, d) => { try { const v = localStorage.getItem("dq_i_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem("dq_i_" + k, JSON.stringify(v)); } catch (e) {} };
  const star = (g, n = 1) => { if (typeof window.add === "function") window.add(g, n); };
  const boom = n => { if (typeof window.confetti === "function") window.confetti(n); };
  const toast = m => { if (typeof window.toast === "function") window.toast(m); };
  const clean = l => l.replace(/[{}]/g, "");
  const LINES = DATA.poem.flat().map(clean);
  const KEY = [0, 1, 2, 3, 5, 7, 11, 14, 19, 23, 31, 47, 63, 79, 95, 99].map(i => LINES[i]).filter(Boolean);
  const pz = g => (window.PZ ? window.PZ(g) : "");

  /* ═════ 1. «Жамбылдың Telegram-арнасы» ═════ */
  (() => {
    const box = $("#tgBox"); if (!box) return;
    const FACETS = DATA.author.map(a => a[0]);
    const EMO = ["😢", "😠", "💪", "🕊", "🔥", "🙏"];
    const READERS = ["Бекболат", "Сүйінбай рухы", "Ұзынағаш ауылы", "Қарғалы жігіттері", "Жетісу халқы", "Саттар", "Апа", "Жас ақын"];
    const REPLY = ["Ақын, сөзіңіз — халықтың жүрегі!", "Дәл айттыңыз, ел қайғысы осы.", "Жырыңыз бізге күш береді 💪", "Азаттыққа үн қосамыз!", "Бұл жол жүрекке жетті…", "Ақын — халықтың адал үні!"];
    let S = ls("tg", { posts: [], q: "", f: "", e: "💪", txt: "" });
    const seed = () => [{ q: LINES[0] + " / " + LINES[1], f: FACETS[0] || "Куәгер ақын", e: "😠", txt: "Бүгін ауылға суық хабар жетті. Мен үндемей қала алмаймын.", lk: 1916, cm: [["Жетісу халқы", "Ақын, сізбен біргеміз!"]], g: "", t: "1916 · 25 маусым" }];
    if (!S.posts.length) S.posts = seed();
    function draw(anim) {
      box.innerHTML = `<div class="g-head"><h3>📱 «Жамбылдың Telegram-арнасы» — автор бейнесі</h3><p>Ақынның атынан пост жазыңдар: өлеңнен <b>дәлел жолды</b> таңдап, ақынның <b>бір қырын</b> (тег) белгілеп, оның көңіл күйін бір-екі сөйлеммен жазыңдар. Пост жарияланғанда оқырмандар жауап береді!</p></div>
      <div class="tg"><div class="tg-phone"><div class="tg-head"><div class="tg-ava">Ж</div><div><b>Жамбыл Жабаев ✔</b><small>${(1916 + S.posts.length * 47).toLocaleString("ru")} жазылушы · арна</small></div><span>🔔</span></div>
        <div class="tg-feed" id="tgFeed">${S.posts.map((p, i) => `<div class="tg-post${anim && i === S.posts.length - 1 ? " nw" : ""}">${p.g ? `<div class="tg-by" style="--c:${GC[p.g] || "#1f5fa8"}">${pz(p.g)} ${GN[p.g] || ""} тобы жазды</div>` : ""}
          <blockquote>${esc(p.q)}</blockquote><p>${esc(p.txt)}</p><div class="tg-tag">#${esc(p.f.replace(/\s+/g, "_"))} ${p.e}</div>
          <div class="tg-meta"><span>👍 ${p.lk}</span><span>🔥 ${Math.round(p.lk / 3)}</span><span>😢 ${Math.round(p.lk / 5)}</span><em>${p.t}</em></div>
          ${p.cm.map(c => `<div class="tg-cm"><b>${esc(c[0])}</b>${esc(c[1])}</div>`).join("")}</div>`).join("")}</div></div>
       <div class="tg-make"><h4>✍️ Жаңа пост</h4>
        <label>1. Дәлел жол (өлеңнен)</label><select id="tgQ"><option value="">— жолды таңдаңыз —</option>${KEY.map(l => `<option ${S.q === l ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>
        <label>2. Ақынның қыры (тег)</label><div class="tg-chips">${FACETS.map(f => `<button data-tf="${esc(f)}" class="${S.f === f ? "on" : ""}">#${esc(f)}</button>`).join("")}</div>
        <label>3. Көңіл күйі</label><div class="tg-emo">${EMO.map(e => `<button data-te="${e}" class="${S.e === e ? "on" : ""}">${e}</button>`).join("")}</div>
        <label>4. Ақынның сөзі (1–2 сөйлем)</label><textarea id="tgT" maxlength="160" placeholder="Мысалы: Халқымның көз жасын көріп, жырмен үн қатамын…">${esc(S.txt)}</textarea>
        <div class="tg-who"><small>Қай топ жариялайды?</small>${G.map(g => `<button data-tg="${g.id}" style="--c:${g.color}">${pz(g.id)}${g.name}</button>`).join("")}</div>
        <button class="btn glass sm" id="tgClr">↺ Арнаны тазалау</button></div></div>`;
      const f = $("#tgFeed"); if (f) f.scrollTop = f.scrollHeight;
    }
    box.addEventListener("change", e => { if (e.target.id === "tgQ") { S.q = e.target.value; sv("tg", S); } });
    box.addEventListener("input", e => { if (e.target.id === "tgT") { S.txt = e.target.value; sv("tg", S); } });
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.tf) { S.f = b.dataset.tf; } else if (b.dataset.te) { S.e = b.dataset.te; }
      else if (b.dataset.tg) { if (!S.q || !S.f || !S.txt.trim()) { toast("Жол, тег және ақынның сөзі керек ✍️"); return; }
        const p = { q: S.q, f: S.f, e: S.e, txt: S.txt.trim(), lk: 0, cm: [], g: b.dataset.tg, t: "қазір" }; S.posts.push(p); S.q = ""; S.f = ""; S.txt = ""; sv("tg", S); draw(true); boom(40); star(b.dataset.tg, 1);
        let n = 0; const iv = setInterval(() => { p.lk += 37 + Math.floor(Math.random() * 60); if (n % 2 === 0 && p.cm.length < 3) p.cm.push([READERS[Math.floor(Math.random() * READERS.length)], REPLY[Math.floor(Math.random() * REPLY.length)]]); n++; sv("tg", S); draw(); if (n > 6) clearInterval(iv); }, 700); return; }
      else if (b.id === "tgClr") { S = { posts: seed(), q: "", f: "", e: "💪", txt: "" }; }
      sv("tg", S); draw(); });
    draw();
  })();

  /* ═════ 2. «Подкаст студиясы» ═════ */
  (() => {
    const box = $("#podBox"); if (!box) return;
    const ST = [0, 4, 6, 9, 12].filter(i => DATA.poem[i]);
    let si = 0, rec = null, chunks = [], an = null, raf = 0, eps = [], t0 = 0, tick = 0;
    const hl = l => { const w = clean(l).split(/\s+/); return w.map(x => `<span>${esc(x)}</span>`).join(" "); };
    function draw() { const st = DATA.poem[ST[si]];
      box.innerHTML = `<div class="g-head"><h3>🎙 «Жыр үні» подкаст студиясы</h3><p>Шумақты микрофонға мәнерлеп оқып, жазып алыңдар. Қайталанатын сөздерге (анафора, эпифора) дауыспен екпін түсіріңдер, сосын тыңдап, сынып бағалайды. Подкастың соңында: «Бұл шумақта … қайталанады, себебі …» деп түсіндіріңдер.</p></div>
      <div class="pd"><div class="pd-desk"><div class="pd-cover"><div class="pd-art"></div><div><small>ПОДКАСТ · 1916</small><b>«Жыр үні»</b><span>${si + 1}-эпизод</span></div></div>
        <div class="pd-prompt">${st.map(l => `<p>${hl(l)}</p>`).join("")}</div>
        <div class="pd-nav"><button class="btn glass sm" data-ps="-1">← Шумақ</button><span>${si + 1}/${ST.length}</span><button class="btn glass sm" data-ps="1">Шумақ →</button></div></div>
       <div class="pd-studio"><div class="pd-on${rec ? " live" : ""}"><i></i>${rec ? "ЭФИРДЕ" : "СТУДИЯ"}</div><canvas id="pdWave" width="600" height="150"></canvas><div class="pd-time" id="pdTime">00:00</div>
        <button class="pd-rec${rec ? " on" : ""}" id="pdRec">${rec ? "■" : "●"}</button><small>${rec ? "Тоқтату үшін басыңыз" : "Жазу үшін басыңыз (микрофонға рұқсат беріңіз)"}</small>
        <div class="pd-eps">${eps.map((e, k) => `<div class="pd-ep" style="--c:${GC[e.g] || "#1f5fa8"}"><b>🎧 ${k + 1}-эпизод · ${e.g ? GN[e.g] : ""}</b><audio controls src="${e.u}"></audio><div class="pd-rate">${["⭐", "⭐⭐", "⭐⭐⭐"].map((r, j) => `<button data-pr="${k}:${j + 1}">${r}</button>`).join("")}</div></div>`).join("") || `<p class="muted">Әзірге эпизод жоқ</p>`}</div>
        <div class="tg-who"><small>Қай топ жазып жатыр?</small>${G.map(g => `<button data-pg="${g.id}" class="${box.dataset.g === g.id ? "on" : ""}" style="--c:${g.color}">${pz(g.id)}${g.name}</button>`).join("")}</div></div></div>`;
      idle();
    }
    function idle() { const c = $("#pdWave"); if (!c || an) return; const x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); x.fillStyle = "rgba(255,200,61,.35)"; for (let i = 0; i < 60; i++) { const h = 6 + Math.abs(Math.sin(i * .5)) * 16; x.fillRect(i * 10 + 2, 75 - h / 2, 6, h); } }
    function wave() { const c = $("#pdWave"); if (!c || !an) return; const x = c.getContext("2d"), d = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(d); x.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < 60; i++) { const v = d[i * 2] / 255, h = 6 + v * 140; const g = x.createLinearGradient(0, 75 - h / 2, 0, 75 + h / 2); g.addColorStop(0, "#ffc83d"); g.addColorStop(1, "#ff6a3d"); x.fillStyle = g; x.fillRect(i * 10 + 2, 75 - h / 2, 6, h); }
      const s = Math.floor((performance.now() - t0) / 1000), el = $("#pdTime"); if (el) el.textContent = `00:${String(s).padStart(2, "0")}`; raf = requestAnimationFrame(wave); }
    async function start() { try { const ms = await navigator.mediaDevices.getUserMedia({ audio: true }); const ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(ms).connect(an);
        rec = new MediaRecorder(ms); chunks = []; rec.ondataavailable = e => chunks.push(e.data); rec.onstop = () => { ms.getTracks().forEach(t => t.stop()); ac.close(); an = null; cancelAnimationFrame(raf);
          eps.push({ u: URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })), g: box.dataset.g || "" }); rec = null; draw(); boom(30); toast("🎧 Эпизод дайын — тыңдаймыз!"); };
        rec.start(); t0 = performance.now(); draw(); wave(); } catch (e) { toast("Микрофонға рұқсат жоқ — браузерде рұқсат беріңіз"); } }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.id === "pdRec") { if (rec) rec.stop(); else start(); }
      else if (b.dataset.ps) { si = (si + +b.dataset.ps + ST.length) % ST.length; draw(); }
      else if (b.dataset.pg) { box.dataset.g = b.dataset.pg; draw(); }
      else if (b.dataset.pr) { const [k, n] = b.dataset.pr.split(":").map(Number); const g = eps[k] && eps[k].g; if (g) star(g, n >= 3 ? 2 : 1); boom(20 * n); toast("⭐".repeat(n) + " — сынып бағалады!"); } });
    draw();
  })();

  /* ═════ 3. «1916: жаңалықтар студиясы» ═════ */
  (() => {
    const box = $("#newsBox"); if (!box) return;
    const HEAD = ["ШҰҒЫЛ: патша жарлығы шықты — 19 бен 43 жас аралығындағы ер азаматтар тыл жұмысына алынады", "ЖЕТІСУ: халық жарлыққа қарсы көтерілді", "ВЕРНЫЙ: жандаралдар «қара тізім» жасауда", "ҰЗЫНАҒАШ: 70 жастағы ақын Жамбыл жыр шығарды", "ҚАРҒАЛЫ: жігіттер атқа қонды"];
    const TICK = ["25 маусым 1916 · патша жарлығы", "400 000-ға жуық қазақ тыл жұмысына алынбақ", "Жетісудан 87 000 адам", "«Қара тізім» жасалуда", "Ақын: «Не боларын соңының кім біледі?»", "Бекболат, Саттар — халық батырлары"];
    const CUE = ["❓ Не болды?", "📅 Қашан?", "📍 Қайда? (Верный, Қарғалы, Самсы…)", "👥 Халық не деді?", "🎙 Ақын не деді? (өлеңнен бір жол)", "🧭 Бұл оқиға өлеңде қалай суреттелген?"];
    let S = ls("news", { h: 0, rep: "", g: "", live: false });
    function draw() {
      box.innerHTML = `<div class="g-head"><h3>📺 «1916: жаңалықтар студиясы» — өлең мен тарих</h3><p>Тайм-машина! Топ 1916 жылғы тілшілерге айналады: жаңалықты 6 сұрақ бойынша 1 минутта жеткізеді, ақынның жырынан бір жол келтіреді. Сынып — көрермен, «лайк» береді.</p></div>
      <div class="nw"><div class="nw-tv${S.live ? " live" : ""}"><div class="nw-scr"><div class="nw-bg"></div><div class="nw-logo">ЖЕТІСУ ТВ<small>1916</small></div><div class="nw-on"><i></i>${S.live ? "ТІКЕЛЕЙ ЭФИР" : "ЭФИРГЕ ДАЙЫНДЫҚ"}</div>
          <div class="nw-flash">⚡ ШҰҒЫЛ ЖАҢАЛЫҚ</div>
          <div class="nw-lower"><b>${esc(HEAD[S.h])}</b><span>🎤 Тілші: ${esc(S.rep || "…")} ${S.g ? "· " + GN[S.g] + " тобы" : ""}</span></div>
          <div class="nw-tick"><div>${[...TICK, ...TICK].map(t => `<span>● ${esc(t)}</span>`).join("")}</div></div><div class="nw-time" id="nwT">${S.live ? "01:00" : ""}</div></div>
        <div class="nw-stand"></div></div>
       <div class="nw-side"><h4>🗞 Тақырып таңдаңыз</h4>${HEAD.map((h, k) => `<button class="nw-h${k === S.h ? " on" : ""}" data-nh="${k}">${esc(h)}</button>`).join("")}
        <h4>🎤 Тілші</h4><input id="nwRep" maxlength="30" placeholder="Тілшінің аты" value="${esc(S.rep)}">
        <div class="tg-who">${G.map(g => `<button data-ng="${g.id}" class="${S.g === g.id ? "on" : ""}" style="--c:${g.color}">${pz(g.id)}${g.name}</button>`).join("")}</div>
        <h4>📋 Тілшінің жоспары</h4><ol class="nw-cue">${CUE.map(c => `<li>${c}</li>`).join("")}</ol>
        <div class="row gap"><button class="btn gold" id="nwGo">${S.live ? "■ Эфирді аяқтау" : "🎬 Эфирді бастау"}</button><button class="btn glass" id="nwLike">❤️ Көрермен лайкы</button></div></div></div>`;
    }
    let iv = 0;
    box.addEventListener("input", e => { if (e.target.id === "nwRep") { S.rep = e.target.value; sv("news", S); const l = box.querySelector(".nw-lower span"); if (l) l.textContent = `🎤 Тілші: ${S.rep || "…"} ${S.g ? "· " + GN[S.g] + " тобы" : ""}`; } });
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.nh) S.h = +b.dataset.nh; else if (b.dataset.ng) S.g = b.dataset.ng;
      else if (b.id === "nwGo") { S.live = !S.live; clearInterval(iv); if (S.live) { let t = 60; sv("news", S); draw(); iv = setInterval(() => { t--; const el = $("#nwT"); if (el) el.textContent = `00:${String(t).padStart(2, "0")}`; if (t <= 0) { clearInterval(iv); S.live = false; sv("news", S); draw(); toast("📺 Эфир аяқталды!"); } }, 1000); return; } }
      else if (b.id === "nwLike") { boom(25); if (S.g) star(S.g, 1); toast("❤️ Көрермендер ұнатты!"); return; }
      sv("news", S); draw(); });
    draw();
  })();

  /* ═════ 4. «Әдеби сот» ═════ */
  (() => {
    const box = $("#trialBox"); if (!box) return;
    const EV = DATA.court.map(c => { const m = c.q.match(/«(.+)»/); return { line: m ? m[1] : c.q, q: c.q.replace(/«.+»\s*—?\s*/, ""), o: c.o, a: c.a, e: c.e }; });
    let S = ls("trial", { open: null, acc: {}, yes: 0, no: 0, verdict: false });
    const ROLES = [["👩‍⚖️", "Төреші", "мұғалім"], ["⚖️", "Айыптаушы", "Іле тобы"], ["🛡", "Қорғаушы", "Шу тобы"], ["🎙", "Куә — Жамбыл", "Қарғалы тобы"], ["👥", "Алқабилер", "бүкіл сынып"]];
    function draw() { const n = Object.values(S.acc).filter(Boolean).length;
      box.innerHTML = `<div class="g-head"><h3>⚖️ «Әдеби сот» · Іс №1916: Халық «Зілді бұйрыққа» қарсы</h3><p>Айыптаушы жарлықтың әділетсіздігін өлеңнен <b>дәлелмен</b> көрсетеді, қорғаушы жауап береді, куә-Жамбыл жыр жолын оқиды. Әр дәлел — өлең жолы: ондағы <b>көркемдегіш құралды</b> дұрыс атағанда ғана дәлел қабылданады. Соңында алқабилер дауыс береді.</p></div>
      <div class="tr-roles">${ROLES.map(r => `<span><i>${r[0]}</i><b>${r[1]}</b><small>${r[2]}</small></span>`).join("")}</div>
      <div class="tr"><div class="tr-ev"><h4>📂 Дәлелдер (${n}/${EV.length} қабылданды)</h4><div class="tr-cards">${EV.map((v, k) => `<button class="tr-card${S.acc[k] ? " acc" : ""}${S.acc[k] === false ? " rej" : ""}${S.open === k ? " on" : ""}" data-te="${k}"><small>№${k + 1} дәлел</small>«${esc(v.line)}»${S.acc[k] ? `<em>ҚАБЫЛДАНДЫ</em>` : ""}</button>`).join("")}</div></div>
       <div class="tr-desk">${S.open != null ? (() => { const v = EV[S.open]; return `<div class="tr-q"><small>№${S.open + 1} дәлел · куә оқиды</small><blockquote>«${esc(v.line)}»</blockquote><b>${esc(v.q || "Бұл жолда қандай көркемдегіш құрал бар?")}</b>
          <div class="cp-o">${v.o.map((o, i) => `<button data-to="${i}" class="${S.acc[S.open] != null ? (i === v.a ? "ok" : "") : ""}" ${S.acc[S.open] != null ? "disabled" : ""}>${"АӘБ"[i]}. ${esc(o)}</button>`).join("")}</div>${S.acc[S.open] != null ? `<p class="tr-e">${S.acc[S.open] ? "✅" : "❌"} ${esc(v.e)}</p>` : ""}</div>`; })() : `<div class="tr-hint">👈 Дәлелді таңдаңыз — куә жолды оқиды, айыптаушы құралды атайды</div>`}
        <div class="tr-jury"><h4>👥 Алқабилер шешімі: жарлық әділетті ме?</h4><div class="tr-vote"><button data-tv="no">❌ Әділетсіз <b>${S.no}</b></button><button data-tv="yes">✔ Әділетті <b>${S.yes}</b></button></div>
         <div class="tr-meter"><i style="width:${S.no + S.yes ? S.no / (S.no + S.yes) * 100 : 50}%"></i></div>
         <button class="btn gold" id="trV">🔨 Үкім шығару</button><button class="btn glass sm" id="trR">↺ Жаңа сот</button></div></div></div>
      ${S.verdict ? `<div class="tr-verdict" id="trVd"><div><div class="tr-gavel">🔨</div><b>ҮКІМ</b><p>${S.no >= S.yes ? "Алқабилер «Зілді бұйрықты» <u>әділетсіз</u> деп тапты. Ақын Жамбыл — халықтың адал үні, оның жыры — азаттыққа шақыру." : "Алқабилердің көбі жарлықты әділетті деп санады. Өлеңнен тағы дәлел іздеп, ақынның үнін қайта тыңдайық!"}</p><small>${n} дәлел қабылданды · ${S.no + S.yes} алқаби дауыс берді</small><button class="btn gold" id="trClose">Жабу</button></div></div>` : ""}`;
    }
    box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.te != null) S.open = +b.dataset.te;
      else if (b.dataset.to != null && S.open != null && S.acc[S.open] == null) { const ok = +b.dataset.to === EV[S.open].a; S.acc[S.open] = ok; if (ok) { boom(40); toast("📂 Дәлел қабылданды!"); } else toast("Дәлел қабылданбады — құралды қайта ойлаңдар"); }
      else if (b.dataset.tv) { S[b.dataset.tv]++; }
      else if (b.id === "trV") { S.verdict = true; boom(140); }
      else if (b.id === "trClose") S.verdict = false;
      else if (b.id === "trR") S = { open: null, acc: {}, yes: 0, no: 0, verdict: false };
      sv("trial", S); draw(); });
    draw();
  })();
})();

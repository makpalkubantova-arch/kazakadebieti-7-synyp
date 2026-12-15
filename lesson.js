/* Жамбыл «Зілді бұйрық» — 7 «А» сынып, қазақ әдебиеті — интерактивті сабақ */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { const v = localStorage.getItem("dq_" + k); const p = v ? JSON.parse(v) : null; return p == null ? d : p; } catch { return d; } }, set(k, v) { try { localStorage.setItem("dq_" + k, JSON.stringify(v)); } catch {} } };
/* «Тақтаға сілтеме»: #roster=… арқылы келген тізімді сақтап, сілтемені тазалау (сервер оны көрмейді) */
(() => { const h = location.hash; if (!h.startsWith("#roster=")) return;
  try { const s = h.slice(8).replace(/-/g, "+").replace(/_/g, "/"), L = JSON.parse(decodeURIComponent(escape(atob(s + "===".slice((s.length + 3) % 4)))));
    const D = Array.isArray(L) ? { n: L, l: [] } : L; if (D && Array.isArray(D.n) && D.n.length) { D.n = D.n.flatMap(x => String(x).split(/\r?\n/)).map(x => x.trim()).filter(Boolean); const same = JSON.stringify(store.get("names", [])) === JSON.stringify(D.n); store.set("names", D.n); store.set("leaders", (D.l || []).map(String)); if (!same) { store.set("grp", null); store.set("called", []); } store.set("rosterNew", D.n.length); } } catch {}
  history.replaceState(null, "", location.pathname + "#home"); })();
const ST = DATA.stages, PC = DATA.phaseColors, PN = DATA.phases, G = DATA.groups;
const GC = Object.fromEntries(G.map(g => [g.id, g.color])), GN = Object.fromEntries(G.map(g => [g.id, g.name])), ZN = { uly: "Ұлы жүз", orta: "Орта жүз", kishi: "Кіші жүз" };
const dur = s => s.t[1] - s.t[0];
const IC = { "🏁": "1f3c1", "🛖": "1f6d6", "📝": "1f4dd", "🌏": "1f30f", "🪜": "1fa9c", "🧩": "1f9e9", "⚡": "26a1", "💬": "1f4ac", "👑": "1f451", "🦌": "1f98c", "🐎": "1f40e", "⛓️": "26d3-fe0f", "🧬": "1f9ec", "⬜": "2b1c", "⚖️": "2696-fe0f", "🤝": "1f91d", "🕊": "1f54a-fe0f", "📍": "1f4cd", "🌳": "1f333", "✨": "2728", "🏆": "1f3c6", "📋": "1f4cb", "📖": "1f4d6", "🎓": "1f393", "✈️": "2708-fe0f", "🗺": "1f5fa-fe0f", "🌍": "1f30d" };
Object.assign(IC, {"🎼": "../icons3d/dombra", "📜": "../icons3d/scroll", "🎬": "../icons3d/film", "📖": "../icons3d/book", "🧩": "../icons3d/quill", "💎": "../icons3d/ring", "🎤": "../icons3d/aitys", "🏆": "../icons3d/trophy", "🛖": "../icons3d/flag", "🏁": "../icons3d/seal"});
const icon = (e, c = "ico3d") => IC[e] ? `<img class="${c}" src="icons/${IC[e]}.webp" alt="" draggable="false">` : e;
let cur = 0;

/* тост, конфетти */
let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400); }
const cv = $("#confetti"), cx = cv.getContext("2d"); let parts = [], run = false;
function confetti(n = 140) {
  cv.width = innerWidth; cv.height = innerHeight; const cols = ["#1e8cf0", "#0fb5a3", "#ffce52", "#f78c14", "#12a86f", "#53abea"];
  for (let i = 0; i < n; i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 4, s: 6 + Math.random() * 8, c: cols[i % 6], r: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 120 + Math.random() * 60 });
  if (!run) { run = true; requestAnimationFrame(tick); }
}
function tick() { cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(p => p.life-- > 0);
  for (const p of parts) { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.life / 40); cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore(); }
  if (parts.length) requestAnimationFrame(tick); else { run = false; cx.clearRect(0, 0, cv.width, cv.height); } }

/* фон: көпіршіктер, күн, қыран */
(() => { const b = $(".bubbles"); for (let i = 0; i < 18; i++) { const s = 10 + Math.random() * 34; const e = document.createElement("span"); e.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${14 + Math.random() * 18}s;animation-delay:${-Math.random() * 30}s`; b.append(e); } })();
$("#bgSun").innerHTML = `<defs><radialGradient id="sgS"><stop offset="0" stop-color="#d1dfed"/><stop offset=".6" stop-color="#ffc534"/><stop offset="1" stop-color="#ffba0a"/></radialGradient></defs><g class="rays">${Array.from({ length: 32 }, (_, i) => `<path d="M-5 -50 L0 ${i % 2 ? -88 : -104} L5 -50Z" fill="#ffc534" transform="rotate(${i * 360 / 32})"/>`).join("")}</g><circle r="44" fill="url(#sgS)"/>`;
$("#eaglePath").setAttribute("d", "M200 70 C185 60 170 52 150 50 C120 46 90 40 60 26 C40 17 20 12 0 14 C30 22 55 34 75 46 C95 58 120 66 150 70 C165 72 178 76 186 82 L192 100 L200 116 L208 100 L214 82 C222 76 235 72 250 70 C280 66 305 58 325 46 C345 34 370 22 400 14 C380 12 360 17 340 26 C310 40 280 46 250 50 C230 52 215 60 200 70Z M200 52 a10 10 0 1 1 0.1 0Z");

/* фон: киіз үйдің іші — алтын шаңырақ, уықтар, кереге, жарық */
(() => { const W = 1600, H = 900, X = 800, Y = -60; let u = "", rays = "", k = "";
  for (let i = 0; i <= 34; i++) { const t = i / 34, ex = -260 + t * (W + 520), ey = 600 + Math.sin(t * Math.PI) * 40, qx = X + (ex - X) * .55, qy = 120 + Math.abs(ex - X) * .05;
    u += `<path d="M${X + (ex - X) * .09} ${Y + 150} Q${qx.toFixed(0)} ${qy.toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}"/>`; }
  for (let i = 0; i < 9; i++) { const a = (-60 + i * 15) * Math.PI / 180; rays += `<path d="M${X} ${Y + 90} L${(X + Math.sin(a - .05) * 1200).toFixed(0)} ${(Y + Math.cos(a - .05) * 1200).toFixed(0)} L${(X + Math.sin(a + .05) * 1200).toFixed(0)} ${(Y + Math.cos(a + .05) * 1200).toFixed(0)}Z"/>`; }
  for (let x = -260; x < W + 260; x += 86) k += `<line x1="${x}" y1="640" x2="${x + 260}" y2="${H}"/><line x1="${x + 260}" y1="640" x2="${x}" y2="${H}"/>`;
  const kul = Array.from({ length: 6 }, (_, i) => `<path d="M${X - 150} ${Y + 90} Q${X} ${Y + 300 - i * 20} ${X + 150} ${Y + 90}" transform="rotate(${i * 30 - 75} ${X} ${Y + 90})"/>`).join("");
  $(".bg").insertAdjacentHTML("afterbegin", `<svg class="nomad-bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice"><defs>
    <radialGradient id="nbS" cx="50%" cy="0%" r="95%"><stop offset="0" stop-color="#c5d7e9"/><stop offset=".18" stop-color="#53abea"/><stop offset=".45" stop-color="#1a88d6"/><stop offset=".75" stop-color="#156dac"/><stop offset="1" stop-color="#52060e"/></radialGradient>
    <linearGradient id="nbU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5cce3"/><stop offset=".5" stop-color="#3e74ba"/><stop offset="1" stop-color="#183a66"/></linearGradient>
    <linearGradient id="nbR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dce7f2" stop-opacity=".45"/><stop offset="1" stop-color="#dce7f2" stop-opacity="0"/></linearGradient>
    <linearGradient id="nbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9f3"/><stop offset=".45" stop-color="#ffce52"/><stop offset="1" stop-color="#2b5081"/></linearGradient>
    <linearGradient id="nbK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f91e3"/><stop offset="1" stop-color="#14659f"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#nbS)"/>
    <g fill="url(#nbR)" opacity=".55">${rays}</g>
    <g fill="none" stroke="url(#nbU)" stroke-width="15" stroke-linecap="round" opacity=".75">${u}</g>
    <g fill="none" stroke="#dee8f2" stroke-width="2.5" opacity=".35">${u}</g>
    <rect y="640" width="${W}" height="${H - 640}" fill="url(#nbK)"/>
    <g stroke="#ffce52" stroke-width="9" opacity=".55">${k}</g>
    <rect y="628" width="${W}" height="22" fill="#41a2e7"/><rect y="633" width="${W}" height="12" fill="url(#nbG)" opacity=".9"/>
    <g><circle cx="${X}" cy="${Y + 90}" r="160" fill="none" stroke="url(#nbG)" stroke-width="26"/><circle cx="${X}" cy="${Y + 90}" r="132" fill="#eef3f8" opacity=".55"/>
    <g fill="none" stroke="url(#nbG)" stroke-width="10">${kul}</g><circle cx="${X}" cy="${Y + 90}" r="172" fill="none" stroke="#1a3f70" stroke-width="5"/></g></svg>`); })();

/* бүйір мәзір, фазалар */
document.body.classList.add("has-side");
(() => { let ph = -1, html = "";
  ST.forEach((s, i) => {
    if (s.phase !== ph) { ph = s.phase; if (ph > 0) { const it = ST.filter(x => x.phase === ph); html += `<h4 style="--c:${PC[ph]}">${PN[ph]}<span>${it[0].t[0]}–${it[it.length - 1].t[1]} мин</span></h4>`; } }
    html += `<button class="si" data-i="${i}" style="--c:${PC[s.phase]}"><span class="i">${icon(s.ico)}</span><span>${s.label}</span><small>${dur(s) ? `${s.t[0]}–${s.t[1]}′` : ""}</small></button>`;
  });
  $("#sideList").innerHTML = html;
  $$("#sideList .si").forEach(b => b.onclick = () => { go(ST[+b.dataset.i].id); document.body.classList.remove("side-open"); });
  $("#phasebar").innerHTML = [1, 2, 3].map(p => { const it = ST.filter(x => x.phase === p); return `<button class="ph" data-p="${p}" style="--c:${PC[p]}"><span class="fill" style="background:${PC[p]}"></span><span class="nm">${PN[p]}</span><span class="mn">${it[0].t[0]}–${it[it.length - 1].t[1]}′</span></button>`; }).join("");
  $$("#phasebar .ph").forEach(b => b.onclick = () => go(ST.find(x => x.phase === +b.dataset.p).id));
})();
$("#sideToggle").onclick = () => document.body.classList.toggle("side-open");
$("#sideScrim").onclick = () => document.body.classList.remove("side-open");

/* кезең басы: әдіс, түрі, мұғалім сөзі, «Сен не істейсің?» */
const SIMG = {card:["puzzle","Үш топ — бір мозаика"],hw:["decree","1916 · Жарлық"],video:["riders","Жетісу, 1916"],read:["book","Жыр — ақынның үні"],new:["hero","Ақын — халықтың үні"],court:["ring","Сөз зергері"],quiz:["aitys","Айтыс — сөз сайысы"],rating:["trophy","Жыр дүлдүлі"],reflect:["flag","Азаттық туы"],fix:["book","Жұмыс парағы"]};
ST.forEach(s => {
  const m = DATA.meta[s.id], sec = $("#st-" + s.id); if (!sec) return; const hd = sec.querySelector(".stage-head"); if (!hd) return;
  hd.insertAdjacentHTML("beforeend", `<div class="big-badge" aria-hidden="true">${icon(s.ico, "ico3d big")}</div>`);
  if (!m) return;
  hd.classList.add("hd2"); const h2 = hd.querySelector("h2");
  h2.insertAdjacentHTML("beforebegin", `<div class="meta"><span>🧭 Әдіс: <b>${m.method}</b></span><span>👥 Түрі: <b>${m.type}</b></span>${m.crit !== "—" ? `<span>📒 ${m.crit}</span>` : ""}${m.book ? `<span>📖 ${m.book}</span>` : ""}<span>⏱ ${dur(s)} мин · ${s.t[0]}–${s.t[1]}′</span></div>`);
  h2.innerHTML = `<span class="ph2">${PN[s.phase]}:</span> ${h2.textContent}`;
  h2.insertAdjacentHTML("afterend", `<p class="say">🗣️ ${m.say}</p>`);
  hd.insertAdjacentHTML("afterend", `<div class="stu"><div class="q">📌 Тапсырма:</div>${m.stu.map((x, i) => `${i ? '<span class="ar">→</span>' : ""}<div class="step"><i>${i + 1}</i>${x}</div>`).join("")}${(SIMG[s.id] ? `<div class="stu-img" style="background-image:url(media/ai/${SIMG[s.id][0]}.jpg)"><span>${SIMG[s.id][1]}</span></div>` : "")}${m.pts ? `<div class="pts">⭐ ${m.pts}</div>` : ""}</div>`);
});

/* бір экран = бір кезең (GitHub-тағы ашық сабақтардағыдай): қадамдар сол жақта, тапсырма ортада, ұзын кезеңдер қойындыларға бөлінеді */
(() => { const TABS = {
    card: [["🔐 Ахуал: «Құпия сөз»", "#wordBox"], ["🎲 Топқа бөлу", ".grid.two"], ["🎯 Сабақ мақсаты", ".goals"]] };
  $$(".stage").forEach(sec => { if (sec.id === "st-home") return; const main = document.createElement("div"); main.className = "stage-main";
    [...sec.children].filter(c => !c.matches(".stage-head,.stu")).forEach(c => main.appendChild(c)); sec.appendChild(main);
    const st = sec.querySelector(".stu"); if (st) { st.querySelectorAll(".ar").forEach(a => a.remove()); const q = st.querySelector(".q"); if (q) q.textContent = "Қалай орындаймыз?"; }
    const T = TABS[sec.id.replace("st-", "")]; if (!T) return;
    const bar = document.createElement("div"); bar.className = "stabs"; bar.innerHTML = T.map(([n], i) => `<button data-t="${i}" class="${i ? "" : "on"}"><b>${i + 1}</b>${n}</button>`).join(""); main.prepend(bar);
    const show = i => { T.forEach(([, sel], k) => main.querySelectorAll(sel).forEach(el => { if (el.parentElement === main) el.classList.toggle("tab-off", k !== i); })); bar.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === i)); main.scrollTop = 0; dispatchEvent(new Event("resize")); };
    bar.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) show(+b.dataset.t); }); show(0);
    sec.showTab = show; });
  /* негізгі көрнекіліктерді бүкіл экранға үлкейту */
  const zoomOn = (el) => { if (!el || el.querySelector(":scope>.vz")) return; const b = document.createElement("button"); b.className = "vz"; b.type = "button"; b.textContent = "⤢ Үлкейту"; el.appendChild(b);
    b.addEventListener("click", e => { e.stopPropagation(); const on = el.classList.toggle("vbig"); b.textContent = on ? "✕ Жабу" : "⤢ Үлкейту"; document.body.classList.toggle("has-vbig", on); setTimeout(() => dispatchEvent(new Event("resize")), 60); }); };
  addEventListener("keydown", e => { if (e.key === "Escape") $$(".vbig>.vz").forEach(b => b.click()); });
})();

/* навигация */
function go(id, push = true) {
  const i = Math.max(0, ST.findIndex(s => s.id === id)); cur = i; const s = ST[i];
  $$(".stage").forEach(x => x.classList.toggle("active", x.id === "st-" + s.id));
  $$(".si").forEach((x, k) => { x.classList.toggle("on", k === i); x.classList.toggle("done", k < i); });
  $$(".ph").forEach(x => { const p = +x.dataset.p, it = ST.filter(y => y.phase === p), idx = it.findIndex(y => y.id === s.id);
    x.classList.toggle("on", p === s.phase); x.querySelector(".fill").style.transform = `scaleX(${p < s.phase ? 1 : p === s.phase ? (idx + 1) / it.length : 0})`; });
  $("#pgLabel").textContent = `${i + 1}/${ST.length} · ${s.label}`;
  document.body.classList.toggle("on-home", s.id === "home"); document.body.dataset.st = s.id;
  if (push) history.replaceState(null, "", "#" + s.id);
  scrollTo(0, 0); $$(".stage-main").forEach(m => m.scrollTop = 0); timerFor(s);
}
$$("[data-go]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); go(b.dataset.go); }));
$("#prevBtn").onclick = () => go(ST[Math.max(0, cur - 1)].id);
$("#nextBtn").onclick = () => { if (cur === ST.length - 1) { toast("🏁 Сабақ соңы. Рахмет!"); confetti(); return; } go(ST[cur + 1].id); };
addEventListener("keydown", e => { if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (e.key === "ArrowRight" || e.key === "PageDown") $("#nextBtn").click(); if (e.key === "ArrowLeft" || e.key === "PageUp") $("#prevBtn").click(); });
addEventListener("hashchange", () => go(location.hash.slice(1), false));
$("#fsBtn").onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch {} };

/* кезең таймері */
let tLeft = 0, tTotal = 0, tRun = false, tInt;
function timerFor(s) { clearInterval(tInt); tRun = false; $("#tPlay").textContent = "▶"; if (!dur(s)) { $("#timer").hidden = true; return; } $("#timer").hidden = false; tTotal = tLeft = dur(s) * 60; drawTimer(); }
function drawTimer() { const m = Math.floor(Math.abs(tLeft) / 60), s = Math.abs(tLeft) % 60;
  $("#tTime").textContent = (tLeft < 0 ? "+" : "") + `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  $("#tRing").style.strokeDashoffset = 327 * (1 - Math.max(0, tLeft) / tTotal);
  $("#timer").classList.toggle("warn", tLeft <= 60 && tLeft > 0); $("#timer").classList.toggle("over", tLeft <= 0); }
$("#tPlay").onclick = () => { tRun = !tRun; $("#tPlay").textContent = tRun ? "❚❚" : "▶"; clearInterval(tInt);
  if (tRun) tInt = setInterval(() => { tLeft--; drawTimer(); if (tLeft === 60) toast("⏳ 1 минут қалды!"); if (tLeft === 0) { toast("⏰ Уақыт бітті!"); confetti(40); } }, 1000); };
$("#tReset").onclick = () => timerFor(ST[cur]);
$("#tPlus").onclick = () => { tLeft += 60; tTotal = Math.max(tTotal, tLeft); drawTimer(); };

/* 45 минуттық сабақ сағаты */
let clk = store.get("clk", null), clkI;
function clkDraw() { if (!clk) { $("#clkTime").textContent = "00:00"; $("#clkPlan").textContent = "45 мин · бастау үшін ▶"; $("#clkBar").style.width = "0"; return; }
  const sec = Math.floor((Date.now() - clk) / 1000), m = Math.floor(sec / 60);
  $("#clkTime").textContent = `${String(m).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  const plan = ST.find(s => dur(s) && m >= s.t[0] && m < s.t[1]); const late = plan && ST.indexOf(plan) > cur; $("#clkPlan").textContent = plan ? (late ? "⚠ Кешігу: қазір «" + plan.label + "» болуы керек" : "Жоспар: " + plan.label) : m >= 45 ? "Сабақ аяқталды" : ""; $("#clkPlan").style.color = late ? "#ffb4a0" : "";
  $("#clkBar").style.width = Math.min(100, sec / 27) + "%"; }
$("#clkPlay").onclick = () => { clk = clk ? null : Date.now(); store.set("clk", clk); $("#clkPlay").textContent = clk ? "■" : "▶"; clkDraw(); };
if (clk) $("#clkPlay").textContent = "■"; clkDraw(); clkI = setInterval(clkDraw, 1000);


/* ── Топтардың мозаика белгісі (3D жылтыр пазл бөлігі) ── */
const PZD="M12 28H40C38 17 44 9 53 9C62 9 68 17 66 28H94V56C105 54 112 61 112 69C112 78 105 84 94 82V110H66C68 100 62 93 53 93C44 93 38 100 40 110H12V82C22 84 29 78 29 69C29 61 22 54 12 56Z";
function PZ(gid, cls = "") { const c = GC[gid] || "#1f8fe0", u = "pz" + gid + Math.random().toString(36).slice(2, 7);
  return `<svg class="pz ${cls}" viewBox="0 0 124 122" aria-hidden="true"><defs><linearGradient id="${u}a" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${c}" stop-opacity="0"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".78"/></linearGradient></defs>
  <path d="${PZD}" transform="translate(3 6)" fill="rgba(4,12,28,.45)"/><path d="${PZD}" fill="url(#${u}b)" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="${PZD}" fill="url(#${u}a)"/>
  <g fill="none" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"><path d="M53 86V70M53 70C53 54 39 50 36 58C34 65 43 67 45 61M53 70C53 54 67 50 70 58C72 65 63 67 61 61"/></g>
  <path d="M20 34Q30 30 40 33" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`; }
window.PZ = PZ; window.add = (k, n) => add(k, n); window.toast = toast; window.confetti = confetti;
/* топтардың жұлдыздары */
let score = store.get("score", { uly: 0, orta: 0, kishi: 0 });
function drawScore() { store.set("score", score);
  $("#gbar").innerHTML = G.map(g => `<div class="gchip" style="background:${g.color}"><button data-m="${g.id}" aria-label="азайту">−</button><span>${PZ(g.id)}${g.name}</span><b>⭐ ${score[g.id]}</b><button data-p="${g.id}" aria-label="қосу">+</button></div>`).join(""); }
$("#gbar").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.p) add(b.dataset.p, 1); if (b.dataset.m) add(b.dataset.m, -1); });
function add(k, n) { const before = score[k]; score[k] = Math.max(0, score[k] + n); drawScore(); window.__addHook && window.__addHook(k, score[k] - before); if (n > 0) toast(`${GN[k]} +${n} ⭐`); }
const _drawScore = drawScore;
drawScore();
const addBtns = n => G.map(g => `<button class="btn addg" style="background:${g.color}" data-add="${g.id}" data-n="${n}">${PZ(g.id)}${g.name} +${n}</button>`).join("");
document.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (!b) return; add(b.dataset.add, +b.dataset.n); b.closest(".addrow")?.querySelectorAll("button").forEach(x => x.disabled = true); confetti(50); });


/* ── «Азаттық мозаикасы»: әр жұлдыз — суреттің бір бөлігі ── */
(function () {
  const N = 24, COLS = 6; let owners = store.get("mosaic", []);
  const box = document.createElement("div"); box.className = "mz"; box.title = "Азаттық мозаикасы — басып үлкейт";
  box.innerHTML = `<div class="mz-h"><b>🧩 Азаттық мозаикасы</b><span id="mzN">0/${N}</span></div><div class="mz-g" id="mzG">${Array.from({ length: N }, (_, i) => `<i style="--x:${i % COLS};--y:${Math.floor(i / COLS)}"></i>`).join("")}</div><div class="mz-done" id="mzDone">✨ Азаттық суреті ашылды!</div>`;
  document.body.appendChild(box); box.addEventListener("click", () => box.classList.toggle("big"));
  const total = () => G.reduce((a, g) => a + score[g.id], 0);
  const order = (() => { let o = store.get("mzOrder", null); if (!o || o.length !== N) { o = Array.from({ length: N }, (_, i) => i).map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]); store.set("mzOrder", o); } return o; })();
  function draw(fly) { const t = Math.min(N, total()); while (owners.length > t) owners.pop();
    const cells = box.querySelectorAll(".mz-g i");
    cells.forEach((c, i) => { const k = order.indexOf(i), on = k < owners.length; c.classList.toggle("on", on); c.style.setProperty("--c", on ? GC[owners[k]] : "transparent"); });
    $("#mzN").textContent = `${owners.length}/${N}`; box.classList.toggle("done", owners.length >= N); store.set("mosaic", owners);
    if (fly) { const cell = cells[order[owners.length - 1]]; flyPiece(fly, cell); } }
  function flyPiece(gid, cell) { const chip = [...document.querySelectorAll("#gbar .gchip")][G.findIndex(g => g.id === gid)]; if (!chip || !cell) return;
    const a = chip.getBoundingClientRect(), b = cell.getBoundingClientRect(), el = document.createElement("div"); el.className = "mz-fly"; el.innerHTML = PZ(gid);
    el.style.left = a.left + a.width / 2 - 30 + "px"; el.style.top = a.top - 20 + "px"; document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px,${b.top + b.height / 2 - a.top - 10}px) scale(.35) rotate(360deg)`; el.style.opacity = ".9"; });
    setTimeout(() => { el.remove(); cell.classList.add("pop"); setTimeout(() => cell.classList.remove("pop"), 700); }, 1000); }
  const orig = window.__addHook = (k, n) => { if (n > 0) { for (let j = 0; j < n && owners.length < N; j++) owners.push(k); draw(k); if (owners.length >= N) { confetti(160); toast("🧩 Мозаика толық жиналды — азаттық туы желбіреді!"); } } else draw(); };
  draw();
})();

/* 0. Сынып тізімі, кездейсоқ топқа бөлу, тақтаға кездейсоқ шақыру */
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let NAMES = store.get("names", []), LEAD = store.get("leaders", []), GRP = store.get("grp", null), called = store.get("called", []);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
const roster = () => NAMES.length ? NAMES : Array.from({ length: +(store.get("clsN", 20)) }, (_, i) => `${i + 1}-оқушы`);
const groupOf = n => GRP ? Object.keys(GRP).find(k => GRP[k].includes(n)) : null;
function drawGroups() { $("#gcols").innerHTML = G.map(g => `<div class="gcol" style="--c:${g.color}"><b>${PZ(g.id)}${g.name} <small>${GRP ? GRP[g.id].length : 0}</small></b>${GRP ? GRP[g.id].map((n, i) => `<span class="gmv" data-n="${esc(n)}" title="Басқа топқа ауыстыру үшін басыңыз" style="animation-delay:${i * 60}ms">${LEAD.includes(n) ? "⭐ " : ""}${esc(n)}</span>`).join("") : `<em>Бөлінбеген</em>`}</div>`).join("")
  + (GRP ? `<p class="gcol-tip">💡 Оқушының атын басса, ол келесі топқа ауысады.</p>` : ""); }
$("#gcols").addEventListener("click", e => { const sp = e.target.closest(".gmv"); if (!sp || !GRP) return; const n = sp.dataset.n, from = groupOf(n), k = G.findIndex(g => g.id === from), to = G[(k + 1) % 3].id;
  GRP[from] = GRP[from].filter(x => x !== n); GRP[to].push(n); store.set("grp", GRP); drawGroups(); window.drawMarks && drawMarks(); toast(`${n} → «${GN[to]}»`); });
$("#grpGo").onclick = () => { const L = roster(), ld = shuffle(LEAD.filter(n => L.includes(n))), rest = shuffle(L.filter(n => !ld.includes(n))); GRP = { uly: [], orta: [], kishi: [] }; const og = shuffle(G.map(g => g.id)); ld.forEach((n, i) => GRP[og[i % 3]].push(n)); rest.forEach(n => { const g = [...og].sort((a, b) => GRP[a].length - GRP[b].length)[0]; GRP[g].push(n); }); store.set("grp", GRP); called = []; store.set("called", called); turn = 0; store.set("turn", 0); drawGroups(); window.drawMarks && drawMarks(); confetti(80); toast("🎲 Топтар кездейсоқ бөлінді!"); };
/* сынып тізімі: тазалау, файлдан жүктеу, файлға сақтау, тақтаға сілтеме */
const cleanNames = txt => { const out = [], seen = new Set();
  String(txt).split(/\r?\n/).forEach(line => { let cells = line.split(/\t|;/).map(c => c.trim()).filter(Boolean).filter(c => !/^[№#]?\s*\d+[.)]?$/.test(c));
    let n = cells.join(" ").replace(/^\s*[№#]?\d+\s*[.)\-–]?\s+/, "").replace(/\s+/g, " ").trim();
    if (!n || /^(аты|аты-жөні|оқушы(ның)? аты|фио|№|тізім|name)/i.test(n)) return;
    const k = n.toLocaleLowerCase("kk"); if (!seen.has(k)) { seen.add(k); out.push(n); } }); return out; };
const nmCount = () => { const n = cleanNames($("#namesTa").value).length; $("#namesCnt").textContent = n; };
$("#namesBtn").onclick = () => { $("#namesTa").value = NAMES.join("\n"); $("#leadIn").value = LEAD.join(", "); nmCount(); $("#namesInfo").textContent = NAMES.length ? `Сақталған: ${NAMES.length} оқушы` : ""; $("#names").hidden = false; };
$("#namesTa").addEventListener("input", nmCount);
$("#namesTa").addEventListener("paste", () => setTimeout(() => { $("#namesTa").value = cleanNames($("#namesTa").value).join("\n"); nmCount(); }, 0));
function setNames(list, split) {
  const old = new Set(NAMES); NAMES = list; store.set("names", NAMES);
  if (GRP) { const keep = new Set(NAMES); G.forEach(g => GRP[g.id] = GRP[g.id].filter(n => keep.has(n)));
    NAMES.filter(n => !old.has(n) && !groupOf(n)).forEach(n => { const g = [...G].sort((a, b) => GRP[a.id].length - GRP[b.id].length)[0]; GRP[g.id].push(n); }); store.set("grp", GRP); }
  called = called.filter(n => NAMES.includes(n)); store.set("called", called);
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}
  if (split) $("#grpGo").click(); else { drawGroups(); window.drawMarks && drawMarks(); }
}
const readLead = L => $("#leadIn").value.split(/[,;\n]/).map(x => x.trim()).filter(Boolean).map(x => L.find(n => n.toLocaleLowerCase("kk") === x.toLocaleLowerCase("kk")) || L.find(n => n.toLocaleLowerCase("kk").startsWith(x.toLocaleLowerCase("kk")))).filter(Boolean);
const saveNames = split => { const L = cleanNames($("#namesTa").value); LEAD = [...new Set(readLead(L))]; store.set("leaders", LEAD); setNames(L, split); $("#names").hidden = true; toast(`📝 ${L.length} оқушы сақталды${split ? " және топқа бөлінді" : ""}`); };
$("#namesSave").onclick = () => saveNames(false);
$("#namesSaveSplit").onclick = () => saveNames(true);
$("#namesFile").onchange = async e => { const f = e.target.files[0]; if (!f) return; e.target.value = ""; let txt = "";
  try { if (/\.(xlsx|xls)$/i.test(f.name)) { if (!window.XLSX) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "vendor/xlsx.mini.min.js"; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
      const wb = XLSX.read(await f.arrayBuffer(), { type: "array" }), rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false });
      txt = rows.map(r => r.filter(c => c != null && String(c).trim()).join("\t")).join("\n"); }
    else txt = await f.text();
    const L = cleanNames(txt); $("#namesTa").value = L.join("\n"); nmCount(); $("#namesInfo").textContent = `«${f.name}» файлынан ${L.length} оқушы алынды. Тексеріп, «Сақтау» батырмасын басыңыз.`; }
  catch { $("#namesInfo").textContent = "Файлды оқу мүмкін болмады. Тізімді көшіріп қойып көріңіз."; } };
$("#namesExport").onclick = () => { const L = cleanNames($("#namesTa").value); if (!L.length) return toast("Тізім бос");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + L.join("\r\n")], { type: "text/plain;charset=utf-8" })); a.download = "Synyp tizimi 7A.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
const b64u = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
$("#namesLink").onclick = async () => { const L = cleanNames($("#namesTa").value); if (!L.length) return toast("Тізім бос");
  const ld = readLead(L), url = location.origin + location.pathname + "#roster=" + b64u(JSON.stringify(ld.length ? { n: L, l: ld } : L));
  let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch {}
  $("#namesInfo").innerHTML = `${ok ? "✅ Сілтеме көшірілді." : "Сілтемені көшіріп алыңыз:"} Оны тақтадағы компьютерде бір рет ашыңыз — тізім өзі сақталады. Сілтемені тек өзіңіз пайдаланыңыз.<input class="nm-url" readonly value="${esc(url)}" onclick="this.select()">`; };

$("#namesClose").onclick = () => $("#names").hidden = true;

drawGroups();
/* шаңырақ дөңгелегі */
let lastPick = null, wRot = 0;
function drawWheelOld() { const L = roster(), n = L.length, cols = ["#41a2e7", "#ffbd15", "#1f9aa8", "#2e568a"];
  const seg = L.map((nm, i) => { const a0 = i / n * 360, a1 = (i + 1) / n * 360, r = 150, p = a => [170 + r * Math.sin(a * Math.PI / 180), 170 - r * Math.cos(a * Math.PI / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1), am = (a0 + a1) / 2;
    return `<path d="M170 170 L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z" fill="${cols[i % 4]}" stroke="#d7e3f0" stroke-width="1.5" opacity="${called.includes(nm) ? .45 : 1}"/><text transform="rotate(${am} 170 170)" x="170" y="${n > 24 ? 40 : 46}" text-anchor="middle" font-size="${n > 24 ? 10 : 12}" font-weight="800" fill="#fff">${esc(nm.length > 12 ? nm.slice(0, 11) + "…" : nm)}</text>`; }).join("");
  const uq = Array.from({ length: 16 }, (_, i) => `<line x1="170" y1="170" x2="${170 + 40 * Math.cos(i * Math.PI / 8)}" y2="${170 + 40 * Math.sin(i * Math.PI / 8)}" stroke="#1a3f70" stroke-width="3"/>`).join("");
  $("#wheel").innerHTML = `<svg viewBox="0 0 340 340" style="transform:rotate(${wRot}deg)"><circle cx="170" cy="170" r="160" fill="#0b2545" stroke="url(#P_gold)" stroke-width="10"/>${seg}<circle cx="170" cy="170" r="44" fill="#ffce52" stroke="#1a3f70" stroke-width="6"/>${uq}<circle cx="170" cy="170" r="14" fill="#1a3f70"/></svg>`; }
const SH_DEFS = `<defs><radialGradient id="shSky" cx=".5" cy=".5" r=".5" fx=".38" fy=".34"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#cfeeff"/><stop offset=".7" stop-color="#7cc3ef"/><stop offset="1" stop-color="#3f86c4"/></radialGradient><linearGradient id="shWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d08a4a"/><stop offset=".5" stop-color="#30598e"/><stop offset="1" stop-color="#173761"/></linearGradient><radialGradient id="shF" gradientUnits="userSpaceOnUse" cx="170" cy="170" r="162"><stop offset=".5" stop-color="#ecf2f8"/><stop offset="1" stop-color="#b0c9e1"/></radialGradient><radialGradient id="shR" gradientUnits="userSpaceOnUse" cx="170" cy="170" r="162"><stop offset=".5" stop-color="#389ee6"/><stop offset="1" stop-color="#1673b5"/></radialGradient><clipPath id="shClip"><circle cx="170" cy="170" r="70"/></clipPath></defs>`;
/* нағыз шаңырақ: аспан, күлдіреуіш, ағаш шеңбер, уықтар */
function shanCore(n, R1, R2) { const C = 170, P = (r, a) => [C + r * Math.sin(a * Math.PI / 180), C - r * Math.cos(a * Math.PI / 180)];
  const uyq = Array.from({ length: n }, (_, i) => { const a = i / n * 360, [x0, y0] = P(R1 - 2, a), [x1, y1] = P(R2 + 2, a), [bx, by] = P(R1 + 12, a), [hx, hy] = P(R1 - 2, a);
    return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#132e52" stroke-width="6" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#3c6fb2" stroke-width="2.4" stroke-linecap="round"/><circle cx="${bx}" cy="${by}" r="2.6" fill="#ffce52"/><circle cx="${hx}" cy="${hy}" r="3" fill="#091525"/>`; }).join("");
  const bar = (d) => `<path d="${d}" fill="none" stroke="#132e52" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d6904c" stroke-width="3.2" stroke-linecap="round"/>`;
  const kul = [-27, 0, 27].map(dx => bar(`M${C + dx} ${C - 74} Q${C + dx * 1.3} ${C} ${C + dx} ${C + 74}`) + bar(`M${C - 74} ${C + dx} Q${C} ${C + dx * 1.3} ${C + 74} ${C + dx}`)).join("");
  return `${uyq}<circle cx="${C}" cy="${C}" r="70" fill="url(#shSky)"/><g clip-path="url(#shClip)">${kul}</g><circle cx="${C}" cy="${C}" r="77" fill="none" stroke="url(#shWood)" stroke-width="15"/><circle cx="${C}" cy="${C}" r="69.5" fill="none" stroke="#0c1d34" stroke-width="2"/><circle cx="${C}" cy="${C}" r="84.5" fill="none" stroke="#0c1d34" stroke-width="2"/><circle cx="${C}" cy="${C}" r="77" fill="none" stroke="#ffce52" stroke-width="1.2" stroke-dasharray="3 9" opacity=".8"/>`; }
function drawWheel() { const L = roster(), n = L.length, C = 170, R1 = 86, R2 = 158, P = (r, a) => [C + r * Math.sin(a * Math.PI / 180), C - r * Math.cos(a * Math.PI / 180)];
  const seg = L.map((nm, i) => { const a0 = i / n * 360, a1 = (i + 1) / n * 360, am = (a0 + a1) / 2, [x0, y0] = P(R2, a0), [x1, y1] = P(R2, a1), [x2, y2] = P(R1, a1), [x3, y3] = P(R1, a0), big = a1 - a0 > 180 ? 1 : 0, red = i % 2;
    const lab = nm.length > 14 ? nm.slice(0, 13) + "…" : nm, fs = Math.min(n > 28 ? 9.5 : n > 20 ? 11 : 13, 50 / (lab.length * .6), (2 * Math.PI * 118 / n) * .62);
    return `<path d="M${x3} ${y3}L${x0} ${y0}A${R2} ${R2} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${R1} ${R1} 0 ${big} 0 ${x3} ${y3}Z" fill="url(#${red ? "shR" : "shF"})" opacity="${called.includes(nm) ? .38 : 1}"/><text transform="rotate(${am > 180 ? am + 90 : am - 90} ${C} ${C})" x="${am > 180 ? C - R1 - 14 : C + R1 + 14}" text-anchor="${am > 180 ? "end" : "start"}" y="${C + fs * .36}" font-size="${fs.toFixed(1)}" font-weight="800" fill="${red ? "#ecf2f8" : "#102642"}" style="font-family:Montserrat,Inter,sans-serif">${esc(lab)}</text>`; }).join("");
  $("#wheel").innerHTML = (`<svg viewBox="0 0 340 340" style="transform:rotate(${wRot}deg)">${SH_DEFS}<circle cx="${C}" cy="${C}" r="169" fill="#0b2545"/>${seg}${shanCore(n, R1, R2)}<circle cx="${C}" cy="${C}" r="${R2 + 5}" fill="none" stroke="#1c8ee0" stroke-width="9"/><circle cx="${C}" cy="${C}" r="${R2 + 5}" fill="none" stroke="#ffce52" stroke-width="2" stroke-dasharray="7 5"/><circle cx="${C}" cy="${C}" r="168" fill="none" stroke="#ffce52" stroke-width="2.5"/></svg>`).replace(/(["#(])sh(F|R|Sky|Wood|Clip)\b/g, "$1wh$2"); }
function openPick() { $("#pick").hidden = false; $("#pickName").textContent = "—"; drawWheel(); drawTurn(); }
$("#pickFab").onclick = openPick; $("#pickClose").onclick = () => $("#pick").hidden = true;
/* әділ кезек: топтар кезекпен (Бірлік → Ынтымақ → Береке), топ ішінде әр оқушы бір реттен шығады */
let turn = store.get("turn", 0);
function nextGroup() { if (!GRP) return null; for (let k = 0; k < 3; k++) { const g = G[(turn + k) % 3].id; if (GRP[g].some(n => !called.includes(n))) return g; } return null; }
function fairPick() { const L = roster();
  if (!GRP) { let pool = L.filter(n => !called.includes(n)); if (!pool.length) { called = []; pool = L; } return pool[Math.floor(Math.random() * pool.length)]; }
  let g = nextGroup(); if (!g) { called = []; g = G[turn % 3].id; }
  const pool = GRP[g].filter(n => !called.includes(n)); turn = (G.findIndex(x => x.id === g) + 1) % 3; store.set("turn", turn);
  return pool[Math.floor(Math.random() * pool.length)]; }
function drawTurn() { const t = $("#pickTurn"); if (!t) return; const g = nextGroup(), L = roster();
  t.innerHTML = GRP ? (g ? `Кезек: <b style="color:${GC[g]}">«${GN[g]}» тобы</b> · шықпағандар: ${L.filter(n => !called.includes(n)).length}` : "Барлығы шықты — жаңа айналым басталады") : "⚠ Алдымен «Бір шаңырақ» бетінде топқа бөліңіз: сонда топтар кезекпен шығады"; }
$("#pickSpin").onclick = () => { const L = roster();
  const nm = fairPick(), i = L.indexOf(nm), n = L.length, target = 360 - ((i + .5) / n * 360);
  wRot = wRot - (wRot % 360) + 360 * 6 + target; const svg = $("#wheel svg"); svg.style.transition = "transform 4s cubic-bezier(.17,.67,.12,1)"; svg.style.transform = `rotate(${wRot}deg)`; $("#pickName").textContent = "…";
  setTimeout(() => { called.push(nm); store.set("called", called); lastPick = { name: nm, g: groupOf(nm) }; $("#pickName").innerHTML = `🎉 ${esc(nm)}${lastPick.g ? ` <small style="color:${GC[lastPick.g]}">· ${GN[lastPick.g]}</small>` : ""}`; confetti(90); drawWheel(); drawTurn(); window.dispatchEvent(new CustomEvent("picked", { detail: lastPick })); }, 4100); };
document.addEventListener("keydown", e => { if (e.key === "Escape") { $("#pick").hidden = true; $("#names").hidden = true; } });

/* 1. Шаңырақ */
const prov = store.get("prov", []);
function drawProv() { $("#prov").innerHTML = DATA.prov.map(([g, t, f], i) => prov.includes(i) ? `<div class="pv open" style="--c:${GC[g]}"><small>${PZ(g)}${GN[g]} тобы</small><b>«${t.replace(/ \/ /g, "<br>")}»</b><em class="pv-f">— ${f}</em></div>` : `<button class="pv" data-i="${i}" style="--c:${GC[g]}"><small>${GN[g]} тобы</small><b>🔒 Карточканы ашу</b></button>`).join("") + `<div class="shan-up${prov.length >= 3 ? " up" : ""}" style="--k:${prov.length / 3}"><svg viewBox="0 0 340 340" aria-hidden="true">${SH_DEFS}${shanCore(20, 86, 140)}</svg><b>${prov.length >= 3 ? "🎼 Үш жол — бір жыр! Ақынның үнін бірге тыңдайық." : `Жыр жиналуда: ${prov.length} / 3`}</b></div>`; }
$("#prov").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; prov.push(+b.dataset.i); store.set("prov", prov); drawProv(); if (prov.length === 3) { confetti(160); toast("🎼 Үш жол — бір жыр!"); } else confetti(40); });
drawProv();

/* 2. Үй тапсырмасы */
const HW = store.get("hw", { i: 0, res: {}, show: false, who: null });
window.addEventListener("picked", e => { if (cur === ST.findIndex(s => s.id === "hw") && e.detail.g) { HW.who = e.detail.g; HW.name = e.detail.name; hwDraw(); } });
window.hwDraw = () => hwDraw();
function hwDraw() {
  const Q = DATA.hwQ, i = HW.i, q = Q[i], r = HW.res[i];
  $("#hwRoad").innerHTML = Q.map((_, k) => { const x = HW.res[k]; return `<button data-k="${k}" class="${k === i ? "on" : ""} ${x ? (x.ok ? "ok" : "no") : ""}">${x ? (x.ok ? "✓" : "✗") : k + 1}</button>`; }).join("");
  $("#hwBox").innerHTML = `<div><div class="n">${i + 1}-СҰРАҚ · ${Q.length}-ТЕН</div><div class="q">${q.q}</div>${HW.show || r ? `<div class="ans">${q.a}</div>` : `<div class="hw-vis">${window.QMAP ? QMAP(i, HW.res) : ""}<div class="hw-keys"><small>🗝 Сыр сандық: кілт сөзді аш</small>${(q.keys || []).map((k, j) => `<button class="hw-key${(HW.open || []).includes(j) ? " op" : ""}" data-key="${j}"><i>${j + 1}</i><b>${k}</b></button>`).join("")}</div></div>`}</div>
    <div class="who"><button class="btn gold" id="hwPick">🎲 Тақтаға шақыру</button>${HW.name && !r ? `<div class="hwname">${esc(HW.name)}</div>` : ""}${r ? `<small>Жауап берген</small><b style="color:${GC[r.g]}">${r.n ? esc(r.n) + " · " : ""}${GN[r.g]}</b>` : `<small>Қай топ жауап берді?</small><div class="hwgp">${G.map(g => `<button data-g="${g.id}" class="${HW.who === g.id ? "on" : ""}" style="background:${g.color}">${PZ(g.id)}${g.name}</button>`).join("")}</div>`}
    ${HW.show || r ? "" : `<button class="btn glass" id="hwShow">👁 Жауапты көрсету</button>`}
    ${r ? `<div class="hwres">${r.ok ? "✅ Дұрыс! Тобына ⭐" : "❌ Толықтыру керек"}</div>` : `<div class="mk"><button class="btn gold" id="hwOk">✅ Дұрыс</button><button class="btn glass" id="hwNo">❌ Қате</button></div>`}
    ${i < Q.length - 1 ? `<button class="btn glass" id="hwNext">Келесі сұрақ →</button>` : `<button class="btn primary" id="hwDone">🎬 Бейнеге өту →</button>`}</div>`;
  store.set("hw", HW);
}
$("#hwRoad").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; HW.i = +b.dataset.k; HW.who = null; HW.open = []; HW.show = !!HW.res[HW.i]; hwDraw(); });
$("#hwBox").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
  if (b.classList.contains("qm-st")) { HW.i = +b.dataset.k; HW.who = null; HW.open = []; HW.show = false; HW.name = null; store.set("hw", HW); hwDraw(); return; }
  if (b.dataset.key != null) { HW.open = HW.open || []; const j = +b.dataset.key; if (!HW.open.includes(j)) HW.open.push(j); b.classList.add("op"); store.set("hw", HW); return; }
  if (b.dataset.g) { HW.who = b.dataset.g; hwDraw(); return; }
  if (b.id === "hwShow") { HW.show = true; hwDraw(); }
  if (b.id === "hwOk" || b.id === "hwNo") { const ok = b.id === "hwOk", g = HW.who || G[HW.i % 3].id; HW.res[HW.i] = { g, ok, n: HW.name || "" }; if (ok && HW.name) addMark(HW.name, "hw"); HW.who = null; HW.name = null; HW.show = true; if (ok) { score[g]++; drawScore(); window.__addHook && window.__addHook(g, 1); confetti(60); } hwDraw(); }
  if (b.id === "hwPick") { openPick(); return; }
  if (b.id === "hwNext") { HW.i++; HW.open = []; HW.who = null; HW.name = null; HW.show = !!HW.res[HW.i]; hwDraw(); }
  if (b.id === "hwDone") go("video"); });
hwDraw();

/* 2б. Бейнесабақ: дауысты, субтитрлі MP4 */
(() => { const v = $("#vReal"); if (!v) return;
  $("#vPlay").onclick = () => { try { if (v.paused) v.play(); else v.pause(); } catch (e) {} };
  v.addEventListener("play", () => $("#vPlay").textContent = "⏸ Кідірту"); v.addEventListener("pause", () => $("#vPlay").textContent = "▶ Жалғастыру");
  v.addEventListener("ended", () => { $("#vPlay").textContent = "↺ Қайта көру"; toast("🎬 Бейне аяқталды — сұрақтарға жауап берейік!"); confetti(60); });
  addEventListener("hashchange", () => { if (location.hash !== "#video") v.pause(); });
  $("#vTasks").innerHTML = `<h3 class="sub">👀 Көріп отырып жауап ізде</h3>` + DATA.viewQ.map(([g, q]) => `<div class="vt" style="--c:${GC[g]}"><b>${PZ(g)}${GN[g]} тобы</b><p>${q}</p></div>`).join("");
})();

/* 3. Мәнерлеп оқу: өлең үзінділері, сөздік, тізбекті оқу */
(() => { const P = DATA.poem, GL = DATA.gloss; let cur2 = 0, who = null, done = {};
  const line = l => esc(l).replace(/\{([^}]+)\}/g, (_, w) => `<button class="gl" data-w="${esc(w)}">${esc(w)}</button>`);
  window.addEventListener("picked", e => { if (cur === ST.findIndex(s => s.id === "read")) { who = e.detail; draw(); } });
  function draw() {
    $("#poemBox").innerHTML = `<div class="pm-head"><b>Жамбыл Жабаев · «Зілді бұйрық»</b><small>(«Июнь жарлығы») · оқулық бойынша · 25 шумақ</small></div>
      <div class="pm-grid">${P.map((st, k) => `<div class="pm-st${k === cur2 ? " on" : ""}${done[k] ? " done" : ""}" data-s="${k}"><i>${k + 1}</i>${st.map(l => `<p>${line(l)}</p>`).join("")}${done[k] ? `<span class="pm-who">🎤 ${esc(done[k])}</span>` : ""}</div>`).join("")}</div>`;
    $("#readSide").innerHTML = `<h3 class="sub">🎤 Тізбекті оқу</h3><p class="muted">Шумақты таңдап, оқушыны шақырыңыз. Ол мәнерлеп оқып, бір сөзді сөздіктен түсіндіреді.</p>
      <div class="rd-now"><small>${cur2 + 1}-шумақ</small><b>${who ? esc(who.name) : "—"}</b>${who && who.g ? `<em style="color:${GC[who.g]}">${GN[who.g]}</em>` : ""}</div>
      <div class="row gap wrap"><button class="btn gold" id="rdPick">🎲 Тақтаға шақыру</button><button class="btn primary" id="rdOk" ${who ? "" : "disabled"}>✅ Мәнерлеп оқыды (+1)</button><button class="btn glass" id="rdGl" ${who ? "" : "disabled"}>📚 Сөзді түсіндірді (+1)</button></div>
      <div class="gl-card" id="glCard"><b>📚 Сөздік</b><p>Өлеңдегі <u>астын сызған</u> сөзді басыңыз — мағынасы осында шығады.</p></div>
      <p class="say2">🎭 Оқығанда: алғашқы шумақтарда — үрей мен қайғы, ортасында — ашу мен қарсылық, соңында — ерлік пен азаттыққа ұмтылыс. Дауысыңмен жеткіз!</p>`; }
  $("#poemBox").addEventListener("click", e => { const g = e.target.closest(".gl"); if (g) { const w = g.dataset.w; $("#glCard").innerHTML = `<b>📚 ${esc(w)}</b><p>${esc(GL[w] || "")}</p>`; $("#glCard").classList.remove("pop"); void $("#glCard").offsetWidth; $("#glCard").classList.add("pop"); return; }
    const st = e.target.closest(".pm-st"); if (st) { cur2 = +st.dataset.s; who = null; draw(); } });
  $("#readSide").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "rdPick") return openPick();
    if (b.id === "rdOk" && who) { addMark(who.name, "view"); done[cur2] = who.name; if (who.g) { score[who.g]++; drawScore(); window.__addHook && window.__addHook(who.g, 1); } confetti(40); if (cur2 < P.length - 1) cur2++; who = null; draw(); }
    if (b.id === "rdGl" && who) { addMark(who.name, "view"); confetti(20); } });
  draw();
})();

/* 4. Джигсо: топтық тапсырма, автор бейнесі, көркемдегіш құралдар */
(() => { const P = DATA.poster;
  $("#posterBox").innerHTML = `<div class="pst-grid">${P.tasks.map(([g, h, steps]) => `<div class="pst" style="--c:${GC[g]}"><small>${PZ(g)}${GN[g]} тобы</small><b>${h.split("·")[1].trim()}</b><ol>${steps.map(x => `<li>${x}</li>`).join("")}</ol></div>`).join("")}</div>
    <div class="pst-row"><div><h4>👥 Топтағы рөлдер</h4><ul>${P.roles.map(r => `<li>${r}</li>`).join("")}</ul></div>
    <div><h4>📋 Бағалау критерийі (5 ⭐)</h4><ol>${P.crit.map(c => `<li>${c}</li>`).join("")}</ol></div>
    <div><h4>🎤 Қорғау кезегі</h4><div id="pstOrder" class="pst-order"><em>Кезекті шаңырақ анықтайды</em></div><button class="btn gold" id="pstGo">🎲 Кезекті анықтау</button>
      <div class="pst-pts">${G.map(g => `<div><span style="color:${GC[g.id]}">${PZ(g.id)}${g.name}</span>${[1, 2, 3, 4, 5].map(n => `<button class="btn addg" style="background:${g.color}" data-add="${g.id}" data-n="1" title="+1">★</button>`).join("")}</div>`).join("")}</div></div></div>`;
  $("#posterBox").insertAdjacentHTML("beforeend", `<div class="ai-strip pz-strip" style="background-image:linear-gradient(90deg,rgba(8,22,44,.85),rgba(8,22,44,.1) 65%),url(media/ai/puzzle.jpg)"><span>🧩 Үш топтың жұмысы — бір мозаика: бәрі қосылғанда өлеңнің толық бейнесі ашылады</span></div>`);
  $("#pstGo").onclick = () => { const o = shuffle(G); $("#pstOrder").innerHTML = o.map((g, i) => `<span style="background:${g.color};animation-delay:${i * 200}ms">${i + 1}. ${g.name}</span>`).join(""); confetti(40); };
  /* автор бейнесі: қырын бассаң — дәлел жолы мен түсініктеме */
  const A = DATA.author; let ai = -1;
  function drawA() { $("#authorBox").innerHTML = `<div class="au"><div class="au-left"><div class="au-port"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#e8eff6" stroke="#335f98" stroke-width="4"/>${dombra(100, 104, .9)}</svg><b>Ақын</b><small>оқиғаның куәгері әрі жыршысы</small></div>
      <p class="muted">Автордың қырын басыңыз — өлеңнен дәлел жолы шығады.</p></div>
      <div class="au-grid">${A.map((a, k) => `<button class="au-c${k === ai ? " on" : ""}" data-a="${k}"><b>${a[0]}</b>${k === ai ? `<q>${esc(a[1])}</q><p>${esc(a[2])}</p>` : `<em>👆 Дәлелін көру</em>`}</button>`).join("")}</div></div>`; }
  $("#authorBox").addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return; ai = +b.dataset.a === ai ? -1 : +b.dataset.a; drawA(); if (ai >= 0) confetti(16); });
  drawA();
  /* көркемдегіш құралдар */
  const D = DATA.devices; let di = 0;
  function drawD() { const d = D[di]; $("#devBox").innerHTML = `<div class="dv"><div class="dv-list">${D.map((x, k) => `<button class="${k === di ? "on" : ""}" data-d="${k}">${x[0]}</button>`).join("")}</div>
      <div class="dv-card"><small>Көркемдегіш құрал</small><h3>${d[0]}</h3><p class="dv-def">${d[1]}</p><div class="dv-ex">${d[2].split(" · ").map(x => `<q>${esc(x)}</q>`).join("")}</div><p class="dv-fn"><b>Қызметі:</b> ${d[3]}</p></div></div>`; }
  $("#devBox").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; di = +b.dataset.d; drawD(); });
  drawD();
})();
/* домбыра (SVG) */
function dombra(cx, cy, k = 1) { return `<g transform="translate(${cx} ${cy}) rotate(-38) scale(${k})"><path d="M0 -92 L5 -92 L5 10 L-5 10 L-5 -92Z" fill="#1b4071"/><path d="M-4 -100 h8 v10 h-8z" fill="#102642"/>
  <path d="M0 4 C-30 4 -38 30 -36 52 C-34 78 -16 92 0 92 C16 92 34 78 36 52 C38 30 30 4 0 4Z" fill="#396aab" stroke="#132f53" stroke-width="3"/><path d="M0 14 C-22 14 -28 34 -26 52 C-24 72 -12 82 0 82 C12 82 24 72 26 52 C28 34 22 14 0 14Z" fill="#d08a4a" opacity=".5"/>
  <circle cx="0" cy="40" r="7" fill="#0c1d34"/><path d="M-10 70 h20" stroke="#0c1d34" stroke-width="4"/>${[-56, -36, -16].map(y => `<path d="M-6 ${y} h12" stroke="#ffce52" stroke-width="2"/>`).join("")}
  <path d="M-1.6 -94 L-1.6 70 M1.6 -94 L1.6 70" stroke="#ecf2f8" stroke-width="1" class="dmb-str"/></g>`; }
window.dombra = dombra;
if ($("#heroDombra")) $("#heroDombra").innerHTML = dombra(100, 128, 1.15);

/* 5. Билер соты */
(() => { const C = DATA.court; let i = 0, ans = {}, who = null;
  window.addEventListener("picked", e => { if (cur === ST.findIndex(s => s.id === "court")) { who = e.detail; draw(); } });
  function draw() { const c = C[i], a = ans[i];
    $("#courtBox").innerHTML = `<div class="ct-top"><div class="ct-road">${C.map((_, k) => `<button data-k="${k}" class="${k === i ? "on" : ""} ${ans[k] != null ? (ans[k] === C[k].a ? "ok" : "no") : ""}">${k + 1}</button>`).join("")}</div><button class="btn gold" id="ctPick">🎲 Тақтаға шақыру</button></div>
      <div class="ct-main"><div class="ct-judge"><span class="ct-ava">💎</span><b>${who ? esc(who.name) : "Сөз зергері"}</b><small>${who && who.g ? GN[who.g] + " тобы" : "тақтаға шақырыңыз"}</small></div>
      <div class="ct-case"><small>💎 ${i + 1}-жол</small><p class="ct-q">${c.q}</p><div class="ct-opts">${c.o.map((o, k) => `<button data-o="${k}" class="${a == null ? "" : k === c.a ? "ok" : k === a ? "bad" : "dim"}" ${a == null ? "" : "disabled"}><i>${"АӘБ"[k]}</i><span>${o}</span></button>`).join("")}</div>
      ${a == null ? "" : `<div class="ct-e ${a === c.a ? "good" : ""}"><b>${a === c.a ? "✅ Дұрыс таптың!" : "❌ Тағы ойлан."}</b> ${c.e}</div><div class="row gap" style="justify-content:flex-end"><button class="btn primary" id="ctNext">${i < C.length - 1 ? "Келесі жол →" : "Айтысқа өту →"}</button></div>`}</div></div>`; }
  $("#courtBox").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "ctPick") return openPick();
    if (b.dataset.k != null) { i = +b.dataset.k; who = null; draw(); return; }
    if (b.dataset.o != null) { ans[i] = +b.dataset.o; if (ans[i] === C[i].a) { confetti(60); if (who) addMark(who.name, "court"); if (who && who.g) { score[who.g]++; drawScore(); window.__addHook && window.__addHook(who.g, 1); toast(`${GN[who.g]} +1 ⭐`); } } draw(); return; }
    if (b.id === "ctNext") { if (i < C.length - 1) { i++; who = null; draw(); } else go("quiz"); } });
  draw();
})();

/* 6. Бекіту: «Айтыс» — тест сұрақтары мен жіктеу карточкалары. Топтар кезекпен, әр топтан оқушы бір реттен; дұрыс жауап серкені тобыңның қазанына тартады */
(() => { const R = DATA.relay, box = $("#relayBox"); let st = null, tmr = null, left = 0, drag = null, shown = null, anim = null;
  const W = 640, H = 330, CN = [[88, 250], [320, 62], [552, 250]], CE = [320, 188];
  const deck = () => { const c = shuffle(R.facts).map(f => ({ t: "c", q: f[0], a: f[1] })), q = shuffle(DATA.quiz).map(x => ({ t: "q", q: x[0], o: x[1], a: String(x[2]) })), d = [];
    for (let k = 0; k < Math.max(c.length, q.length); k++) { if (c[k]) d.push(c[k]); if (q[k]) d.push(q[k]); } return d; };
  const fresh = () => ({ turn: 0, sc: { uly: 0, orta: 0, kishi: 0 }, deck: deck(), played: [], ans: null, who: null, over: false, paid: false, hit: null });
  const gid = () => G[st.turn % 3].id, card = () => st.deck[st.turn % st.deck.length], BN = Object.fromEntries(R.bins.map(b => [b[0], b]));
  function pickPlayer(g) { const L = GRP ? GRP[g] : roster(), pool = L.filter(n => !st.played.includes(n)), src = pool.length ? pool : L; if (!src.length) return null; const p = src[Math.floor(Math.random() * src.length)]; st.played.push(p); return p; }
  const stopT = () => { clearInterval(tmr); tmr = null; };
  /* серкенің орны: әр топтың орташадан артық ұпайы серкені өз қазанына тартады */
  function target() { const s = st ? G.map(g => st.sc[g.id]) : [0, 0, 0], m = (s[0] + s[1] + s[2]) / 3; let x = CE[0], y = CE[1];
    s.forEach((v, k) => { x += (v - m) / R.reach * (CN[k][0] - CE[0]); y += (v - m) / R.reach * (CN[k][1] - CE[1]); });
    let best = 0; CN.forEach((c, k) => { const dx = c[0] - CE[0], dy = c[1] - CE[1], t = ((x - CE[0]) * dx + (y - CE[1]) * dy) / (dx * dx + dy * dy); if (t > best) best = t; });
    if (best > .86) { x = CE[0] + (x - CE[0]) * .86 / best; y = CE[1] + (y - CE[1]) * .86 / best; } return [x, y]; }
  const atGoal = () => { const s = G.map(g => st.sc[g.id]); return s.some((v, k) => s.every((w, j) => j === k || v - w >= R.reach)); };
  function newQ() { st.ans = null; st.hit = null; st.who = pickPlayer(gid()); left = R.sec; stopT();
    tmr = setInterval(() => { left--; const t = $("#sqT"); if (t) { t.textContent = left; t.parentElement.style.setProperty("--p", left / R.sec); } if (left <= 0) answer("⏰"); }, 1000); draw(); }
  function answer(b) { if (!st || st.ans !== null || st.over) return; stopT(); const c = card(), g = gid(); st.ans = b;
    if (b === c.a) { st.sc[g]++; st.hit = g; confetti(40); toast(`🎤 «${GN[g]}» ақыны жыр жолын қосты!`); if (st.who) addMark(st.who, "test"); }
    if ((st.turn + 1) % 3 === 0 && (atGoal() || (st.turn + 1) / 3 >= R.rounds)) st.over = true;
    draw(); }
  const places = () => [...G].sort((a, b) => st.sc[b.id] - st.sc[a.id]), rank = id => 1 + G.filter(x => st.sc[x.id] > st.sc[id]).length;
  /* айтыс сахнасы: үш топтың домбырасы, әр дұрыс жауап — бір жыр жолы */
  function arena() { const sc = st ? st.sc : { uly: 0, orta: 0, kishi: 0 }, mx = Math.max(R.reach + 2, ...G.map(g => sc[g.id]));
    return `<div class="ay-stage"><div class="ay-sky"></div><div class="ay-light"></div><div class="ay-title">АЙТЫС</div>
      <div class="ay-row">${G.map(g => { const act = st && !st.over && gid() === g.id, hit = st && st.hit === g.id, n = sc[g.id];
        return `<div class="ay-akyn${act ? " act" : ""}${hit ? " hit" : ""}" style="--c:${g.color}">
          <div class="ay-notes">${Array.from({ length: mx }, (_, k) => `<i class="${k < n ? "on" : ""}" style="--k:${k}"></i>`).join("")}</div>
          <svg viewBox="-60 -115 120 215" class="ay-dmb"><g transform="rotate(-14)">${dombra(0, 0, 1).replace(/^<g transform="[^"]*">/, "<g>")}</g></svg>
          <b>${PZ(g.id)}${g.name}</b><span>${n} жыр жолы</span></div>`; }).join("")}</div></div>`; }
  function place() {} function move() {}
  function draw() {
    if (!st) { box.innerHTML = `<div class="sq">${arena()}<div class="sq-start"><h3>🎤 Бекіту: «Айтыс»</h3><p>Үш топтың ақыны сахнаға шығады! Айтыстағыдай кезекпен жауап береді: <b>${G.map(g => g.name).join(" → ")}</b>, әр топтан оқушы бір реттен. Карточкада не тест сұрағы, не өлең жолы шығады: жолды дұрыс топқа (<b>қайталау, бейнелі сөз, автордың үні</b>) апар, сұраққа дұрыс жауапты таңда. ${R.sec} секунд! Әр дұрыс жауап тобыңның домбырасына бір жыр жолын қосады. ${R.rounds} айналымнан кейін кім көп жыр жолын жинаса, қазылар алқасы соны жеңімпаз деп таниды.</p><button class="btn gold big" id="sqGo">▶ Айтысты бастау</button></div></div>`; place(...target()); return; }
    const c = card(), g = gid(); let low;
    if (st.over && st.ans === null) { const pl = places(); const top = pl.filter(x => rank(x.id) === 1); low = `<div class="sq-win"><h3>${top.length === 3 ? "🤝 Тең түсті! Серке ортада қалды" : `🏆 Айтыста ${top.map(x => `«${x.name}»`).join(" мен ")} ${top.length > 1 ? "топтары" : "тобы"} жеңді!`}</h3><ol>${pl.map(x => `<li style="--c:${x.color}"><b>${rank(x.id)}-орын · ${x.name}</b><span>${st.sc[x.id]} жыр жолы · +${4 - rank(x.id)} ⭐</span></li>`).join("")}</ol>
      <div>${st.paid ? `<span class="muted">Жұлдыздар қосылды ✓</span>` : `<button class="btn gold" id="sqPay">⭐ Жұлдыздарды топтарға қосу</button>`} <button class="btn glass" id="sqAgain">↺ Қайта бастау</button></div></div>`; }
    else { const ok = st.ans === c.a, right = c.t === "c" ? `${BN[c.a][1]} ${BN[c.a][2]}` : c.o[+c.a];
      const bins = c.t === "c" ? R.bins.map(b => [b[0], `<span>${b[1]}</span><b>${b[2]}</b><small>${b[3]}</small>`, b[0]]) : c.o.map((o, j) => [String(j), `<i>${"ABCD"[j]}</i><b>${o}</b>`, "opt"]);
      low = `<div class="sq-play"><div class="sq-who" style="--c:${GC[g]}"><span>Кезек: <b>«${GN[g]}»</b></span><span class="sq-name">🎤 ${st.who ? esc(st.who) : `<em class="muted">топқа бөліңіз</em>`}</span>
          <span class="sq-timer" style="--p:${st.ans === null ? left / R.sec : 0}"><i id="sqT">${st.ans === null ? left : "—"}</i></span>
          <small>${Math.floor(st.turn / 3) + 1}-айналым / ${R.rounds}</small><button class="btn glass sm" id="sqEnd" title="Айтысты аяқтау">🏁</button></div>
        <div class="sq-mid"><div class="sq-card${st.ans === null ? "" : ok ? " good" : " bad"}" id="sqCard"><small>${c.t === "c" ? "🧩 Бұл жол қай топқа жатады?" : "⚡ Тест сұрағы"}</small><p>${c.q}</p>${st.ans === null ? `<em>☝ сүйреп апар немесе жауапты бас</em>` : ""}</div></div>
        <div class="sq-bins n${bins.length}">${bins.map(b => `<button class="sq-bin ${b[2]}${st.ans === null ? "" : b[0] === c.a ? " ok" : b[0] === st.ans ? " bad" : " dim"}" data-b="${b[0]}" ${st.ans === null ? "" : "disabled"}>${b[1]}</button>`).join("")}</div>
        ${st.ans === null ? "" : `<div class="sq-fb ${ok ? "good" : ""}"><b>${ok ? `✅ Дұрыс! «${GN[g]}» тобының домбырасына жыр жолы қосылды.` : st.ans === "⏰" ? "⏰ Уақыт бітті." : "❌ Қате."}</b> ${ok ? "" : `Дұрыс жауап: <b>${right}</b>.`}<button class="btn primary" id="sqNext">${st.over ? "Нәтиже 🏁" : "Келесі топ →"}</button></div>`}</div>`; }
    box.innerHTML = `<div class="sq">${arena()}${low}</div>`; const [x, y] = shown || target(); place(x, y); move(); }
  /* сүйреп апару: тінтуір, саусақ, интерактивті тақта */
  box.addEventListener("pointerdown", e => { const c = e.target.closest("#sqCard"); if (!c || !st || st.ans !== null) return; e.preventDefault();
    drag = { c, x: e.clientX, y: e.clientY }; c.setPointerCapture(e.pointerId); c.classList.add("drag"); });
  const binAt = (c, e) => { c.style.pointerEvents = "none"; const el = document.elementFromPoint(e.clientX, e.clientY); c.style.pointerEvents = ""; return el && el.closest(".sq-bin"); };
  box.addEventListener("pointermove", e => { if (!drag) return; drag.c.style.transform = `translate(${e.clientX - drag.x}px,${e.clientY - drag.y}px) rotate(${(e.clientX - drag.x) / 40}deg)`;
    const bin = binAt(drag.c, e); box.querySelectorAll(".sq-bin").forEach(b => b.classList.toggle("over", b === bin)); });
  box.addEventListener("pointerup", e => { if (!drag) return; const c = drag.c; drag = null; const bin = binAt(c, e);
    if (bin) answer(bin.dataset.b); else { c.classList.remove("drag"); c.style.transform = ""; box.querySelectorAll(".sq-bin").forEach(b => b.classList.remove("over")); } });
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "sqGo" || b.id === "sqAgain") { st = fresh(); shown = null; newQ(); return; }
    if (b.dataset.b) return answer(b.dataset.b);
    if (b.id === "sqNext") { if (st.over) { st.ans = null; st.hit = null; draw(); return; } st.turn++; return newQ(); }
    if (b.id === "sqEnd") { stopT(); st.over = true; st.ans = null; st.hit = null; draw(); return; }
    if (b.id === "sqPay") { G.forEach(x => add(x.id, 4 - rank(x.id))); st.paid = true; confetti(160); draw(); } });
  addEventListener("hashchange", () => { if (location.hash !== "#quiz") stopT(); });
  draw();
})();


/* 7. Рефлексия: «Киіз үй тігеміз» */
let rc = store.get("ref", { shan: 0, uyq: 0, kere: 0 }), notes = store.get("notes", []), clsN = NAMES.length || store.get("clsN", 20), yb = null;
const RL = [["kere", "Шәкірт", "Автор бейнесін дәлелмен аша аламын (К1)", "#1f9aa8"], ["uyq", "Жыршы", "Көркемдегіш құралдарды таба аламын (К2)", "#1d4fa3"], ["shan", "Жыр дүлдүлі", "Құралдың қызметін түсіндіре аламын (К3)", "#2e99e5"]];
$("#clsN").value = clsN;
function stepTxt(p) { return p >= 1 ? "🎉 Азаттық туы желбіреді! Ақынның үні — біздің үніміз!" : p >= .7 ? "Ту биіктеп барады…" : p >= .35 ? "Ту көтерілуде…" : p > 0 ? "Ту көтеріле бастады…" : "Бірінші болып басыңыз!"; }
function drawRef(bump) { store.set("ref", rc); store.set("notes", notes); store.set("clsN", clsN);
  $("#rlist").innerHTML = RL.map(r => `<button data-r="${r[0]}" style="background:${r[3]}"><span><b>${r[1]}</b><small>${r[2]}</small></span><em>${rc[r[0]]}</em></button>`).join("");
  const tot = rc.shan + rc.uyq + rc.kere, p = Math.min(1, tot / clsN);
  $("#ybFill").style.width = p * 100 + "%"; $("#ybTxt").textContent = `${tot} / ${clsN}`; $("#ybStep").textContent = stepTxt(p);
  $("#notes").innerHTML = notes.slice(-8).reverse().map(n => `<span>💬 ${n.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))}</span>`).join("");
  if (yb) yb.set(p); if (bump && p >= 1 && !drawRef.fired) { drawRef.fired = 1; confetti(160); toast("🎉 Азаттық туы желбіреді!"); } }
/* «Азаттық туы»: әр оқушының жауабы туды бір саты көтереді (өлеңдегі «ту» — азаттық символы) */
yb = (() => { const h = $("#yurtBuild"); h.innerHTML = `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" class="tu-svg" aria-hidden="true"><defs>
  <linearGradient id="tuPole" x1="0" x2="1"><stop offset="0" stop-color="#8a6a1c"/><stop offset=".45" stop-color="#ffe08a"/><stop offset=".6" stop-color="#ffc83d"/><stop offset="1" stop-color="#9a7414"/></linearGradient>
  <linearGradient id="tuCl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fb4ff"/><stop offset=".5" stop-color="#1f8fe0"/><stop offset="1" stop-color="#0d5ea8"/></linearGradient>
  <linearGradient id="tuGl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="tuSt"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffc83d" stop-opacity="0"/></radialGradient></defs>
  <image href="media/ai/hill.jpg" x="0" y="0" width="400" height="400"/>
  <g id="tuStars"></g><g id="tuWish"></g>
  <ellipse cx="160" cy="300" rx="18" ry="5" fill="rgba(0,0,0,.35)"/>
  <rect x="157" y="44" width="7" height="257" rx="3" fill="url(#tuPole)"/><circle cx="160.5" cy="40" r="7.5" fill="url(#tuPole)" stroke="#fff3c4" stroke-width="1"/>
  <g id="tuFlag"><path id="tuCloth" d="M164 0 C200 -8 230 14 268 4 L268 64 C230 74 200 52 164 60Z" fill="url(#tuCl)" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
   <path id="tuClothG" d="M164 0 C200 -8 230 14 268 4 L268 64 C230 74 200 52 164 60Z" fill="url(#tuGl)"/>
   <g transform="translate(216 22)"><circle r="9" fill="#ffc83d"/><g stroke="#ffc83d" stroke-width="1.6">${Array.from({length:12},(_,k)=>`<line x1="0" y1="-11" x2="0" y2="-14" transform="rotate(${k*30})"/>`).join("")}</g></g>
   <path d="M170 6 v48" stroke="#ffc83d" stroke-width="2.4" stroke-dasharray="3 3"/>
   <text x="216" y="54" text-anchor="middle" font-family="PT Serif,serif" font-weight="700" font-size="11" fill="#fff" letter-spacing="1.5">АЗАТТЫҚ</text></g></svg>`;
  let p = 0, t0 = performance.now(); const fl = h.querySelector("#tuFlag"), cl = h.querySelector("#tuCloth"), cg = h.querySelector("#tuClothG");
  const tick = now => { const w = Math.sin((now - t0) / 300) * 6; const d = `M164 0 C200 ${-8 + w} 230 ${14 - w} 268 4 L268 64 C230 ${74 - w} 200 ${52 + w} 164 60Z`; cl.setAttribute("d", d); cg.setAttribute("d", d); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  return { set(v) { p = v; fl.style.transition = "transform 1s cubic-bezier(.3,1.2,.5,1)"; fl.setAttribute("transform", `translate(0 ${236 - 166 * p})`); } }; })();

/* ── Әріптестердің кері байланысы: «Екі жұлдыз, бір тілек» — ту аспанына жұлдыз бен көгершін ── */
(function () {
  const PR = ["Тақырып толық ашылды", "Әдістер оқулыққа сай", "Оқушылар белсенді", "Топтық жұмыс жақсы ұйымдасты", "Цифрлық ресурстар тиімді", "Кері байланыс шығармашылық", "Уақыт тиімді бөлінді", "Автор бейнесі терең талданды"];
  const WI = ["Саралауды күшейту", "Жұптық жұмыс қосу", "Әлсіз оқушыға көбірек сөз беру", "Уақытты қатаң бақылау", "Мәнерлеп оқуға көбірек уақыт"];
  let CF = store.get("colfb", { s: [], w: [] }); const host = $("#yurtBuild"), gS = host.querySelector("#tuStars"), gW = host.querySelector("#tuWish");
  const rnd = (seed) => { let x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); };
  const spot = (i, kind) => { for (let k = 0; k < 40; k++) { const r1 = rnd(i * 7 + k * 13 + (kind ? 500 : 0)), r2 = rnd(i * 11 + k * 17 + (kind ? 900 : 0)); const x = 40 + r1 * 320, y = (kind ? 150 : 72) + r2 * (kind ? 80 : 120);
      if (!(x > 145 && x < 290 && y < 300)) return [x, y]; } return [30 + i * 20 % 340, 30]; };
  const short = t => t.length > 26 ? t.slice(0, 25) + "…" : t;
  function paint(newKind) {
    gS.innerHTML = CF.s.map((t, i) => { const [x, y] = spot(i, 0), nw = newKind === "s" && i === CF.s.length - 1;
      return `<g class="cf-star${nw ? " nw" : ""}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--d:${(i % 5) * .4}s"><circle r="13" fill="url(#tuSt)"/><path d="M0 -8 L2.3 -2.5 8 -2.5 3.4 1 5 7 0 3.6 -5 7 -3.4 1 -8 -2.5 -2.3 -2.5Z" fill="#fff6c8" stroke="#ffc83d" stroke-width=".8"/><text y="20" text-anchor="middle" font-size="7.5" font-weight="700" fill="#fff" stroke="rgba(8,22,44,.75)" stroke-width="2" paint-order="stroke" font-family="Montserrat,sans-serif">${esc(short(t))}</text></g>`; }).join("");
    gW.innerHTML = CF.w.map((t, i) => { const [x, y] = spot(i, 1), nw = newKind === "w" && i === CF.w.length - 1;
      return `<g class="cf-dove${nw ? " nw" : ""}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--d:${(i % 4) * .6}s"><text font-size="16" text-anchor="middle" y="4">🕊</text><text y="17" text-anchor="middle" font-size="7" font-weight="700" fill="#0b2545" stroke="rgba(255,255,255,.9)" stroke-width="2.2" paint-order="stroke" font-family="Montserrat,sans-serif">${esc(short(t))}</text></g>`; }).join("");
    $("#cfSum").innerHTML = `<span>⭐ Жұлдыз: <b>${CF.s.length}</b></span><span>🕊 Тілек: <b>${CF.w.length}</b></span>` + (CF.s.length + CF.w.length ? `<ol>${[...CF.s.map(t => "⭐ " + esc(t)), ...CF.w.map(t => "🕊 " + esc(t))].map(x => `<li>${x}</li>`).join("")}</ol>` : "");
    store.set("colfb", CF); }
  $("#cfStars").innerHTML = PR.map(t => `<button data-cs="${esc(t)}">⭐ ${t}</button>`).join("");
  $("#cfWish").innerHTML = WI.map(t => `<button data-cw="${esc(t)}">🕊 ${t}</button>`).join("");
  const addS = t => { CF.s.push(t); paint("s"); confetti(25); toast("⭐ Аспанға жаңа жұлдыз қонды!"); };
  const addW = t => { CF.w.push(t); paint("w"); toast("🕊 Тілек көгершін болып ұшты!"); };
  document.addEventListener("click", e => { const b = e.target.closest("[data-cs],[data-cw],[data-rf]"); if (!b) return;
    if (b.dataset.cs) addS(b.dataset.cs); if (b.dataset.cw) addW(b.dataset.cw);
    if (b.dataset.rf) { $$(".rf-tabs button").forEach(x => x.classList.toggle("on", x === b)); $$(".rf-pane").forEach(p => p.hidden = p.dataset.pane !== b.dataset.rf); } });
  $("#cfStar").onclick = () => { const v = $("#cfIn").value.trim(); if (v) { addS(v); $("#cfIn").value = ""; } };
  $("#cfDove").onclick = () => { const v = $("#cfIn").value.trim(); if (v) { addW(v); $("#cfIn").value = ""; } };
  $("#cfRes").onclick = () => { CF = { s: [], w: [] }; store.set("cfClr", Math.floor(Date.now() / 1000)); seen = []; store.set("cfSeen", seen); paint(); };
  paint();
  /* телефоннан келген пікірлер (ntfy.sh арқылы, аты-жөнсіз) */
  const TOPIC = "zhambyl7a-835a97a34c"; let seen = store.get("cfSeen", []), first = true;
  $("#cfQrBig").onclick = () => { $("#qrBig").hidden = false; }; $("#qrBigX").onclick = () => { $("#qrBig").hidden = true; };
  $("#qrBig").addEventListener("click", e => { if (e.target.id === "qrBig") $("#qrBig").hidden = true; });
  function live() { try {
    const clr = store.get("cfClr", 0), since = Math.max(clr + 1, Math.floor(Date.now() / 1000) - 12 * 3600);
    const es = new EventSource(`https://ntfy.sh/${TOPIC}/sse?since=${since}`);
    es.onopen = () => { $("#cfLive").textContent = "● Тікелей қосылған"; $("#cfLive").classList.add("on"); };
    es.onerror = () => { $("#cfLive").textContent = "○ Байланыс қайта қосылуда…"; $("#cfLive").classList.remove("on"); };
    es.onmessage = ev => { let d; try { d = JSON.parse(ev.data); } catch (e) { return; } if (d.event !== "message" || seen.includes(d.id)) return;
      if (d.time <= store.get("cfClr", 0)) return; let m; try { m = JSON.parse(d.message); } catch (e) { return; }
      const t = String(m.t || "").trim().slice(0, 80); if (!t) return; seen.push(d.id); store.set("cfSeen", seen.slice(-300));
      if (m.k === "w") addW(t); else addS(t); };
  } catch (e) { $("#cfLive").textContent = "○ Желі жоқ — пікірді тақтадан басыңыз"; } }
  live();
})();
$("#rlist").addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (!b) return; rc[b.dataset.r]++; confetti(18); drawRef(true); });
$("#noteBtn").onclick = () => { const v = $("#noteIn").value.trim(); if (!v) return; notes.push(v); $("#noteIn").value = ""; drawRef(); };
$("#noteIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#noteBtn").click(); });
$("#clsN").onchange = () => { clsN = Math.max(5, Math.min(40, +$("#clsN").value || 20)); drawRef(); };
$("#rres").onclick = () => { rc = { shan: 0, uyq: 0, kere: 0 }; notes = []; drawRef.fired = 0; drawRef(); };
drawRef();

/* 📊 Бағалау журналы: оқушыға 10 балдық жиынтық баға, топқа орташа балл — тақтада бірден */
const CR = DATA.marks;
let MK = store.get("marks", {});
function addMark(n, k, d = 1) { if (!n) return; const c = CR.find(x => x[0] === k); if (!c) return; const r = MK[n] = MK[n] || {}; r[k] = Math.max(0, Math.min(c[2], (r[k] || 0) + d)); store.set("marks", MK); drawMarks(); if (d > 0) toast(`📊 ${n}: +${d} (${c[1]})`); }
const tot = n => CR.reduce((s, c) => s + ((MK[n] || {})[c[0]] || 0), 0);
function drawMarks() { const box = $("#marksBody"); if (!box) return; const L = roster();
  const lists = GRP ? G.map(g => [g, GRP[g.id]]) : [[{ id: "all", name: "Сынып", color: "#2e568a" }, L]];
  box.innerHTML = lists.map(([g, ns]) => { const avg = ns.length ? ns.reduce((s, n) => s + tot(n), 0) / ns.length : 0;
    return `<div class="mk-g" style="--c:${g.color}"><div class="mk-h"><b>${g.name}${g.id !== "all" ? " тобы" : ""}</b><span>Орташа: <em>${avg.toFixed(1)}</em> / 10</span></div>
    <table><tr><th>Оқушы</th>${CR.map(c => `<th title="${c[3]}">${c[1]}<small>0–${c[2]}</small></th>`).join("")}<th>Балл</th></tr>
    ${ns.map(n => { const t = tot(n); return `<tr><td>${esc(n)}</td>${CR.map(c => `<td><button class="mk-c v${(MK[n] || {})[c[0]] || 0}" data-n="${esc(n)}" data-k="${c[0]}">${(MK[n] || {})[c[0]] || 0}</button></td>`).join("")}<td><b class="mk-t ${t >= 8 ? "hi" : t >= 5 ? "mid" : t ? "lo" : ""}">${t || "—"}</b></td></tr>`; }).join("")}</table></div>`; }).join("");
  $("#marksAll").textContent = L.length ? (L.reduce((s, n) => s + tot(n), 0) / L.length).toFixed(1) : "0"; }
window.drawMarks = drawMarks;
$("#marksBody").addEventListener("click", e => { const b = e.target.closest(".mk-c"); if (!b) return; const n = b.dataset.n, k = b.dataset.k, c = CR.find(x => x[0] === k), r = MK[n] = MK[n] || {}; r[k] = ((r[k] || 0) + 1) % (c[2] + 1); store.set("marks", MK); drawMarks(); });
const openMarks = () => { drawMarks(); $("#marks").hidden = false; };
$("#marksBtn").onclick = openMarks; $("#marksFab").onclick = openMarks; $("#marksClose").onclick = () => $("#marks").hidden = true;
$("#marksCsv").onclick = () => { const rows = [["Аты-жөні", "Тобы", ...CR.map(c => c[1]), "Балл (10)"]].concat(roster().map(n => [n, GN[groupOf(n)] || "", ...CR.map(c => (MK[n] || {})[c[0]] || 0), tot(n)]));
  const csv = "﻿" + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(";")).join("\n");
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "bagalau-7A-synyp.csv"; document.body.append(a); a.click(); a.remove(); } catch (e) { toast("Жүктеу мүмкін болмады"); } };
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#marks").hidden = true; });
drawMarks();

/* 6б. Нәтиже: «Алтын асық» — кері байланыстан бұрын оқушылар баллы мен топтардың туы */
(() => { const box = $("#ratingBox"); if (!box) return; let all = false, shown = false;
  const ASYQ = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="aqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7e3f0"/><stop offset=".5" stop-color="#ffce52"/><stop offset="1" stop-color="#325d95"/></linearGradient>
    <symbol id="aq" viewBox="0 0 24 18"><path d="M3.5 9C3.5 3.6 8 2.6 10 5.2Q12 7 14 5.2C16 2.6 20.5 3.6 20.5 9S16 15.4 14 12.8Q12 11 10 12.8C8 15.4 3.5 14.4 3.5 9Z"/><ellipse cx="12" cy="9" rx="1.8" ry="1.3" class="h"/></symbol></defs></svg>`;
  const medal = t => t >= 9 ? ["gold", "Жыр дүлдүлі"] : t >= 7 ? ["silver", "Жыршы"] : t >= 5 ? ["bronze", "Шәкірт"] : ["", ""];
  function draw() { const L = roster(), rows = L.map(n => ({ n, t: tot(n), g: groupOf(n) })).sort((a, b) => b.t - a.t || a.n.localeCompare(b.n, "kk")),
      rk = t => 1 + rows.filter(r => r.t > t).length, list = all ? rows : rows.slice(0, 10), maxS = Math.max(1, ...G.map(g => score[g.id]));
    const avg = id => { const ns = GRP ? GRP[id] : []; return ns.length ? ns.reduce((s, n) => s + tot(n), 0) / ns.length : 0; }, grank = id => 1 + G.filter(x => score[x.id] > score[id]).length;
    const flags = G.map(g => { const h = score[g.id] / maxS, r = grank(g.id);
      return `<div class="rt-pole${r === 1 && score[g.id] ? " top" : ""}" style="--c:${g.color};--h:${shown ? h : 0}"><div class="rt-mast"><div class="rt-flag"><b>${g.name}</b><span>⭐ ${score[g.id]}</span><em>орташа ${avg(g.id).toFixed(1)}/10</em></div></div><div class="rt-base">${r}-орын</div></div>`; }).join("");
    box.innerHTML = `${ASYQ}<div class="rt">
      <div class="rt-left"><h3>🚩 Топтардың туы</h3><p class="muted">Ту топтың жинаған жұлдызына қарай көтеріледі</p><div class="rt-poles">${flags}</div></div>
      <div class="rt-right"><div class="rt-head"><h3>Жыр дүлдүлі: жеке нәтиже <small>(10 балл = 10 асық)</small></h3>
        <div class="rt-btns"><button class="btn gold" id="rtShow">🥁 ${shown ? "Қайта жариялау" : "Нәтижені жариялау"}</button><button class="btn glass" id="rtAll">${all ? "Үздік 10" : "Барлығы (" + rows.length + ")"}</button></div></div>
        ${!shown ? `<div class="rt-wait"><div class="rt-wait-img"></div><div class="rt-wait-t"><b>🥁 Барабан соғылады…</b><span>Кім «Жыр дүлдүлі» атанады? «Нәтижені жариялау» батырмасын басыңыз!</span></div></div>` : ""}${rows.length ? `<ol class="rt-list${shown ? " on" : ""}"${shown ? "" : " hidden"}>${list.map((r, i) => { const k = rk(r.t), m = medal(r.t);
          return `<li class="rt-row r${Math.min(k, 4)} ${m[0]}" style="--d:${(list.length - i) * 110}ms;--c:${r.g ? GC[r.g] : "#2e568a"}"><span class="rt-rk">${k <= 3 && r.t ? ["🥇", "🥈", "🥉"][k - 1] : k}</span>
            <span class="rt-nm"><b>${esc(r.n)}</b><small>${r.g ? GN[r.g] : ""}${m[1] ? " · " + m[1] : ""}</small></span>
            <span class="rt-aq">${Array.from({ length: 10 }, (_, j) => `<svg class="${j < r.t ? "on" : ""}" style="--j:${j}"><use href="#aq"/></svg>`).join("")}</span><b class="rt-t">${r.t}</b></li>`; }).join("")}</ol>`
          : `<p class="rt-empty">Сынып тізімін енгізіп, топтарға бөліңіз — баллдар «📊 Бағалау» журналынан алынады.</p>`}
        <p class="muted small">Баллды түзету: «📊 Бағалау» журналы. Әр топтың орташа баллы туда жазылған.</p></div></div>`; }
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "rtAll") { all = !all; draw(); }
    if (b.id === "rtShow") { shown = false; draw(); requestAnimationFrame(() => setTimeout(() => { shown = true; draw(); setTimeout(() => confetti(180), 1400); }, 60)); } });
  addEventListener("hashchange", () => { if (location.hash === "#rating") draw(); });
  const md = window.drawMarks; window.drawMarks = () => { md && md(); draw(); };
  draw();
})();

/* 6в. Марапаттар экранда: кім үздік */
(() => { const st = $("#st-rating"); if (!st) return;
  const AW = [["Жыр дүлдүлі", "сабақтың жеңімпазы", "#c9940a"], ["Тұлпар", "«Тұлпар жарысы»", "#1d4fa3"], ["Жыр шебері", "«Жыр Лудосы»", "#1f9aa8"],
    ["Экскурсовод", "постерді жарқын қорғады", "#c2417a"], ["Сөз зергері", "құралды тауып, түсіндірді (7.2.3.1)", "#2f8a3c"], ["Ақын жүрегі", "ақын бейнесін дәлелдеді (7.2.2.1)", "#6b3fb5"]];
  const KEY = [null, "court", "court", "poster", "view", "hw"];
  let S = store.get("awards", { who: [], open: [] });
  const ov = document.createElement("div"); ov.className = "aw-ov"; ov.hidden = true; st.appendChild(ov);
  const fab = document.createElement("button"); fab.className = "btn gold aw-fab"; fab.textContent = "🏅 Марапаттар: кім үздік?"; st.querySelector(".stage-head").appendChild(fab);
  const mk = (n, k) => (MK[n] || {})[k] || 0;
  function suggest() { const L = roster(), used = new Set(), out = [];
    AW.forEach((a, i) => { const k = KEY[i], sc = n => k ? mk(n, k) * 100 + tot(n) : tot(n);
      const best = L.filter(n => !used.has(n)).sort((x, y) => sc(y) - sc(x))[0] || ""; used.add(best); out.push(best); });
    return out; }
  function draw() { const L = roster(), sug = suggest();
    ov.innerHTML = `<div class="aw-in"><div class="aw-top"><h3>🏅 Марапаттар: бүгінгі үздіктер</h3><div class="row gap">
      <button class="btn gold" id="awNext">🥁 Келесі марапат</button><button class="btn glass" id="awAll">Барлығын ашу</button><button class="btn glass" id="awAuto">↺ Журнал бойынша қайта ұсыну</button><button class="btn glass" id="awX">✕</button></div></div>
      <div class="aw-grid">${AW.map((a, i) => { const who = S.who[i] || sug[i], g = groupOf(who), on = S.open[i];
        return `<div class="aw-c${on ? " on" : ""}" style="--c:${a[2]}"><div class="aw-img"><img src="media/aw/a${i + 1}.svg" alt="${a[0]}"></div>
          <b class="aw-t">${a[0]}</b><small>${a[1]}</small>
          <div class="aw-who">${on ? `<span class="aw-nm">${esc(who || "—")}</span>${g ? `<em style="--g:${GC[g]}">${GN[g]} тобы</em>` : ""}` : `<span class="aw-q">?</span>`}</div>
          ${on ? `<select data-aw="${i}"><option value="">— оқушыны таңдау —</option>${L.map(n => `<option${n === who ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>` : `<button class="btn glass sm" data-awo="${i}">Ашу</button>`}</div>`; }).join("")}</div>
      <p class="muted small">Үздіктер «📊 Бағалау» журналынан алынады. Ашылғаннан кейін оқушыны тізімнен өзгертуге болады.</p></div>`; }
  const sv = () => store.set("awards", S);
  const openOne = i => { S.open[i] = 1; if (!S.who[i]) S.who[i] = suggest()[i]; sv(); draw(); confetti(90); };
  fab.onclick = () => { draw(); ov.hidden = false; };
  ov.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) { if (e.target === ov) ov.hidden = true; return; }
    if (b.id === "awX") ov.hidden = true;
    else if (b.id === "awNext") { const i = AW.findIndex((_, j) => !S.open[j]); if (i > -1) openOne(i); }
    else if (b.id === "awAll") { const s = suggest(); AW.forEach((_, i) => { S.open[i] = 1; if (!S.who[i]) S.who[i] = s[i]; }); sv(); draw(); confetti(200); }
    else if (b.id === "awAuto") { S = { who: [], open: [] }; sv(); draw(); }
    else if (b.dataset.awo) openOne(+b.dataset.awo); });
  ov.addEventListener("change", e => { const s = e.target.closest("select[data-aw]"); if (!s) return; S.who[+s.dataset.aw] = s.value; sv(); draw(); });
})();

/* барлығын тазалау */
$("#resetBtn").onclick = () => { if ($("#resetBtn").dataset.arm) { ["score", "hw", "prov", "ref", "notes", "clk", "called", "marks", "turn", "awards"].forEach(k => store.set(k, null)); store.set("resetDone", 1); location.reload(); return; }
  $("#resetBtn").dataset.arm = 1; toast("🧹 Тағы бір рет басыңыз: балдар мен жұлдыздар тазаланады, сынып тізімі мен топтар сақталады"); setTimeout(() => delete $("#resetBtn").dataset.arm, 3000); };

const LITE = store.get("lite", false); document.body.classList.toggle("lite", LITE);
if ($("#liteBtn")) { $("#liteBtn").classList.toggle("on", LITE); $("#liteBtn").onclick = () => { store.set("lite", !LITE); location.reload(); }; }
go(location.hash.slice(1) || "home", false);
/* сілтемеден тізім түскенін хабарлау; сайт ашық тұрғанда сілтеме қойылса — қайта жүктеу */
(() => { const n = store.get("rosterNew", 0); if (n) { store.set("rosterNew", 0); setTimeout(() => toast(`📝 Сілтемеден ${n} оқушы сақталды. Енді топқа бөліңіз.`), 800); } })();
addEventListener("hashchange", () => { if (location.hash.startsWith("#roster=")) location.reload(); });
if (store.get("resetDone", 0)) { store.set("resetDone", 0); setTimeout(() => toast(`🧹 Балдар тазаланды. Тізімде ${roster().length} оқушы сақталды.`), 700); }
})();

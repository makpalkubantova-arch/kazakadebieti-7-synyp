/* ── «Бәйге 3D»: әр топтың командасы мәреге жүгіреді. Оқушы атымен шақырылып, сұраққа жауап береді. ── */
(function () {
  const box = document.getElementById("raceBox"); if (!box) return;
  const G = DATA.groups, GN = {}, GC = {}; G.forEach(g => { GN[g.id] = g.name; GC[g.id] = g.color; });
  const ls = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const star = (g, n = 1) => { if (typeof window.add === "function") window.add(g, n); };
  const boom = n => { if (typeof window.confetti === "function") window.confetti(n); };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const STEPS = 8, STEP = 7, START_Z = 0;
  /* сұрақтар */
  const QS = [];
  DATA.quiz.forEach(q => QS.push({ t: "📘 Тест", q: q[0], o: q[1], a: q[2] }));
  DATA.court.forEach(c => QS.push({ t: "💎 Сөз зергері", q: c.q, o: c.o, a: c.a, e: c.e }));
  const Bn = DATA.relay.bins, bi = Object.fromEntries(Bn.map((b, k) => [b[0], k]));
  DATA.relay.facts.forEach(f => QS.push({ t: "🧺 Қай топқа жатады?", q: f[0], o: Bn.map(b => b[2]), a: bi[f[1]] }));
  /* репликалар */
  const CHEER = ["Алға, {g}!", "Жыр — халықтың үні!", "Азаттық — бабалар арманы!", "Біз жетеміз!", "Мәре жақын!", "Жарайсың, {n}!", "«Адал кісі — ел бастар»!", "Бірлік бар жерде тірлік бар!"];
  const SAD = ["Келесіде табамыз!", "Ойланайық…", "Бас тартпаймыз!", "Қайта көреміз!"];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  /* команда мүшелері */
  function teams() { const grp = ls("dq_grp", null); return G.map((g, gi) => { let m = grp && Array.isArray(grp[g.id]) && grp[g.id].length ? grp[g.id].slice(0, 8) : null;
      if (!m) m = Array.from({ length: gi === 2 ? 6 : 7 }, (_, k) => `${g.name} ${k + 1}`); return m; }); }
  let S = ls("dq_g_race", null);
  const fresh = () => ({ pos: G.map(() => 0), turn: 0, idx: G.map(() => 0), q: null, used: [], win: null, log: "" });
  if (!S || !S.pos) S = fresh();
  const save = () => sv("dq_g_race", S);

  /* ═══ HUD ═══ */
  box.innerHTML = `<div class="rc"><div class="rc-cv" id="rcCv"><div class="rc-load">⏳ 3D әлем жүктелуде…</div></div>
    <div class="rc-top" id="rcTop"></div>
    <div class="rc-bar"><button class="btn gold" id="rcCall">🎤 Оқушыны шақыру</button><button class="btn glass" id="rcSkip">⏭ Келесі топ</button><button class="btn glass" id="rcCam">🎥 Камера</button><button class="btn glass" id="rcReset">↺ Басынан</button><button class="btn glass" id="rcFull">⤢</button></div>
    <div class="rc-q" id="rcQ" hidden></div><div class="rc-win" id="rcWin" hidden></div></div>`;
  const $ = s => box.querySelector(s);
  function hud() { const T = teams(), g = S.turn % G.length, who = T[g][S.idx[g] % T[g].length];
    $("#rcTop").innerHTML = `<div class="rc-turn" style="--c:${GC[G[g].id]}">${window.PZ ? PZ(G[g].id) : ""}<span>Кезек: <b>${GN[G[g].id]}</b> тобы</span><em>🎤 ${esc(who)}</em></div>
      <div class="rc-prog">${G.map((x, k) => `<div style="--c:${x.color}"><b>${x.name}</b><i><u style="width:${S.pos[k] / STEPS * 100}%"></u></i><span>${S.pos[k]}/${STEPS}</span></div>`).join("")}</div>`; }

  /* ═══ 3D ═══ */
  let R = null;
  function loadThree(cb) { if (window.THREE) return cb(); const s = document.createElement("script"); s.src = "vendor/three.min.js"; s.onload = cb; s.onerror = () => { $("#rcCv").innerHTML = `<div class="rc-load">3D жүктелмеді — интернетті тексеріңіз</div>`; }; document.head.appendChild(s); }
  function label(text, color, big) { const c = document.createElement("canvas"), x = c.getContext("2d"); const f = big ? 44 : 34; x.font = `800 ${f}px Montserrat, Arial`; const w = Math.ceil(x.measureText(text).width) + 36; c.width = w; c.height = f + 26;
    x.font = `800 ${f}px Montserrat, Arial`; x.fillStyle = "rgba(8,22,44,.85)"; const r = c.height / 2; x.beginPath(); x.moveTo(r, 0); x.arcTo(w, 0, w, c.height, r); x.arcTo(w, c.height, 0, c.height, r); x.arcTo(0, c.height, 0, 0, r); x.arcTo(0, 0, w, 0, r); x.fill();
    x.strokeStyle = color; x.lineWidth = 5; x.stroke(); x.fillStyle = "#fff"; x.textBaseline = "middle"; x.textAlign = "center"; x.fillText(text, w / 2, c.height / 2 + 2);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); const k = big ? .016 : .011; sp.scale.set(w * k, c.height * k, 1); sp.renderOrder = 10; return sp; }
  function bubble(text) { const c = document.createElement("canvas"), x = c.getContext("2d"); x.font = "700 34px Montserrat, Arial"; const w = Math.min(760, Math.ceil(x.measureText(text).width) + 50); c.width = w; c.height = 96;
    x.fillStyle = "#fff"; x.strokeStyle = "#0b2545"; x.lineWidth = 5; const h = 70, r = 30; x.beginPath(); x.moveTo(r, 3); x.arcTo(w - 3, 3, w - 3, h, r); x.arcTo(w - 3, h, 3, h, r); x.lineTo(w / 2 + 16, h); x.lineTo(w / 2, 94); x.lineTo(w / 2 - 16, h); x.arcTo(3, h, 3, 3, r); x.arcTo(3, 3, w - 3, 3, r); x.fill(); x.stroke();
    x.font = "700 32px Montserrat, Arial"; x.fillStyle = "#0b2545"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, w / 2, h / 2 + 3);
    const t = new THREE.CanvasTexture(c); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(w * .012, c.height * .012, 1); sp.renderOrder = 11; return sp; }
  function kid(color, name, skin) { const T = THREE, g = new T.Group(), mat = c => new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .05 });
    const body = new T.Mesh(new T.CylinderGeometry(.34, .42, .9, 14), mat(color)); body.position.y = 1.05; body.castShadow = true; g.add(body);
    const belt = new T.Mesh(new T.CylinderGeometry(.43, .43, .1, 14), mat("#ffc83d")); belt.position.y = .78; g.add(belt);
    const head = new T.Mesh(new T.SphereGeometry(.32, 18, 14), mat(skin)); head.position.y = 1.78; head.castShadow = true; g.add(head);
    const hat = new T.Group(); const cone = new T.Mesh(new T.ConeGeometry(.3, .5, 14), mat("#fdf6e3")); cone.position.y = .22; hat.add(cone);
    const brim = new T.Mesh(new T.CylinderGeometry(.36, .36, .08, 16), mat("#111")); hat.add(brim); hat.position.y = 2.0; g.add(hat);
    const eye = (x) => { const e = new T.Mesh(new T.SphereGeometry(.045, 8, 6), mat("#111")); e.position.set(x, 1.82, .29); g.add(e); }; eye(-.11); eye(.11);
    const mk = (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d), mat(c));
    const legL = new T.Group(), legR = new T.Group(); [legL, legR].forEach((L, k) => { const m = mk(.16, .62, .18, "#2b2b3a"); m.position.y = -.31; m.castShadow = true; L.add(m); L.position.set(k ? .15 : -.15, .62, 0); g.add(L); });
    const armL = new T.Group(), armR = new T.Group(); [armL, armR].forEach((A, k) => { const m = mk(.13, .55, .14, color); m.position.y = -.27; A.add(m); const h = new T.Mesh(new T.SphereGeometry(.08, 8, 6), mat(skin)); h.position.y = -.56; A.add(h); A.position.set(k ? .45 : -.45, 1.42, 0); g.add(A); });
    const lab = label(name, color); lab.position.y = 2.6; lab.visible = false; g.add(lab);
    g.userData = { legL, legR, armL, armR, lab, run: 0, jump: 0, ph: Math.random() * 6 };
    return g; }
  function build() {
    const T = THREE, cv = $("#rcCv"); cv.innerHTML = "";
    const ren = new T.WebGLRenderer({ antialias: true, alpha: false }); ren.setPixelRatio(Math.min(2, devicePixelRatio)); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    ren.outputEncoding = T.sRGBEncoding; cv.appendChild(ren.domElement);
    const sc = new T.Scene(); sc.background = new T.Color("#5fb2ff"); sc.fog = new T.Fog("#a9d6ff", 60, 170);
    const cam = new T.PerspectiveCamera(48, 2, .1, 400);
    sc.add(new T.HemisphereLight("#e8f4ff", "#7a9a4a", .75));
    const sun = new T.DirectionalLight("#fff2d6", 1.1); sun.position.set(-20, 40, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, far: 120 }); sc.add(sun); sc.add(sun.target);
    const LEN = STEPS * STEP + 14, LANE = 6.2;
    /* жер */
    const gr = new T.Mesh(new T.PlaneGeometry(260, 260, 40, 40), new T.MeshStandardMaterial({ color: "#6fae3c", roughness: 1 }));
    gr.rotation.x = -Math.PI / 2; gr.position.z = -LEN / 2; gr.receiveShadow = true;
    const pa = gr.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); if (Math.abs(x) > 12) pa.setZ(i, Math.sin(x * .12) * Math.cos(y * .09) * 1.6); } gr.geometry.computeVertexNormals(); sc.add(gr);
    /* жолақтар */
    G.forEach((g, k) => { const x = (k - 1) * LANE; const lane = new T.Mesh(new T.BoxGeometry(LANE - .5, .12, LEN), new T.MeshStandardMaterial({ color: k % 2 ? "#e9d9a8" : "#f3e6bd", roughness: .9 }));
      lane.position.set(x, .06, -LEN / 2 + 4); lane.receiveShadow = true; sc.add(lane);
      for (let s = 1; s <= STEPS; s++) { const m = new T.Mesh(new T.BoxGeometry(LANE - .8, .14, .12), new T.MeshStandardMaterial({ color: "#ffffff" })); m.position.set(x, .08, START_Z - s * STEP); sc.add(m);
        const n = label(String(s), g.color); n.position.set(x + LANE / 2 - .7, .6, START_Z - s * STEP); n.scale.multiplyScalar(.7); sc.add(n); } });
    /* старт пен мәре */
    const chk = (z, a, b) => { const c = document.createElement("canvas"); c.width = 256; c.height = 32; const x = c.getContext("2d"); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * 16, j * 16, 16, 16); }
      const m = new T.Mesh(new T.BoxGeometry(LANE * 3, .15, 1), new T.MeshStandardMaterial({ map: new T.CanvasTexture(c) })); m.position.set(0, .1, z); sc.add(m); };
    chk(START_Z + 1, "#1f8fe0", "#ffffff"); const FZ = START_Z - STEPS * STEP; chk(FZ, "#ffc83d", "#0b2545");
    const pole = x => { const p = new T.Mesh(new T.CylinderGeometry(.18, .18, 7, 10), new T.MeshStandardMaterial({ color: "#ffc83d", metalness: .5, roughness: .3 })); p.position.set(x, 3.5, FZ); p.castShadow = true; sc.add(p); }; pole(-LANE * 1.6); pole(LANE * 1.6);
    const ban = document.createElement("canvas"); ban.width = 1024; ban.height = 160; { const x = ban.getContext("2d"); const gd = x.createLinearGradient(0, 0, 0, 160); gd.addColorStop(0, "#1f8fe0"); gd.addColorStop(1, "#0b2545"); x.fillStyle = gd; x.fillRect(0, 0, 1024, 160); x.strokeStyle = "#ffc83d"; x.lineWidth = 12; x.strokeRect(6, 6, 1012, 148); x.fillStyle = "#ffc83d"; x.font = "900 84px Montserrat, Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("МӘРЕ · АЗАТТЫҚ", 512, 84); }
    const bm = new T.Mesh(new T.BoxGeometry(LANE * 3.2, 1.6, .2), new T.MeshStandardMaterial({ map: new T.CanvasTexture(ban) })); bm.position.set(0, 6.4, FZ); bm.castShadow = true; sc.add(bm);
    /* ту */
    const flagG = new T.Group(); const fp = new T.Mesh(new T.CylinderGeometry(.1, .1, 5, 8), new T.MeshStandardMaterial({ color: "#ffd75a", metalness: .5 })); fp.position.y = 2.5; flagG.add(fp);
    const fc = new T.Mesh(new T.PlaneGeometry(2.4, 1.4, 16, 4), new T.MeshStandardMaterial({ color: "#29a8e0", side: T.DoubleSide })); fc.position.set(1.2, 4.2, 0); flagG.add(fc);
    const sunD = new T.Mesh(new T.CircleGeometry(.35, 20), new T.MeshStandardMaterial({ color: "#ffc83d", side: T.DoubleSide })); sunD.position.set(1.2, 4.2, .02); flagG.add(sunD);
    flagG.position.set(LANE * 1.6 + 1.2, 0, FZ - 2); sc.add(flagG);
    /* табиғат: таулар, киіз үйлер, ағаштар */
    const mtn = (x, z, h, r) => { const m = new T.Mesh(new T.ConeGeometry(r, h, 7), new T.MeshStandardMaterial({ color: "#6b7fa8", flatShading: true })); m.position.set(x, h / 2 - 1, z); sc.add(m);
      const sn = new T.Mesh(new T.ConeGeometry(r * .38, h * .38, 7), new T.MeshStandardMaterial({ color: "#ffffff", flatShading: true })); sn.position.set(x, h - h * .19 - 1, z); sc.add(sn); };
    for (let i = 0; i < 14; i++) mtn(-70 + i * 11 + Math.random() * 4, -LEN - 40 - Math.random() * 20, 18 + Math.random() * 16, 10 + Math.random() * 5);
    const yurt = (x, z) => { const y = new T.Group(); const w = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, 1.4, 18), new T.MeshStandardMaterial({ color: "#fbf7ee" })); w.position.y = .7; w.castShadow = true; y.add(w);
      const rf = new T.Mesh(new T.ConeGeometry(1.75, 1.1, 18), new T.MeshStandardMaterial({ color: "#f1e6cc" })); rf.position.y = 1.95; rf.castShadow = true; y.add(rf);
      const bd = new T.Mesh(new T.CylinderGeometry(1.62, 1.62, .2, 18), new T.MeshStandardMaterial({ color: "#c0392b" })); bd.position.y = 1.1; y.add(bd);
      const dr = new T.Mesh(new T.BoxGeometry(.6, .9, .1), new T.MeshStandardMaterial({ color: "#8c1d16" })); dr.position.set(0, .45, 1.6); y.add(dr); y.position.set(x, 0, z); y.rotation.y = x > 0 ? -1.2 : 1.2; sc.add(y); };
    [[-12, -6], [-14, -22], [12, -12], [15, -30], [-13, -40], [13, -48]].forEach(([x, z]) => yurt(x, z));
    const tree = (x, z) => { const t = new T.Group(); const tr = new T.Mesh(new T.CylinderGeometry(.15, .2, 1, 6), new T.MeshStandardMaterial({ color: "#7a5230" })); tr.position.y = .5; t.add(tr);
      const c = new T.Mesh(new T.ConeGeometry(.9, 2.4, 7), new T.MeshStandardMaterial({ color: "#2f7d4a", flatShading: true })); c.position.y = 2; c.castShadow = true; t.add(c); t.position.set(x, 0, z); sc.add(t); };
    for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; tree(s * (9 + Math.random() * 14), 4 - Math.random() * (LEN + 20)); }
    /* бұлттар */
    const clouds = []; for (let i = 0; i < 8; i++) { const c = new T.Group(); for (let j = 0; j < 4; j++) { const p = new T.Mesh(new T.SphereGeometry(1.6 + Math.random(), 10, 8), new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1 })); p.position.set(j * 1.8, Math.random() * .6, Math.random()); c.add(p); }
      c.position.set(-50 + Math.random() * 100, 22 + Math.random() * 8, -20 - Math.random() * 90); sc.add(c); clouds.push(c); }
    /* командалар */
    const TM = teams(), skins = ["#f1c9a5", "#e8b98f", "#f5d5b8", "#dca77f"];
    const crews = G.map((g, k) => { const grp = new T.Group(); const mem = TM[k].map((n, j) => { const c = kid(g.color, n, skins[(j + k) % 4]); c.position.set(((j % 3) - 1) * 1.25, 0, Math.floor(j / 3) * 1.5 + (j % 3 === 1 ? -.3 : 0)); c.rotation.y = Math.PI; grp.add(c); return c; });
      const fl = new T.Group(); const p = new T.Mesh(new T.CylinderGeometry(.06, .06, 3.2, 6), new T.MeshStandardMaterial({ color: "#ffd75a" })); p.position.y = 1.6; fl.add(p);
      const cl = new T.Mesh(new T.PlaneGeometry(1.3, .8), new T.MeshStandardMaterial({ color: g.color, side: T.DoubleSide })); cl.position.set(.65, 2.8, 0); fl.add(cl); fl.position.set(.5, 0, -1.2); grp.add(fl);
      const tl = label(g.name + " тобы", g.color, true); tl.position.set(0, 3.9, -1.6); grp.add(tl);
      grp.position.set((k - 1) * LANE, 0, START_Z - S.pos[k] * STEP); grp.userData = { mem, cl, target: START_Z - S.pos[k] * STEP, bub: null, bubT: 0 }; sc.add(grp); return grp; });
    R = { ren, sc, cam, crews, flagG, fc, clouds, FZ, camMode: 0, t0: performance.now(), dance: -1 };
    const resize = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    new ResizeObserver(resize).observe(cv); resize();
    let camZ = 0;
    const loop = now => { requestAnimationFrame(loop); if (!cv.offsetParent) return; const t = (now - R.t0) / 1000;
      let lead = -1e9; crews.forEach((c, k) => { const u = c.userData, dz = u.target - c.position.z, moving = Math.abs(dz) > .05;
        c.position.z += dz * .035; lead = Math.max(lead, -c.position.z);
        u.mem.forEach((m, j) => { const d = m.userData, sp = moving ? 12 : 3, amp = moving ? .9 : .08; const s = Math.sin(t * sp + d.ph);
          d.legL.rotation.x = s * amp; d.legR.rotation.x = -s * amp; d.armL.rotation.x = -s * amp * .9; d.armR.rotation.x = s * amp * .9;
          let y = moving ? Math.abs(Math.sin(t * sp + d.ph)) * .18 : Math.abs(Math.sin(t * 2 + d.ph)) * .03;
          if (d.jump > 0) { d.jump -= .016; y += Math.sin((1 - d.jump) * Math.PI * 2) * 1.2 * Math.max(0, d.jump); m.rotation.y = Math.PI + (1 - d.jump) * Math.PI * 4; } else m.rotation.y = Math.PI;
          if (R.dance === k) { y += Math.abs(Math.sin(t * 8 + j)) * .6; d.armL.rotation.z = -2.6; d.armR.rotation.z = 2.6; } else { d.armL.rotation.z = 0; d.armR.rotation.z = 0; }
          m.position.y = y; });
        const pa = u.cl.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setZ(i, Math.sin(x * 4 - t * 6) * .12 * (x + .65)); } pa.needsUpdate = true;
        if (u.bub) { u.bubT -= .016; u.bub.material.opacity = Math.min(1, u.bubT * 2); if (u.bubT <= 0) { c.remove(u.bub); u.bub = null; } } });
      const fa = R.fc.geometry.attributes.position; for (let i = 0; i < fa.count; i++) { const x = fa.getX(i); fa.setZ(i, Math.sin(x * 3 - t * 5) * .15 * (x + 1.2)); } fa.needsUpdate = true;
      clouds.forEach((c, i) => { c.position.x += .01 + i * .002; if (c.position.x > 70) c.position.x = -70; });
      const tz = R.camMode === 1 ? -R.FZ - 4 : Math.max(-2, lead - 6); camZ += (tz - camZ) * .04;
      if (R.camMode === 2) { cam.position.set(Math.sin(t * .2) * 18, 10, -camZ + Math.cos(t * .2) * 18); cam.lookAt(0, 1, -camZ); }
      else { cam.position.set(R.camMode === 1 ? 0 : 5, 6, -camZ + 15); cam.lookAt(0, 1.4, -camZ - 8); }
      sun.position.set(-20, 40, -camZ + 20); sun.target.position.set(0, 0, -camZ - 10);
      ren.render(sc, cam); };
    requestAnimationFrame(loop); active();
  }
  function active() { if (!R) return; const T = teams(); R.crews.forEach((c, k) => c.userData.mem.forEach((m, j) => { const on = k === S.turn % G.length && j === S.idx[k] % c.userData.mem.length; m.userData.lab.visible = on; m.scale.setScalar(on ? 1.18 : 1); })); }
  function say(k, text) { if (!R) return; const c = R.crews[k], u = c.userData; if (u.bub) c.remove(u.bub); const b = bubble(text); b.position.set(0, 5.6, -1.2); c.add(b); u.bub = b; u.bubT = 3; }
  function moveTo(k) { if (!R) return; R.crews[k].userData.target = START_Z - S.pos[k] * STEP; }
  function jump(k, j) { if (!R) return; const m = R.crews[k].userData.mem[j % R.crews[k].userData.mem.length]; if (m) m.userData.jump = 1; }

  /* ═══ ойын барысы ═══ */
  function nextQ() { let pool = QS.map((_, k) => k).filter(k => !S.used.includes(k)); if (!pool.length) { S.used = []; pool = QS.map((_, k) => k); } const k = pool[Math.floor(Math.random() * pool.length)]; S.used.push(k); return k; }
  function showQ() { const T = teams(), g = S.turn % G.length, who = T[g][S.idx[g] % T[g].length], q = S.q;
    const el = $("#rcQ"); el.hidden = !q; if (!q) return;
    el.innerHTML = `<div class="rc-qc" style="--c:${GC[G[g].id]}"><small>${QS[q.k].t} · ${GN[G[g].id]} тобы · 🎤 ${esc(who)}</small><b>${QS[q.k].q}</b>
      <div class="rc-o">${QS[q.k].o.map((o, i) => `<button data-ro="${i}" class="${q.pick != null ? (i === QS[q.k].a ? "ok" : (i === q.pick ? "no" : "")) : ""}" ${q.pick != null ? "disabled" : ""}><i>${"АӘБВ"[i]}</i>${o}</button>`).join("")}</div>
      ${q.pick != null ? `<div class="rc-fb">${q.pick === QS[q.k].a ? `✅ Дұрыс! ${GN[G[g].id]} командасы алға жүгіреді!` : "❌ Қате — команда орнында қалады"}${QS[q.k].e ? `<p>${QS[q.k].e}</p>` : ""}<button class="btn gold" id="rcGo">${q.pick === QS[q.k].a ? "🏃 Алға!" : "Келесі топ →"}</button></div>` : ""}</div>`; }
  function win(k) { S.win = G[k].id; R && (R.dance = k, R.camMode = 1); boom(260); star(G[k].id, 3); say(k, "Жеңдік! Азаттық туы біздікі!");
    $("#rcWin").hidden = false; $("#rcWin").innerHTML = `<div><b>🏆 ${GN[G[k].id]} тобы — бәйгенің жеңімпазы!</b><span>«Жыр дүлдүлі» атағы мен +3 ⭐</span><button class="btn gold" id="rcNew">↺ Жаңа бәйге</button></div>`; }
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const g = S.turn % G.length;
    if (b.id === "rcCall" && !S.q && !S.win) { S.q = { k: nextQ(), pick: null }; const T = teams(); say(g, `${T[g][S.idx[g] % T[g].length]}, сәттілік!`); }
    else if (b.dataset.ro != null && S.q && S.q.pick == null) { S.q.pick = +b.dataset.ro; const ok = S.q.pick === QS[S.q.k].a, T = teams(), who = T[g][S.idx[g] % T[g].length];
      if (ok) { star(G[g].id, 1); boom(40); jump(g, S.idx[g]); say(g, pick(CHEER).replace("{g}", GN[G[g].id]).replace("{n}", who)); } else say(g, pick(SAD)); }
    else if (b.id === "rcGo" && S.q) { const ok = S.q.pick === QS[S.q.k].a; S.q = null;
      if (ok) { S.pos[g] = Math.min(STEPS, S.pos[g] + 1); moveTo(g); G.forEach((_, k) => { if (k !== g && Math.random() < .5) say(k, pick(["Біз де жетеміз!", "Қуып жетеміз!", "Алға!"])); }); if (S.pos[g] >= STEPS) { setTimeout(() => win(g), 1600); } }
      S.idx[g]++; S.turn++; }
    else if (b.id === "rcSkip" && !S.q) { S.turn++; }
    else if (b.id === "rcCam") { if (R) R.camMode = (R.camMode + 1) % 3; }
    else if (b.id === "rcReset" || b.id === "rcNew") { S = fresh(); $("#rcWin").hidden = true; if (R) { R.dance = -1; R.camMode = 0; G.forEach((_, k) => moveTo(k)); } }
    else if (b.id === "rcFull") { const el = box.querySelector(".rc"); if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen && el.requestFullscreen(); }
    save(); hud(); showQ(); active(); });
  hud(); showQ();
  /* 3D тек бет көрінгенде жүктеледі */
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting) && !R) { io.disconnect(); loadThree(build); } }); io.observe(box);
  /* топқа бөлінгенде аттарды жаңарту үшін */
  window.addEventListener("storage", () => {});
})();

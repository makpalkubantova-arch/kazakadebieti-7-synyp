/* 3D: киіз үй, кейіпкерлер, қой, Қазақстан картасы бойынша саяхат (Three.js r128) */
(() => {
const T = window.THREE; if (!T) return;
const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: o.r ?? .65, metalness: o.m ?? .05, emissive: o.e || 0, emissiveIntensity: o.ei || 1, side: o.side || T.FrontSide, map: o.map || null, transparent: !!o.op, opacity: o.op ?? 1 });
const cast = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
function canvasTex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 4; return t; }
function label(text, o = {}) {
  const fs = o.fs || 44, c = document.createElement("canvas"), g = c.getContext("2d"); g.font = `800 ${fs}px "PT Serif", Montserrat, serif`;
  const w = Math.ceil(g.measureText(text).width) + 44; c.width = w; c.height = fs + 30; g.font = `800 ${fs}px "PT Serif", Montserrat, serif`;
  const r = c.height / 2; g.fillStyle = o.bg || "rgba(58,15,8,.92)"; g.beginPath(); g.moveTo(r, 0); g.arcTo(w, 0, w, c.height, r); g.arcTo(w, c.height, 0, c.height, r); g.arcTo(0, c.height, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill();
  g.strokeStyle = o.line || "#f2c14e"; g.lineWidth = 3; g.stroke(); g.fillStyle = o.col || "#fff1b8"; g.textBaseline = "middle"; g.fillText(text, 22, c.height / 2 + 2);
  const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false, transparent: true })); const k = (o.k || .02) / 1; s.scale.set(w * k, c.height * k, 1); s.renderOrder = 20; return s;
}
/* ---------- киіз үй ---------- */
const keregeTex = () => canvasTex(512, 128, (g, w, h) => { g.fillStyle = "#fbf3e2"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(170,130,80,.35)"; g.lineWidth = 3;
  for (let x = -h; x < w + h; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.moveTo(x + h, 0); g.lineTo(x, h); g.stroke(); } });
const bandTex = () => canvasTex(512, 64, (g, w, h) => { g.fillStyle = "#b3261e"; g.fillRect(0, 0, w, h); g.strokeStyle = "#f2c14e"; g.lineWidth = 4;
  for (let x = 16; x < w; x += 32) { g.beginPath(); g.arc(x - 6, h / 2, 6, Math.PI * .1, Math.PI * 1.4); g.moveTo(x + 12, h / 2); g.arc(x + 6, h / 2, 6, Math.PI * 1.6, Math.PI * .9, true); g.stroke(); }
  g.fillStyle = "#f2c14e"; g.fillRect(0, 2, w, 4); g.fillRect(0, h - 6, w, 4); });
const domeTex = () => canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(180,140,90,.28)"; g.lineWidth = 3; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  g.fillStyle = "#b3261e"; g.fillRect(0, h * .55, w, 14); g.fillStyle = "#f2c14e"; g.fillRect(0, h * .55 + 5, w, 4); });
let TEX = null;
function makeYurt(s = 1) {
  TEX = TEX || { k: keregeTex(), b: bandTex(), d: domeTex() };
  const g = new T.Group();
  const wall = new T.Mesh(new T.CylinderGeometry(1, 1, .72, 40, 1, true), M(0xffffff, { map: TEX.k, side: T.DoubleSide })); wall.position.y = .36; g.add(wall);
  const b1 = new T.Mesh(new T.CylinderGeometry(1.025, 1.025, .14, 40, 1, true), M(0xffffff, { map: TEX.b })); b1.position.y = .66; g.add(b1);
  const b2 = b1.clone(); b2.position.y = .07; g.add(b2);
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new T.Vector2(1.04 - t * .8 - Math.sin(t * Math.PI) * -.08, .72 + Math.sin(t * Math.PI / 2) * .62)); }
  const dome = new T.Mesh(new T.LatheGeometry(pts, 40), M(0xffffff, { map: TEX.d, side: T.DoubleSide })); g.add(dome);
  const crown = new T.Mesh(new T.TorusGeometry(.25, .055, 10, 32), M(0xf2c14e, { m: .7, r: .3 })); crown.rotation.x = Math.PI / 2; crown.position.y = 1.35; g.add(crown);
  const cap = new T.Mesh(new T.CircleGeometry(.23, 24), M(0x6e2a10)); cap.rotation.x = -Math.PI / 2; cap.position.y = 1.34; g.add(cap);
  for (let i = 0; i < 2; i++) { const bar = new T.Mesh(new T.TorusGeometry(.22, .025, 6, 16, Math.PI), M(0xf2c14e, { m: .7, r: .3 })); bar.position.y = 1.35; bar.rotation.y = i * Math.PI / 2; g.add(bar); }
  const door = new T.Group(); const fr = new T.Mesh(new T.BoxGeometry(.4, .58, .05), M(0xf2c14e, { m: .6, r: .35 })); const dd = new T.Mesh(new T.BoxGeometry(.33, .52, .06), M(0xc0392b)); dd.position.z = .01; door.add(fr, dd);
  door.position.set(0, .29, 1.01); g.add(door);
  g.scale.setScalar(s); return cast(g);
}
/* ---------- кейіпкерлер ---------- */
const PT = {
  tore: { robe: 0xc0392b, trim: 0xf2c14e, hat: "bork", beard: 0x2a1a10, acc: "sceptre" },
  qozha: { robe: 0x2f8f6a, trim: 0xf2e6c8, hat: "turban", beard: 0x3a2a1a, acc: "" },
  bi: { robe: 0x5a2a6e, trim: 0xf2c14e, hat: "takia", beard: 0xf4f1ea, acc: "staff" },
  batyr: { robe: 0x8e9aa8, trim: 0xc0392b, hat: "helmet", beard: 0x1e140c, acc: "spear", shield: true },
  bai: { robe: 0x1f6f8b, trim: 0xf2c14e, hat: "tymak", beard: 0x2a1a10, acc: "", wide: 1.2 },
  sharua: { robe: 0x9a6a3a, trim: 0xd9c3a0, hat: "kalpak", acc: "crook" },
  tolengit: { robe: 0x6e3a1e, trim: 0xc9a24a, hat: "guard", acc: "spear" },
  qul: { robe: 0x8a8072, trim: 0x8a8072, hat: "cap", acc: "" }
};
function makePerson(type, s = 1) {
  const o = PT[type] || PT.sharua, g = new T.Group(), w = o.wide || 1;
  const pts = [new T.Vector2(.001, 0), new T.Vector2(.3 * w, 0), new T.Vector2(.26 * w, .2), new T.Vector2(.2 * w, .45), new T.Vector2(.16 * w, .62), new T.Vector2(.1, .66), new T.Vector2(.001, .66)];
  const robe = new T.Mesh(new T.LatheGeometry(pts, 20), M(o.robe, { r: .55 })); g.add(robe);
  const trim = new T.Mesh(new T.TorusGeometry(.295 * w, .022, 6, 24), M(o.trim, { m: .5, r: .4 })); trim.rotation.x = Math.PI / 2; trim.position.y = .02; g.add(trim);
  const belt = new T.Mesh(new T.TorusGeometry(.215 * w, .02, 6, 24), M(o.trim, { m: .5 })); belt.rotation.x = Math.PI / 2; belt.position.y = .4; g.add(belt);
  const arm = side => { const a = new T.Mesh(new T.CylinderGeometry(.05, .07, .42, 8), M(o.robe)); a.position.set(side * .2 * w, .42, 0); a.rotation.z = side * .25; return a; };
  const aL = arm(-1), aR = arm(1); g.add(aL, aR);
  const skin = M(0xe2ad80, { r: .7 });
  const head = new T.Mesh(new T.SphereGeometry(.13, 18, 14), skin); head.position.y = .8; g.add(head);
  const eyes = new T.Mesh(new T.BoxGeometry(.12, .018, .01), M(0x1e140c)); eyes.position.set(0, .82, .125); g.add(eyes);
  if (o.beard != null) { const b = new T.Mesh(new T.ConeGeometry(.08, .16, 10), M(o.beard)); b.position.set(0, .68, .08); b.rotation.x = Math.PI; g.add(b); }
  const hat = new T.Group(); hat.position.y = .88; g.add(hat);
  switch (o.hat) {
    case "bork": { const f = new T.Mesh(new T.CylinderGeometry(.16, .16, .08, 16), M(0x5a3a22, { r: .9 })); const t = new T.Mesh(new T.SphereGeometry(.13, 16, 10, 0, 6.3, 0, 1.6), M(0xc0392b)); t.position.y = .03; const fe = new T.Mesh(new T.ConeGeometry(.03, .16, 6), M(0xffffff)); fe.position.y = .2; hat.add(f, t, fe); break; }
    case "turban": { const t = new T.Mesh(new T.SphereGeometry(.16, 16, 12), M(0xffffff)); t.scale.y = .65; t.position.y = .02; hat.add(t); break; }
    case "takia": { const t = new T.Mesh(new T.SphereGeometry(.135, 16, 8, 0, 6.3, 0, 1.4), M(0x2a1038)); hat.add(t); break; }
    case "helmet": { const t = new T.Mesh(new T.ConeGeometry(.15, .3, 16), M(0xcfd6de, { m: .9, r: .25 })); t.position.y = .1; const p = new T.Mesh(new T.SphereGeometry(.03, 8, 6), M(0xc0392b)); p.position.y = .27; hat.add(t, p); break; }
    case "tymak": { const t = new T.Mesh(new T.SphereGeometry(.18, 16, 10), M(0x7a5232, { r: .95 })); t.scale.y = .7; const r = new T.Mesh(new T.SphereGeometry(.1, 12, 8, 0, 6.3, 0, 1.6), M(0xc0392b)); r.position.y = .08; hat.add(t, r); break; }
    case "kalpak": { const t = new T.Mesh(new T.ConeGeometry(.14, .3, 16), M(0xfbf6ea)); t.position.y = .1; const br = new T.Mesh(new T.TorusGeometry(.14, .025, 6, 18), M(0x1e140c)); br.rotation.x = Math.PI / 2; hat.add(t, br); break; }
    case "guard": { const t = new T.Mesh(new T.ConeGeometry(.14, .22, 14), M(0x7a4a24)); t.position.y = .06; hat.add(t); break; }
    case "cap": { const t = new T.Mesh(new T.SphereGeometry(.135, 14, 8, 0, 6.3, 0, 1.3), M(0x6e665a)); hat.add(t); break; }
  }
  if (o.acc === "staff" || o.acc === "crook" || o.acc === "spear" || o.acc === "sceptre") {
    const st = new T.Mesh(new T.CylinderGeometry(.02, .02, 1.05, 6), M(o.acc === "sceptre" ? 0xf2c14e : 0x7a4a24, { m: o.acc === "sceptre" ? .7 : 0 })); st.position.set(.3 * w, .5, .05); g.add(st);
    if (o.acc === "spear") { const tip = new T.Mesh(new T.ConeGeometry(.04, .16, 6), M(0xdfe5ea, { m: .9, r: .2 })); tip.position.set(.3 * w, 1.1, .05); g.add(tip); }
    else { const k = new T.Mesh(new T.SphereGeometry(.045, 10, 8), M(0xf2c14e, { m: .7, r: .3 })); k.position.set(.3 * w, 1.04, .05); g.add(k); }
  }
  if (o.shield) { const sh = new T.Mesh(new T.CylinderGeometry(.17, .17, .03, 20), M(0xc0392b)); sh.rotation.z = Math.PI / 2; sh.rotation.y = Math.PI / 2; sh.position.set(-.27, .42, .06); const bo = new T.Mesh(new T.SphereGeometry(.05, 10, 8), M(0xf2c14e, { m: .7 })); bo.position.set(-.27, .42, .09); g.add(sh, bo); }
  g.userData = { aL, aR, head };
  g.scale.setScalar(s); return cast(g);
}
function makeSheep(s = 1) {
  const g = new T.Group(); const wool = M(0xf6f1e6, { r: .95 });
  const body = new T.Mesh(new T.SphereGeometry(.22, 12, 10), wool); body.scale.set(1.3, .9, .9); body.position.y = .26; g.add(body);
  const head = new T.Mesh(new T.SphereGeometry(.09, 10, 8), M(0x2a1e16)); head.position.set(.3, .3, 0); g.add(head);
  for (const [x, z] of [[.15, .1], [.15, -.1], [-.15, .1], [-.15, -.1]]) { const l = new T.Mesh(new T.CylinderGeometry(.025, .025, .18, 5), M(0x2a1e16)); l.position.set(x, .09, z); g.add(l); }
  g.userData.head = head; g.scale.setScalar(s); return cast(g);
}
function smoke(scene, at, n = 6, sc = 1, vis = () => 1) {
  const tex = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,.75)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const ps = []; for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); scene.add(s); ps.push({ s, ph: i / n }); }
  return t => ps.forEach(p => { const u = (t * .12 + p.ph) % 1; p.s.position.set(at.x + Math.sin(u * 6 + p.ph * 9) * .3 * sc, at.y + u * 3 * sc, at.z); p.s.scale.setScalar((.4 + u * 1.2) * sc); p.s.material.opacity = (1 - u) * .55 * vis(); });
}
function walker(p, cx, cz, r, sp, ph) { return t => { const a = t * sp + ph; p.position.x = cx + Math.cos(a) * r; p.position.z = cz + Math.sin(a) * r; p.rotation.y = -a + (sp > 0 ? Math.PI : 0); const sw = Math.sin(t * 6 + ph) * .35; p.userData.aL.rotation.x = sw; p.userData.aR.rotation.x = -sw; p.position.y = (p.userData.y0 || 0) + Math.abs(Math.sin(t * 6 + ph)) * .03; }; }
function idler(p, ph) { return t => { p.userData.head.rotation.y = Math.sin(t * .8 + ph) * .5; p.userData.aR.rotation.x = Math.sin(t * 1.4 + ph) * .25; }; }
function grazer(sh, ph) { return t => { sh.userData.head.position.y = .3 - (Math.sin(t * 1.2 + ph) > .3 ? .12 : 0); sh.rotation.y += Math.sin(t * .3 + ph) * .002; }; }
function lights(scene, shadowSize = 30) {
  scene.add(new T.HemisphereLight(0xfff1d6, 0x5a2a14, .7)); scene.add(new T.AmbientLight(0xffffff, .15));
  const sun = new T.DirectionalLight(0xffe2b0, .95); sun.position.set(30, 50, 25); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -shadowSize; c.right = c.top = shadowSize; c.near = 1; c.far = 160; sun.shadow.bias = -.0005; scene.add(sun);
  return sun;
}
function renderer(host) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  host.appendChild(r.domElement); return r;
}
function fitter(host, r, cam) { const f = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; r.setSize(w, h, false); r.domElement.style.width = w + "px"; r.domElement.style.height = h + "px"; cam.aspect = w / h; cam.updateProjectionMatrix(); }; new ResizeObserver(f).observe(host); f(); }
const ornTex = () => canvasTex(1024, 1024, (g, w) => { const c = w / 2; g.fillStyle = "#7a1912"; g.fillRect(0, 0, w, w);
  const rg = g.createRadialGradient(c, c, 100, c, c, c); rg.addColorStop(0, "#a3321f"); rg.addColorStop(1, "#5a120c"); g.fillStyle = rg; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  g.strokeStyle = "#f2c14e"; g.lineWidth = 10; [500, 470, 300].forEach(r => { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); });
  g.lineWidth = 7; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, x = c + Math.cos(a) * 485, y = c + Math.sin(a) * 485; g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2);
    g.beginPath(); g.arc(-9, 0, 9, 0, Math.PI, true); g.moveTo(18, 0); g.arc(9, 0, 9, 0, Math.PI, true); g.stroke(); g.restore(); } });

/* табиғи тау жотасы (пирамида емес): шу-функциямен жасалған, қарлы шыңдар */
function mountainRing(R = 46, H = 9) {
  const SA = 260, ST = 14, pos = [], col = [], idx = [];
  const h = a => Math.max(.25, .55 + .45 * Math.sin(a * 3 + 1.3) * .6 + .35 * Math.sin(a * 7 + 2) + .18 * Math.sin(a * 17 + .5) + .1 * Math.sin(a * 37 + 4) + .06 * Math.sin(a * 71));
  const snow = new T.Color(0xfbf7f2), rock = new T.Color(0x8a6262), dark = new T.Color(0x6a4a4e), foot = new T.Color(0xa8864a);
  for (let i = 0; i <= SA; i++) { const a = i / SA * Math.PI * 2, hh = H * h(a);
    for (let j = 0; j <= ST; j++) { const t = j / ST, r = R - 9 + 18 * t, prof = Math.pow(1 - Math.abs(2 * t - 1), 1.35), jag = (Math.sin(a * 53 + j * 1.7) + Math.sin(a * 97 - j * 2.3)) * .35 * prof;
      const y = -1 + (hh + 1) * prof + jag; pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
      const k = (y + 1) / (H * 1.1); const c = k > .62 ? snow.clone().lerp(rock, Math.max(0, .75 - k)) : k > .25 ? rock.clone().lerp(dark, (i + j) % 3 * .2) : foot.clone().lerp(rock, k * 3); col.push(c.r, c.g, c.b); } }
  for (let i = 0; i < SA; i++) for (let j = 0; j < ST; j++) { const p = i * (ST + 1) + j, q = p + ST + 1; idx.push(p, q, p + 1, q, q + 1, p + 1); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .95, side: T.DoubleSide })); m.receiveShadow = true; return m;
}

/* ---------- басты бет: айналып тұрған киіз үй ауылы ---------- */
window.makeYurtHero = function (host, opts = {}) {
  const r = renderer(host), scene = new T.Scene(); scene.fog = new T.Fog(0xf4b27a, 40, 95);
  const cam = new T.PerspectiveCamera(36, 1, .1, 200); fitter(host, r, cam); lights(scene, 14);
  const ground = new T.Mesh(new T.CylinderGeometry(11, 11.6, 1, 64), [M(0x8a6a2a), M(0xc9a24a), M(0x6e5a1e)]); ground.position.y = -.5; ground.receiveShadow = true; scene.add(ground);
  const rim = new T.Mesh(new T.TorusGeometry(11.2, .18, 8, 80), M(0xf2c14e, { m: .7, r: .3 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0; scene.add(rim);
  const grass = canvasTex(512, 512, (g, w) => { g.fillStyle = "#c9a24a"; g.fillRect(0, 0, w, w); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${110 + Math.random() * 50},${30 + Math.random() * 20},.5)`; g.fillRect(Math.random() * w, Math.random() * w, 2, 6); } });
  ground.material[1].map = grass; ground.material[1].needsUpdate = true;
  scene.add(mountainRing(46, 9));
  const y = makeYurt(3.2); scene.add(y);
  const y2 = makeYurt(1.7); y2.position.set(-6.2, 0, -3.5); y2.rotation.y = .6; scene.add(y2);
  const y3 = makeYurt(1.5); y3.position.set(6, 0, -4); y3.rotation.y = -.5; scene.add(y3);
  const anim = [smoke(scene, new T.Vector3(0, 4.5, 0), 7, 1.3)];
  const ppl = [["bi", 2.2, 4.4, 0], ["batyr", -2.4, 4.6, .3], ["tore", 0, 5.2, 0], ["sharua", 5.5, 3, -.6], ["bai", -5.6, 2.8, .6], ["qozha", 3.6, 5.6, -.2]];
  ppl.forEach(([t, x, z, ry], i) => { const p = makePerson(t, 1.35); p.position.set(x, 0, z); p.rotation.y = ry; scene.add(p); anim.push(idler(p, i)); });
  const w1 = makePerson("tolengit", 1.3); scene.add(w1); anim.push(walker(w1, 0, 0, 7.6, .25, 0));
  const w2 = makePerson("qul", 1.25); scene.add(w2); anim.push(walker(w2, 0, 0, 8.6, -.18, 2));
  for (let i = 0; i < 9; i++) { const sh = makeSheep(1.1); sh.position.set(-7 + (i % 3) * 1.1 + Math.random() * .4, 0, 5 + Math.floor(i / 3) * 1 + Math.random() * .3); sh.rotation.y = Math.random() * 6; scene.add(sh); anim.push(grazer(sh, i)); }
  let az = .4, drag = null;
  host.addEventListener("pointerdown", e => drag = { x: e.clientX, a: az }); addEventListener("pointerup", () => drag = null);
  addEventListener("pointermove", e => { if (drag) az = drag.a - (e.clientX - drag.x) * .006; });
  const intro = { t0: performance.now() };
  (function f(now) { requestAnimationFrame(f); if (opts.isActive && !opts.isActive()) return; const t = now / 1000, k = Math.min(1, (now - intro.t0) / 2600), e = 1 - Math.pow(1 - k, 3);
    if (!drag) az += .0018; const d = 30 - 9 * e; cam.position.set(Math.sin(az) * d, 7 + 7 * (1 - e) + 2, Math.cos(az) * d); cam.lookAt(0, 2.2, 0);
    y.scale.setScalar(3.2 * (.6 + .4 * e)); anim.forEach(a => a(t)); r.render(scene, cam); })(performance.now());
  return {};
};

/* ---------- рефлексия: киіз үйді бірге тігеміз ---------- */
window.makeYurtBuild = function (host, opts = {}) {
  const r = renderer(host), scene = new T.Scene(); scene.fog = new T.Fog(0xf4b27a, 30, 80);
  const cam = new T.PerspectiveCamera(38, 1, .1, 200); fitter(host, r, cam); lights(scene, 12);
  const ground = new T.Mesh(new T.CylinderGeometry(9, 9.4, .6, 64), M(0xc9a24a, { r: .95 })); ground.position.y = -.3; ground.receiveShadow = true; scene.add(ground);
  const rim = new T.Mesh(new T.TorusGeometry(9.1, .14, 8, 80), M(0xf2c14e, { m: .7, r: .3 })); rim.rotation.x = Math.PI / 2; scene.add(rim);
  const carpet = new T.Mesh(new T.CircleGeometry(2.9, 48), M(0xffffff, { map: ornTex(), r: .9 })); carpet.rotation.x = -Math.PI / 2; carpet.position.y = .01; carpet.receiveShadow = true; scene.add(carpet);
  scene.add(mountainRing(34, 7));
  const R = 3, WH = 2.1, CR = .72, CY = 3.95, wood = M(0xc9772f, { r: .6 }), red = M(0xc0392b);
  const ker = [], N = 40;
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, g = new T.Group();
    const L = Math.hypot(2 * Math.PI * R / N * 1.4, WH); [1, -1].forEach(sg => { const b = new T.Mesh(new T.BoxGeometry(.05, L, .05), wood); b.rotation.z = sg * Math.atan2(2 * Math.PI * R / N * 1.4, WH); g.add(b); });
    g.position.set(Math.cos(a) * R, WH / 2, Math.sin(a) * R); g.rotation.y = -a + Math.PI / 2; g.scale.setScalar(.001); scene.add(cast(g)); ker.push(g); }
  const door = new T.Group(); const df = new T.Mesh(new T.BoxGeometry(.9, 1.6, .08), M(0xf2c14e, { m: .6, r: .35 })); const dd = new T.Mesh(new T.BoxGeometry(.76, 1.48, .1), red); door.add(df, dd); door.position.set(0, .8, R + .02); door.scale.setScalar(.001); scene.add(cast(door));
  const uyq = [], U = 44;
  for (let i = 0; i < U; i++) { const a = i / U * Math.PI * 2, c = new T.CatmullRomCurve3([new T.Vector3(Math.cos(a) * R, WH, Math.sin(a) * R), new T.Vector3(Math.cos(a) * (R * .72), WH + 1.25, Math.sin(a) * (R * .72)), new T.Vector3(Math.cos(a) * CR, CY, Math.sin(a) * CR)]);
    const t = new T.Mesh(new T.TubeGeometry(c, 16, .035, 5), wood); t.castShadow = true; t.visible = false; scene.add(t); uyq.push(t); }
  const shan = new T.Group(); const ring = new T.Mesh(new T.TorusGeometry(CR, .09, 10, 40), M(0xf2c14e, { m: .7, r: .3 })); ring.rotation.x = Math.PI / 2; shan.add(ring);
  for (let i = 0; i < 2; i++) { const k = new T.Mesh(new T.TorusGeometry(CR * .95, .05, 6, 24, Math.PI), M(0xf2c14e, { m: .7, r: .3 })); k.rotation.y = i * Math.PI / 2; shan.add(k); }
  shan.position.y = 9; scene.add(cast(shan));
  const felt = makeYurt(R * 1.01); felt.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0; o.material.depthWrite = false; } }); felt.visible = false; scene.add(felt);
  const smk = smoke(scene, new T.Vector3(0, 4.4, 0), 7, 1.1, () => st.done);
  const st = { p: 0, cur: 0, done: 0 };
  let az = .5, drag = null; host.addEventListener("pointerdown", e => drag = { x: e.clientX, a: az }); addEventListener("pointerup", () => drag = null); addEventListener("pointermove", e => { if (drag) az = drag.a - (e.clientX - drag.x) * .006; });
  const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  (function f(now) { requestAnimationFrame(f); if (opts.isActive && !opts.isActive()) return; const t = now / 1000;
    st.cur += (st.p - st.cur) * .05; const p = st.cur;
    const k = seg(p, 0, .3); ker.forEach((g, i) => { const v = Math.max(0, Math.min(1, k * N - i)); g.scale.setScalar(Math.max(.001, v)); });
    door.scale.setScalar(Math.max(.001, seg(p, .26, .3)));
    const u = seg(p, .3, .65); uyq.forEach((m, i) => m.visible = u * U > i + .2);
    const s = seg(p, .65, .8); shan.position.y = 9 - (9 - CY) * (1 - Math.pow(1 - s, 3)); shan.visible = s > 0; shan.rotation.y = (1 - s) * 3;
    const fe = seg(p, .8, 1); felt.visible = fe > 0; felt.traverse(o => { if (o.isMesh) o.material.opacity = fe; });
    st.done += ((p > .995 ? 1 : 0) - st.done) * .05; smk(t);
    if (!drag) az += .0022; const d = 15; cam.position.set(Math.sin(az) * d, 6.5, Math.cos(az) * d); cam.lookAt(0, 1.9, 0);
    r.render(scene, cam); })(performance.now());
  return { set: p => { st.p = Math.max(0, Math.min(1, p)); } };
};

/* ---------- Қазақстан картасы бойынша 3D саяхат ---------- */
window.makeKzTour = function (host, opts = {}) {
  const D = window.MAP3D; if (!D) return null;
  const COL = opts.colors || { uly: 0xc0392b, orta: 0xe0a82e, kishi: 0x1f9aa8 }, NAMES = opts.names || {};
  const r = renderer(host), scene = new T.Scene(); scene.fog = new T.Fog(0x7a2a18, 90, 170);
  const cam = new T.PerspectiveCamera(40, 1, .1, 400); fitter(host, r, cam); const sun = lights(scene, 60);
  const W = ([x, y]) => [(x - 500) / 10, (y - 300) / 10];
  const shape = pts => { const s = new T.Shape(); pts.forEach((p, i) => { const [X, Z] = W(p); i ? s.lineTo(X, -Z) : s.moveTo(X, -Z); }); return s; };
  const carpet = new T.Mesh(new T.CircleGeometry(75, 96), M(0xffffff, { map: ornTex(), r: .9 })); carpet.rotation.x = -Math.PI / 2; carpet.position.y = -.05; carpet.receiveShadow = true; scene.add(carpet);
  const base = new T.Mesh(new T.ExtrudeGeometry(shape(D.kz), { depth: 1, bevelEnabled: true, bevelSize: .4, bevelThickness: .4, bevelSegments: 2 }), M(0xf3e2c0, { r: .8 })); base.rotation.x = -Math.PI / 2; base.receiveShadow = true; base.castShadow = true; scene.add(base);
  const Z = {};
  for (const k in D.zhuz) { const g = new T.Group(); D.zhuz[k].forEach(ring => { const m = new T.Mesh(new T.ExtrudeGeometry(shape(ring), { depth: 1.6, bevelEnabled: true, bevelSize: .15, bevelThickness: .2, bevelSegments: 2 }), M(COL[k], { r: .45, m: .15, e: COL[k], ei: .08 })); m.rotation.x = -Math.PI / 2; m.position.y = 1.2; m.castShadow = m.receiveShadow = true; g.add(m); });
    g.position.y = -2.2; g.userData = { on: 0, tgt: 0, lift: 0 }; scene.add(g); Z[k] = g; }
  const top = 3.05;
  const border = new T.Line(new T.BufferGeometry().setFromPoints(D.kz.concat([D.kz[0]]).map(p => { const [X, Zz] = W(p); return new T.Vector3(X, top + .05, Zz); })), new T.LineBasicMaterial({ color: 0xfff1b8 })); scene.add(border);
  for (const n in D.rivers) { const c = new T.CatmullRomCurve3(D.rivers[n].map(p => { const [X, Zz] = W(p); return new T.Vector3(X, top + .02, Zz); })); const tb = new T.Mesh(new T.TubeGeometry(c, 60, .16, 6), M(0x5fd3e0, { e: 0x2bc0cf, ei: .4, r: .3 })); scene.add(tb); }
  for (const n in D.lakes) { const m = new T.Mesh(new T.ShapeGeometry(shape(D.lakes[n])), M(0x2bc0cf, { e: 0x1f9aa8, ei: .4, r: .2, m: .3 })); m.rotation.x = -Math.PI / 2; m.position.y = top + .04; scene.add(m); }
  D.cities.forEach(([n, x, y]) => { const [X, Zz] = W([x, y]); const pin = new T.Mesh(new T.CylinderGeometry(.08, .08, 1.1, 6), M(0xf2c14e, { m: .7, r: .3 })); pin.position.set(X, top + .55, Zz); const b = new T.Mesh(new T.SphereGeometry(.25, 12, 10), M(0xf2c14e, { m: .7, r: .3, e: 0x7a4a10, ei: .3 })); b.position.set(X, top + 1.15, Zz); scene.add(pin, b);
    const l = label(n, { fs: 30, k: .03 }); l.position.set(X, top + 2.1, Zz); scene.add(l); });
  /* әр жүздің ауылы */
  const anim = [], vill = {}, crew = { kishi: ["batyr", "sharua", "bi"], orta: ["tore", "bi", "bai"], uly: ["qozha", "batyr", "sharua"] };
  for (const k in D.centers) { const [X, Zz] = W(D.centers[k]); const v = new T.Group(); v.position.set(X, top, Zz); scene.add(v); vill[k] = v; v.scale.setScalar(.001);
    const y1 = makeYurt(2.4); v.add(y1); const y2 = makeYurt(1.5); y2.position.set(-3.8, 0, -2.2); v.add(y2); const y3 = makeYurt(1.35); y3.position.set(3.7, 0, -2.4); v.add(y3);
    crew[k].forEach((t, i) => { const p = makePerson(t, 1.35); p.position.set(-1.8 + i * 1.8, 0, 3.6); p.rotation.y = (i - 1) * -.3; v.add(p); anim.push(idler(p, i + k.length)); });
    const w = makePerson("tolengit", 1.25); v.add(w); anim.push(walker(w, 0, 0, 5.2, .3, k.length));
    for (let i = 0; i < 6; i++) { const sh = makeSheep(1.1); sh.position.set(3.6 + (i % 3) * 1, 0, 2.2 + Math.floor(i / 3) * 1); sh.rotation.y = i; v.add(sh); anim.push(grazer(sh, i)); }
    const lb = label(NAMES[k] || k, { fs: 52, k: .045, bg: "rgba(58,15,8,.94)" }); lb.position.set(0, 7.5, 0); lb.material.opacity = 0; v.add(lb); v.userData.lb = lb;
    anim.push(smoke(scene, new T.Vector3(X, top + 3.6, Zz), 5, 1.1, () => v.userData.s || 0)); }
  /* камера: шолу → Кіші → Орта → Ұлы → шолу */
  const VIEW = { all: [new T.Vector3(0, 82, 66), new T.Vector3(0, 0, 3)] };
  for (const k in D.centers) { const [X, Zz] = W(D.centers[k]); VIEW[k] = [new T.Vector3(X + 1.5, top + 5.8, Zz + 9), new T.Vector3(X, top + 2.4, Zz)]; }
  let from = { p: VIEW.all[0].clone(), l: VIEW.all[1].clone() }, to = { p: VIEW.all[0].clone(), l: VIEW.all[1].clone() }, ft = 1, tour = null, cur = null;
  const camP = VIEW.all[0].clone(), camL = VIEW.all[1].clone();
  function fly(key, dur = 2.6) { from = { p: camP.clone(), l: camL.clone() }; to = { p: VIEW[key][0].clone(), l: VIEW[key][1].clone() }; ft = 0; fly.d = dur; cur = key; }
  function show(k) { if (k === "all") { for (const z in Z) Z[z].userData.tgt = 1; return; } Z[k].userData.tgt = 1; for (const z in Z) Z[z].userData.lift = z === k ? 1 : 0; vill[k].userData.tgt = 1; }
  function focus(k) { stopTour(); show(k); fly(k); opts.onFocus && opts.onFocus(k); }
  function clear() { stopTour(); for (const z in Z) { Z[z].userData.tgt = 0; Z[z].userData.lift = 0; vill[z].userData.tgt = 0; } fly("all"); }
  function startTour() { stopTour(); const seq = ["all", "kishi", "orta", "uly", "all"]; let i = 0;
    const step = () => { const k = seq[i++]; if (!k) { tour = null; opts.onTourEnd && opts.onTourEnd(); return; } if (k === "all") { show("all"); for (const z in Z) Z[z].userData.lift = 0; } else { show(k); opts.onFocus && opts.onFocus(k); } fly(k, k === "all" ? 3 : 3.2); tour = setTimeout(step, k === "all" ? (i === 1 ? 3600 : 3200) : 7500); };
    step(); opts.onTourStart && opts.onTourStart(); }
  function stopTour() { if (tour) { clearTimeout(tour); tour = null; } }
  for (const k in vill) vill[k].userData.tgt = 0;
  let drag = null, yaw = 0;
  host.addEventListener("pointerdown", e => drag = { x: e.clientX, y0: yaw }); addEventListener("pointerup", () => drag = null);
  addEventListener("pointermove", e => { if (drag) yaw = drag.y0 + (e.clientX - drag.x) * .004; });
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  let last = performance.now();
  (function f(now) { requestAnimationFrame(f); if (opts.isActive && !opts.isActive()) { last = now; return; } const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000;
    if (ft < 1) { ft = Math.min(1, ft + dt / fly.d); const e = ease(ft); camP.lerpVectors(from.p, to.p, e); camP.y += Math.sin(e * Math.PI) * 10; camL.lerpVectors(from.l, to.l, e); }
    const off = camP.clone().sub(camL); off.applyAxisAngle(new T.Vector3(0, 1, 0), yaw); cam.position.copy(camL).add(off); cam.lookAt(camL);
    for (const k in Z) { const u = Z[k].userData; u.on += (u.tgt - u.on) * .06; Z[k].position.y = -2.2 + 2.2 * u.on + u.lift * .9 * u.on + (u.lift ? Math.sin(t * 2) * .08 : 0); }
    for (const k in vill) { const v = vill[k], u = v.userData; u.s = (u.s || 0) + (((u.tgt || 0) ? 1 : 0) - (u.s || 0)) * .07; const lift = Z[k].userData.lift * .9 * Z[k].userData.on; v.position.y = top + lift; v.scale.setScalar(Math.max(.001, u.s)); u.lb.material.opacity = u.s; }
    anim.forEach(a => a(t)); r.render(scene, cam); })(performance.now());
  return { focus, clear, startTour, stopTour, show: k => { show(k); } };
};
})();

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import glyphs from './glyphs.json';
import ain from './ain.json';
import logo from './logo.json';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const ease = (now, to, speed, dt) => now + (to - now) * (1 - Math.exp(-speed * dt));

// ---------- one 3D scene inside one element ----------
// It draws only while it is on screen. `mouse` runs from -1 to 1 and follows the cursor smoothly.
function stage(el, build) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { el.classList.add('no3d'); return; }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  el.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const mouse = new THREE.Vector2(), aim = new THREE.Vector2();
  const it = build({ scene, camera, mouse, renderer });
  const size = () => {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    it.fit(w / h);
    camera.updateProjectionMatrix();
    if (!raf) frame(performance.now(), true);
  };
  let raf = 0, last = 0, t = 0, slow = 0, ratio = Math.min(devicePixelRatio || 1, 2);
  function frame(now, once) {
    const real = (now - last) / 1000 || 0, dt = Math.min(real, 0.12);
    slow = real > 0.03 && real < 1 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 25 && ratio > 0.8) { ratio = Math.max(0.75, ratio * 0.75); slow = 0; renderer.setPixelRatio(ratio); }
    last = now; t += dt;
    mouse.x = ease(mouse.x, aim.x, 5, dt); mouse.y = ease(mouse.y, aim.y, 5, dt);
    it.update(t, dt);
    renderer.render(scene, camera);
    raf = once ? 0 : requestAnimationFrame(frame);
  }
  addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    aim.set(THREE.MathUtils.clamp((e.clientX - r.left) / r.width * 2 - 1, -1.3, 1.3), THREE.MathUtils.clamp(1 - (e.clientY - r.top) / r.height * 2, -1.3, 1.3));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => aim.set(0, 0));
  new ResizeObserver(size).observe(el);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { rootMargin: '80px' }).observe(el);
}

// Moves the camera back until a box of this width and height fits.
function frameBox(camera, w, h, aspect) {
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  return Math.max(h / 2 / half, w / 2 / half / aspect);
}
function sun(scene, x, y, z, power, spread, map = 2048) {
  const l = new THREE.DirectionalLight('#ffffff', power);
  l.position.set(x, y, z); l.castShadow = true; l.shadow.mapSize.set(map, map);
  Object.assign(l.shadow.camera, { left: -spread, right: spread, top: spread, bottom: -spread, near: 0.1, far: 30 });
  l.shadow.radius = 9; l.shadow.normalBias = 0.02;
  scene.add(l, l.target);
  return l;
}
function shadowWall(scene, z, opacity) {
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity }));
  wall.position.z = z; wall.receiveShadow = true; scene.add(wall);
}

// ---------- the name ----------
const nameStage = ({ scene, camera, mouse }) => {
  scene.environmentIntensity = 0.16;
  const light = sun(scene, -3, 4, 7, 1.75, 5);
  shadowWall(scene, -0.36, 0.2);
  // dark letters beside the blue logo, blue letters beside a photo
  const paint = new THREE.MeshPhysicalMaterial({ color: window.MY_PHOTO ? '#0a46f0' : '#14171f', roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.35 });
  const loader = new SVGLoader(), k = 1 / glyphs.cap;
  const letter = (ch) => {
    const path = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${glyphs[ch].d}"/></svg>`).paths[0];
    const g = new THREE.ExtrudeGeometry(SVGLoader.createShapes(path), { depth: 230, bevelThickness: 14, bevelSize: 9, bevelOffset: -9, bevelSegments: 5, curveSegments: 14 });
    g.scale(k, k, k); g.computeBoundingBox();
    const c = g.boundingBox.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z);
    const m = new THREE.Mesh(g, paint); m.castShadow = m.receiveShadow = true;
    m.userData.w = glyphs[ch].w * k;
    return m;
  };
  const words = ['SAIF', 'SHAH'].map((w) => [...w].map(letter));
  const letters = words.flat(); scene.add(...letters);
  const wide = words.map((w) => w.reduce((s, m) => s + m.userData.w, 0));

  // the card between the names: the dotted S logo, or a photo if MY_PHOTO is set in projects.js
  const PW = 0.86, PH = 1.5, s = new THREE.Shape(), r = PW / 2;
  s.absarc(0, PH / 2 - r, r, 0, Math.PI); s.absarc(0, -PH / 2 + r, r, Math.PI, Math.PI * 2); s.closePath();
  const face = new THREE.ShapeGeometry(s, 48), card = new THREE.Group();
  const front = new THREE.Mesh(face); front.position.z = 0.062;
  let dots = null; const spots = [], grid = new THREE.Matrix4();
  if (window.MY_PHOTO) {
    const uv = face.attributes.uv, pos = face.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / PW + 0.5, pos.getY(i) / PH + 0.5);
    const photo = new THREE.TextureLoader().load(window.MY_PHOTO); photo.colorSpace = THREE.SRGBColorSpace; photo.anisotropy = 8;
    front.material = new THREE.MeshBasicMaterial({ map: photo, toneMapped: false });
  } else {
    front.material = new THREE.MeshStandardMaterial({ color: '#0a46f0', roughness: 0.6 }); front.receiveShadow = true;
    const step = 0.068;
    logo.forEach((line, j) => line.forEach((size, i) => {
      const x = (i - 12) * step, y = (12 - j) * step;
      if (Math.hypot(x, Math.max(0, Math.abs(y) - (PH / 2 - r))) < r - step * 0.45) spots.push({ x, y, size: size * step, high: 0 });
    }));
    const dot = new THREE.CylinderGeometry(1, 1, 1, 20); dot.rotateX(Math.PI / 2); dot.translate(0, 0, 0.5);
    dots = new THREE.InstancedMesh(dot, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.22 }), spots.length);
    dots.castShadow = true; dots.receiveShadow = true; dots.frustumCulled = false; dots.position.z = 0.06; card.add(dots);
  }
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelThickness: 0.015, bevelSize: 0.015, curveSegments: 48 }), new THREE.MeshPhysicalMaterial({ color: '#f4f4f4', roughness: 0.4 }));
  body.position.z = -0.04; body.castShadow = true; card.add(front, body); scene.add(card);

  let stacked = false, dist = 8;
  const ray = new THREE.Vector3();
  return {
    fit(aspect) {
      stacked = aspect < 1.15;
      const row = (list, x, y) => { for (const m of list) { m.userData.home = new THREE.Vector3(x + m.userData.w / 2, y, 0); x += m.userData.w; } };
      if (stacked) {
        row(words[0], -wide[0] / 2, 1.18); row(words[1], -wide[1] / 2, -1.18); card.userData.home = new THREE.Vector3(0, 0, 0.32);
        dist = frameBox(camera, 2.5, 3.8, aspect);
      } else {
        const gap = PW + 0.16, total = wide[0] + gap + wide[1];
        row(words[0], -total / 2, 0); row(words[1], -total / 2 + wide[0] + gap, 0);
        card.userData.home = new THREE.Vector3(-total / 2 + wide[0] + gap / 2, 0, 0.3);
        dist = frameBox(camera, total + 0.42, 1.9, aspect);
      }
    },
    update(t, dt) {
      camera.position.set(mouse.x * 0.55, mouse.y * 0.35, dist); camera.lookAt(0, 0, 0);
      light.position.set(-2 + mouse.x * 3.5, 3 + mouse.y * 2, 8);
      const h = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * dist;
      ray.set(mouse.x * h * camera.aspect, mouse.y * h, 0);
      letters.forEach((m, i) => {
        const at = m.userData.home, dx = ray.x - at.x, dy = ray.y - at.y;
        const near = Math.exp(-(dx * dx + dy * dy) * 1.5) * (mouse.lengthSq() > 0.0004 ? 1 : 0);
        const p = calm ? 1 : THREE.MathUtils.clamp((t - 0.1 - i * 0.06) / 0.9, 0, 1), arrive = 1 - Math.pow(1 - p, 4);
        const sway = calm ? 0 : Math.sin(t * 0.8 + i * 0.7) * 0.035;
        m.position.set(at.x, at.y, ease(m.position.z, near * 0.42 - (1 - arrive) * 0.25, 7, dt || 1));
        m.rotation.y = ease(m.rotation.y, mouse.x * 0.2 + near * THREE.MathUtils.clamp(dx, -0.6, 0.6) * 0.9 + sway + (1 - arrive) * 1.3, 7, dt || 1);
        m.rotation.x = ease(m.rotation.x, -mouse.y * 0.14 - near * THREE.MathUtils.clamp(dy, -0.6, 0.6) * 0.5, 7, dt || 1);
      });
      const c = card.userData.home;
      card.position.set(c.x + mouse.x * 0.09, c.y + mouse.y * 0.07 + (calm ? 0 : Math.sin(t * 0.9) * 0.015), c.z);
      card.rotation.set(-mouse.y * 0.22, mouse.x * 0.34, 0);
      if (dots) {
        const touched = mouse.lengthSq() > 0.0004;
        spots.forEach((o, i) => {
          const dx = ray.x - card.position.x - o.x, dy = ray.y - card.position.y - o.y, big = o.size > 0.012;
          o.high = ease(o.high, (big ? 0.045 : 0.008) + (touched && big ? Math.exp(-(dx * dx + dy * dy) * 14) * 0.16 : 0), 9, dt || 1);
          grid.makeScale(o.size, o.size, o.high); grid.setPosition(o.x, o.y, 0); dots.setMatrixAt(i, grid);
        });
        dots.instanceMatrix.needsUpdate = true;
      }
    },
  };
};

// ---------- the learned letter, as a field of pins ----------
const pinStage = ({ scene, camera, mouse }) => {
  const N = 56, S = 0.05, ink = [...ain].map((c) => c / 9);
  scene.environmentIntensity = 0.5;
  const light = sun(scene, -2, 3, 4, 3, 2.4);
  const geo = new THREE.CylinderGeometry(S * 0.4, S * 0.4, 1, 9); geo.rotateX(Math.PI / 2); geo.translate(0, 0, 0.5);
  const pins = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.35 }), N * N);
  pins.castShadow = pins.receiveShadow = true; pins.frustumCulled = false;
  const group = new THREE.Group(); group.add(pins); scene.add(group);
  const noise = ink.map(() => Math.random()), height = new Float32Array(N * N), m = new THREE.Matrix4(), dark = new THREE.Color('#2b344b'), pale = new THREE.Color('#ffffff'), col = new THREE.Color();
  let dist = 8;
  return {
    fit(aspect) { dist = frameBox(camera, 3.75, 3.75, aspect); },
    update(t, dt) {
      camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
      group.rotation.set(-0.42 - mouse.y * 0.22, 0.32 + mouse.x * 0.38, 0.05);
      light.position.set(-2 + mouse.x * 3, 3, 4);
      const know = calm ? 1 : Math.min(1, t / 2.6), px = mouse.x * 1.5, py = mouse.y * 1.5, touched = mouse.lengthSq() > 0.0004;
      for (let i = 0; i < N * N; i++) {
        const x = (i % N - N / 2 + 0.5) * S, y = (N / 2 - (i / N | 0) - 0.5) * S;
        const guess = ink[i] * know + noise[i] * (1 - know) * 0.8, d = Math.hypot(x - px, y - py);
        const wave = touched ? Math.exp(-d * d * 7) * 0.32 : 0;
        height[i] = ease(height[i], 0.05 + guess * 0.34 + wave, 9, dt || 1);
        m.makeScale(1, 1, height[i]); m.setPosition(x, y, -0.15); pins.setMatrixAt(i, m);
        pins.setColorAt(i, col.copy(dark).lerp(pale, Math.min(1, guess + wave * 0.5)));
      }
      pins.instanceMatrix.needsUpdate = true; pins.instanceColor.needsUpdate = true;
    },
  };
};

// ---------- star pattern, glazed blue tile on plaster ----------
function star(n, r, rot, deg) {
  const R = r / Math.cos(Math.PI / n), h = r * Math.tan(Math.PI / n), a = THREE.MathUtils.degToRad(deg), v = h * Math.sin(a) / Math.sin(a + Math.PI / 2 - Math.PI / n), s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const p = rot + i * 2 * Math.PI / n, q = p + Math.PI / n;
    s[i ? 'lineTo' : 'moveTo'](r * Math.cos(p), r * Math.sin(p)); s.lineTo((R - v) * Math.cos(q), (R - v) * Math.sin(q));
  }
  s.closePath(); return s;
}
const starStage = ({ scene, camera, mouse }) => {
  scene.environmentIntensity = 0.25;
  const light = sun(scene, -3, 3, 2, 2.6, 3.4), D = 1, small = D / (1 + Math.SQRT2) / 2;
  const plaster = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: 0.85 });
  const glaze = new THREE.MeshPhysicalMaterial({ color: '#0a37bd', roughness: 0.6, clearcoat: 0.45, clearcoatRoughness: 0.2 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(4 * D, 4 * D, 0.12), plaster); base.position.z = -0.06; base.receiveShadow = base.castShadow = true;
  const big = [], little = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { big.push([x - 1.5, y - 1.5]); if (x < 3 && y < 3) little.push([x - 1, y - 1]); }
  const make = (list) => { const q = new THREE.InstancedMesh(new THREE.BufferGeometry(), glaze, list.length); list.forEach((p, i) => q.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p[0] * D, p[1] * D, 0))); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; return q; };
  const A = make(big), B = make(little), group = new THREE.Group(); group.add(base, A, B); scene.add(group);
  let drawn = 0, dist = 8;
  const shape = (deg) => {
    if (Math.abs(deg - drawn) < 0.25) return; drawn = deg;
    const o = { depth: 0.09, bevelThickness: 0.02, bevelSize: 0.016, bevelOffset: -0.026, bevelSegments: 2 };
    A.geometry.dispose(); B.geometry.dispose();
    A.geometry = new THREE.ExtrudeGeometry(star(8, D / 2, 0, deg), o); B.geometry = new THREE.ExtrudeGeometry(star(4, small, Math.PI / 4, deg), o);
  };
  return {
    fit(aspect) { dist = frameBox(camera, 5.3, 5.3, aspect); },
    update(t) {
      shape(58 + mouse.x * 16 + (calm ? 0 : Math.sin(t * 0.4) * 3));
      camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
      group.rotation.set(-0.36 - mouse.y * 0.16, -0.34 + mouse.x * 0.22, 0.04);
      light.position.set(-3 + mouse.x * 4.5, 2.6 + mouse.y * 2, 2.2);
    },
  };
};

// ---------- Naap mark ----------
const naapStage = ({ scene, camera, mouse }) => {
  scene.environmentIntensity = 0.9;
  const light = sun(scene, -3, 4, 6, 2.4, 3); shadowWall(scene, -0.3, 0.3);
  const black = new THREE.MeshPhysicalMaterial({ color: '#0c0d11', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 });
  const brass = new THREE.MeshStandardMaterial({ color: '#d99a4e', roughness: 0.24, metalness: 1 }), chalk = new THREE.MeshStandardMaterial({ color: '#f6f3ec', roughness: 0.6 });
  const mark = new THREE.Group(), K = 0.01, X = (x) => (x - 129) * K, Y = (y) => (92 - y) * K;
  const add = (s, mat, depth, bevel, z) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 5, curveSegments: 40 }), mat); m.position.z = z; m.castShadow = m.receiveShadow = true; mark.add(m); return m; };
  const alif = new THREE.Shape([[228, 62], [248, 62], [248, 118], [176, 118], [176, 8], [196, 8], [196, 98], [228, 98]].map((p) => new THREE.Vector2(X(p[0]), Y(p[1]))));
  const bowl = new THREE.Shape(), q = (a, b, c, d) => bowl.quadraticCurveTo(X(a), Y(b), X(c), Y(d)), l = (a, b) => bowl.lineTo(X(a), Y(b));
  bowl.moveTo(X(160), Y(66)); l(160, 84); q(160, 118, 126, 118); l(42, 118); q(8, 118, 8, 84); l(8, 66); l(28, 66); l(28, 84); q(28, 98, 42, 98); l(126, 98); q(140, 98, 140, 84); l(140, 66);
  add(alif, black, 0.24, 0.022, -0.12); add(bowl, black, 0.24, 0.022, -0.12);
  for (let i = 0; i < 6; i++) { const w = (i % 2 ? 6 : 10) * K, b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.024, 0.02), chalk); b.position.set(X(178) + w / 2, Y(20 + i * 14), 0.142); mark.add(b); }
  const buttons = [[238, 36], [68, 138], [100, 138], [84, 164]].map(([x, y]) => {
    const s = new THREE.Shape().absarc(0, 0, 0.125, 0, Math.PI * 2);
    for (const e of [-0.045, 0.045]) s.holes.push(new THREE.Path().absarc(e, 0, 0.018, 0, Math.PI * 2, true));
    const b = add(s, brass, 0.05, 0.01, -0.02); b.position.x = X(x); b.position.y = Y(y); return b;
  });
  scene.add(mark);
  let dist = 8;
  return {
    fit(aspect) { dist = frameBox(camera, 3.1, 2.3, aspect); },
    update(t) {
      camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
      mark.rotation.set(-0.12 - mouse.y * 0.3, -0.3 + mouse.x * 0.5 + (calm ? 0 : Math.sin(t * 0.6) * 0.05), 0);
      light.position.set(-3 + mouse.x * 4, 4 + mouse.y * 2, 6);
      buttons.forEach((b, i) => { b.rotation.z = mouse.x * 1.6 + i * 0.5; });
    },
  };
};

// ---------- projects from projects.js ----------
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const isDark = (hex) => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11 < 140; };
for (const p of window.MY_PROJECTS || []) {
  if (!p.title) continue;
  const bg = /^#[0-9a-f]{6}$/i.test(p.background || '') ? p.background : '#10131c';
  const text = make('div', { className: 'words' }, make('h2', { textContent: p.title }), make('p', { textContent: p.text || '' }));
  if (/^https?:\/\//.test(p.link || '')) text.append(make('p', {}, make('a', { href: p.link, textContent: 'See the code' })));
  const screen = make('div', { className: 'screen' });
  if (p.video) {
    const v = make('video', { src: p.video, muted: true, loop: true, playsInline: true, preload: 'metadata', controls: calm, tabIndex: calm ? 0 : -1 });
    v.setAttribute('aria-label', `${p.title}: recording of the site running`);
    screen.append(v);
    if (!calm) {
      const b = make('button', { type: 'button', textContent: 'Pause' }); let stopped = false;
      b.setAttribute('aria-label', `Pause the ${p.title} video`);
      b.onclick = () => { stopped = !stopped; stopped ? v.pause() : v.play().catch(() => {}); b.textContent = stopped ? 'Play' : 'Pause'; b.setAttribute('aria-label', `${b.textContent} the ${p.title} video`); };
      screen.append(b);
      new IntersectionObserver(([e]) => { if (e.isIntersecting && !stopped) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 }).observe(v);
    }
  } else if (p.image) screen.append(make('img', { src: p.image, alt: p.title, loading: 'lazy' }));
  const s = make('section', { className: `film ${isDark(bg) ? 'dark' : ''}` }, screen, text); s.style.background = bg;
  $('#projects').append(s);
}
// The screens lean towards the cursor.
if (!calm && matchMedia('(hover: hover)').matches) document.querySelectorAll('.film').forEach((s) => {
  const c = $('.screen', s);
  s.addEventListener('pointermove', (e) => { const r = s.getBoundingClientRect(); c.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 12}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 9}deg)`; });
  s.addEventListener('pointerleave', () => { c.style.transform = ''; });
});

stage($('#name'), nameStage); stage($('#pins'), pinStage); stage($('#stars'), starStage); stage($('#naap'), naapStage);

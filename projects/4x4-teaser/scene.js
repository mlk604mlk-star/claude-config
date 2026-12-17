const scene = new THREE.Scene();
const SKY = 0xf2b46b;
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 25, 120);
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 400);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(width, height);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const roadX = (z) => Math.sin(z * 0.035) * 9 + Math.sin(z * 0.011) * 4;
const roadY = (z) => Math.sin(z * 0.06) * 0.8;
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const terrainH = (x, z) => {
  const d = Math.abs(x - roadX(z));
  const hills = 1.2 * Math.sin(x * 0.12) * Math.cos(z * 0.09) + 0.5 * Math.sin(x * 0.37 + z * 0.29) + d * 0.12;
  const k = sstep(3.2, 8, d);
  return roadY(z) * (1 - k) + (roadY(z) + hills) * k;
};
const tGeo = new THREE.PlaneGeometry(160, 280, 200, 350);
tGeo.rotateX(-Math.PI / 2);
const pos = tGeo.attributes.position; const cols = [];
const cGrass = new THREE.Color(0x3d5a26), cDirt = new THREE.Color(0x8a6a42), cMoss = new THREE.Color(0x5b6e2a), tmp = new THREE.Color();
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i), z = pos.getZ(i) - 90;
  pos.setZ(i, z);
  pos.setY(i, terrainH(x, z));
  const d = Math.abs(x - roadX(z));
  tmp.copy(cGrass).lerp(cMoss, 0.5 + 0.5 * Math.sin(x * 0.3 + z * 0.2));
  tmp.lerp(cDirt, 1 - sstep(2.6, 4.5, d));
  const r = Math.abs(d - 0.95); if (d < 2.5 && r < 0.25) tmp.multiplyScalar(0.75);
  cols.push(tmp.r, tmp.g, tmp.b);
}
tGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
tGeo.computeVertexNormals();
const ground = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
ground.receiveShadow = true; scene.add(ground);
const N = 900;
const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 3, 6); trunkGeo.translate(0, 1.5, 0);
const leafGeo1 = new THREE.ConeGeometry(1.6, 3.6, 7); leafGeo1.translate(0, 4.2, 0);
const leafGeo2 = new THREE.ConeGeometry(1.15, 2.8, 7); leafGeo2.translate(0, 5.9, 0);
const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x4a3322, roughness: 1 }), N);
const leafMat = new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true });
const leaves1 = new THREE.InstancedMesh(leafGeo1, leafMat, N);
const leaves2 = new THREE.InstancedMesh(leafGeo2, leafMat, N);
const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
const greens = [0x2f4f1f, 0x3b5d24, 0x27431c, 0x4b6b2a, 0x5a6b23];
let placed = 0;
while (placed < N) {
  const x = (rnd() - 0.5) * 150, z = 15 - rnd() * 250;
  if (Math.abs(x - roadX(z)) < 5.2) continue;
  const sc = 0.8 + rnd() * 1.1;
  p.set(x, terrainH(x, z) - 0.1, z);
  q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28);
  s.set(sc, sc * (0.9 + rnd() * 0.4), sc);
  m.compose(p, q, s);
  trunks.setMatrixAt(placed, m); leaves1.setMatrixAt(placed, m); leaves2.setMatrixAt(placed, m);
  const c = new THREE.Color(greens[Math.floor(rnd() * greens.length)]).multiplyScalar(0.85 + rnd() * 0.3);
  leaves1.setColorAt(placed, c); leaves2.setColorAt(placed, c.clone().multiplyScalar(1.12));
  placed++;
}
[trunks, leaves1, leaves2].forEach((o) => { o.castShadow = true; o.receiveShadow = true; scene.add(o); });
const rockGeo = new THREE.DodecahedronGeometry(0.6, 0);
const rocks = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({ color: 0x6f6658, roughness: 1, flatShading: true }), 140);
for (let i = 0; i < 140; i++) {
  const z = 15 - rnd() * 250, side = rnd() < 0.5 ? -1 : 1, x = roadX(z) + side * (3.6 + rnd() * 3);
  p.set(x, terrainH(x, z), z); q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, 0)); const k = 0.3 + rnd() * 0.9; s.set(k, k * 0.7, k);
  m.compose(p, q, s); rocks.setMatrixAt(i, m);
}
rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);
const car = new THREE.Group(); const body = new THREE.Group(); car.add(body);
const paint = new THREE.MeshStandardMaterial({ color: 0xb5422a, roughness: 0.35, metalness: 0.4 });
const black = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.8 });
const chrome = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.2, metalness: 1 });
const glass = new THREE.MeshStandardMaterial({ color: 0x1b2a33, roughness: 0.05, metalness: 0.6 });
const box = (w, h, d, mat, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); o.position.set(x, y, z); o.castShadow = true; body.add(o); return o; };
box(2.0, 0.75, 4.3, paint, 0, 1.05, 0);
box(1.86, 0.75, 2.5, paint, 0, 1.8, 0.35);
box(1.9, 0.55, 0.05, glass, 0, 1.85, -0.92);
box(1.9, 0.5, 0.05, glass, 0, 1.85, 1.62);
box(0.05, 0.5, 2.2, glass, 0.94, 1.85, 0.35); box(0.05, 0.5, 2.2, glass, -0.94, 1.85, 0.35);
box(2.15, 0.25, 0.3, black, 0, 0.75, -2.2);
box(2.15, 0.25, 0.3, black, 0, 0.75, 2.2);
box(1.5, 0.35, 0.06, black, 0, 1.12, -2.16);
for (let i = -3; i <= 3; i++) box(0.04, 0.3, 0.07, chrome, i * 0.2, 1.12, -2.17);
box(1.7, 0.08, 2.2, black, 0, 2.25, 0.35);
for (let i = 0; i < 5; i++) box(1.7, 0.05, 0.05, chrome, 0, 2.32, -0.6 + i * 0.48);
box(1.2, 0.3, 0.8, new THREE.MeshStandardMaterial({ color: 0x5b4a33, roughness: 1 }), 0, 2.45, 0.5);
box(2.25, 0.3, 1.2, black, 0, 0.95, -1.4); box(2.25, 0.3, 1.2, black, 0, 0.95, 1.4);
box(0.08, 1.0, 0.08, black, 0.85, 1.9, -1.05);
const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1c9, emissiveIntensity: 3 });
[-0.72, 0.72].forEach((x) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 16), lampMat); l.rotation.x = Math.PI / 2; l.position.set(x, 1.12, -2.17); body.add(l); });
box(1.3, 0.1, 0.1, lampMat, 0, 2.3, -0.85);
const tail = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2200, emissiveIntensity: 1.5 });
box(0.2, 0.25, 0.05, tail, 0.85, 1.15, 2.16); box(0.2, 0.25, 0.05, tail, -0.85, 1.15, 2.16);
const tyreGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.42, 24); tyreGeo.rotateZ(Math.PI / 2);
const spare = new THREE.Mesh(tyreGeo, black); spare.rotation.y = Math.PI / 2; spare.position.set(0, 1.25, 2.45); body.add(spare);
const wheels = [];
const rimGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.44, 12); rimGeo.rotateZ(Math.PI / 2);
[[-1.0, -1.4], [1.0, -1.4], [-1.0, 1.4], [1.0, 1.4]].forEach(([x, z]) => {
  const w = new THREE.Group();
  const t = new THREE.Mesh(tyreGeo, black); t.castShadow = true; w.add(t);
  const r = new THREE.Mesh(rimGeo, chrome); w.add(r);
  for (let k = 0; k < 6; k++) { const lug = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.08), black); lug.rotation.x = k * Math.PI / 3; lug.translateY(0.42); w.add(lug); }
  w.position.set(x, 0.52, z); car.add(w); wheels.push(w);
});
const beamL = new THREE.SpotLight(0xfff0cc, 40, 30, 0.45, 0.6, 1.5); beamL.position.set(0, 1.2, -2.2);
const beamTarget = new THREE.Object3D(); beamTarget.position.set(0, 0, -12); car.add(beamTarget); beamL.target = beamTarget; car.add(beamL);
scene.add(car);
const DN = 500; const dGeo = new THREE.BufferGeometry();
const dPos = new Float32Array(DN * 3), dLife = new Float32Array(DN), dVel = [];
for (let i = 0; i < DN; i++) { dLife[i] = rnd(); dVel.push(new THREE.Vector3()); dPos[i*3+1] = -500; }
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
const dustTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(210,175,130,0.9)'); gr.addColorStop(1, 'rgba(210,175,130,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ size: 1.6, map: dustTex, transparent: true, depthWrite: false, opacity: 0.45 }));
scene.add(dust);
const sun = new THREE.DirectionalLight(0xffc98a, 3.2); sun.position.set(-40, 35, -30);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 150 });
scene.add(sun, sun.target);
scene.add(new THREE.HemisphereLight(0xffd7a8, 0x2a3a1a, 0.9));
const rayTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,220,160,0.0)'); gr.addColorStop(0.5, 'rgba(255,220,160,0.35)'); gr.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); return new THREE.CanvasTexture(c); })();
for (let i = 0; i < 18; i++) {
  const z = -rnd() * 200, x = roadX(z) + (rnd() - 0.5) * 30;
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 26), new THREE.MeshBasicMaterial({ map: rayTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  sp.position.set(x, 10, z); sp.rotation.set(0, Math.PI / 4, 0.55); scene.add(sp);
}
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.45, 0.5, 0.85));
const LOOP = 10, SPEED = 11, Z0 = 5;
const carState = (zc) => {
  const x = roadX(zc), y = roadY(zc);
  const dx = (roadX(zc - 0.5) - roadX(zc + 0.5)), dy = (roadY(zc - 0.5) - roadY(zc + 0.5));
  return { x, y, yaw: Math.atan2(-dx, 1), pitch: Math.atan2(dy, 1) };
};
const tmpV = new THREE.Vector3(), look = new THREE.Vector3(), camPos = new THREE.Vector3();
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clock = new THREE.Clock(); let prevT = 0;
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime() % LOOP;
  const dt = Math.min(0.05, Math.max(0, t - prevT)); prevT = t;
  const zc = Z0 - t * SPEED;
  const st = carState(zc);
  car.position.set(st.x, st.y, zc);
  car.rotation.set(0, st.yaw, 0);
  body.position.y = 0.06 * Math.sin(t * 13) + 0.04 * Math.sin(t * 7.3);
  body.rotation.z = 0.025 * Math.sin(t * 5.1); body.rotation.x = st.pitch + 0.015 * Math.sin(t * 9);
  wheels.forEach((w, i) => { w.rotation.x -= SPEED * dt / 0.52; w.position.y = 0.52 + 0.05 * Math.sin(t * 11 + i * 1.7); });
  for (let i = 0; i < DN; i++) {
    dLife[i] += dt * 0.9;
    if (dLife[i] > 1) {
      dLife[i] = 0;
      tmpV.set((rnd() < 0.5 ? -1 : 1) * 1.0, 0.3, 1.8).applyEuler(car.rotation).add(car.position);
      dPos[i * 3] = tmpV.x; dPos[i * 3 + 1] = tmpV.y; dPos[i * 3 + 2] = tmpV.z;
      dVel[i].set((rnd() - 0.5) * 1.5, 0.6 + rnd() * 1.2, 2 + rnd() * 2);
    }
    dPos[i * 3] += dVel[i].x * dt; dPos[i * 3 + 1] += dVel[i].y * dt; dPos[i * 3 + 2] += dVel[i].z * dt;
  }
  dGeo.attributes.position.needsUpdate = true;
  sun.position.set(st.x - 40, 35, zc - 30); sun.target.position.set(st.x, 0, zc);
  if (t < 2.5) {
    const k = ease(t / 2.5);
    camPos.set(st.x + lerp(-2.0, 1.0, k), st.y + lerp(0.7, 1.2, k), zc - lerp(11, 8, k));
    look.set(st.x, st.y + 1.2, zc);
  } else {
    const k = ease((t - 2.5) / 2.5);
    camPos.set(st.x + lerp(5.5, 6.5, k), st.y + lerp(1.4, 2.4, k), zc - lerp(5, 8, k));
    look.set(st.x, st.y + 1.1, zc - 0.3);
  }
  camera.position.copy(camPos); camera.lookAt(look);
  composer.render();
}
animate();

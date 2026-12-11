import * as THREE from "three";
import { makeClayTextures, makeSoftTexture, makeWheelTexture } from "./textures";
import { KULHAD, CYLINDER, LUMP, resample, lerpProfile, latheFrom } from "./profiles";

const N = 56;
const P_LUMP = resample(LUMP, N);
const P_CYL = resample(CYLINDER, N);
const P_KUL = resample(KULHAD, N);

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const range = (p, a, b) => clamp01((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);

const C_WET = new THREE.Color("#6e4a3a");
const C_DRY = new THREE.Color("#d9c2a4");
const C_KILN = new THREE.Color("#5c4a42");
const C_FIRED = new THREE.Color("#b85a2c");
const C_GLOW = new THREE.Color("#ff6a1a");

/**
 * Potter's wheel scene driven by a 0..1 progress value:
 * 0.00–0.08 clay lump drops onto the wheel
 * 0.08–0.20 kneading (squash & stretch)
 * 0.20–0.55 wheel spins, lump → cylinder → kulhad
 * 0.55–0.75 sun drying (wheel drops away, batch appears, colour pales)
 * 0.75–1.00 kiln firing (glows orange-hot, cools to terracotta)
 */
export function createWheelScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

  const hemi = new THREE.HemisphereLight(0xffe2c0, 0x2b160c, 1.2);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4);
  key.position.set(3, 6, 5);
  scene.add(key);
  const sun = new THREE.DirectionalLight(0xffd27a, 0);
  sun.position.set(5, 7, 2);
  scene.add(sun);
  const fireLight = new THREE.PointLight(0xff5a1a, 0, 12, 1);
  fireLight.position.set(0, -0.6, 1.8);
  scene.add(fireLight);
  const rim = new THREE.DirectionalLight(0xffa860, 1.5);
  rim.position.set(-4, 2, -4);
  scene.add(rim);

  // ---- potter's wheel
  const wheel = new THREE.Group();
  const head = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 1.75, 0.18, 64),
    [
      new THREE.MeshStandardMaterial({ color: 0x4a3426, roughness: 0.8 }),
      new THREE.MeshStandardMaterial({ map: makeWheelTexture(), roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0x3a281d, roughness: 0.8 }),
    ]
  );
  head.position.y = -0.09;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.2, 24), new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.6, metalness: 0.3 }));
  shaft.position.y = -0.78;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.35, 48), new THREE.MeshStandardMaterial({ color: 0x3b2a20, roughness: 0.9 }));
  base.position.y = -1.5;
  const splash = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.12, 12, 64), new THREE.MeshStandardMaterial({ color: 0x5a3d2c, roughness: 0.9 }));
  splash.rotation.x = Math.PI / 2;
  splash.position.y = -0.15;
  wheel.add(head, shaft, base, splash);
  scene.add(wheel);

  // ---- clay
  const { map, bump } = makeClayTextures();
  const clayMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap: bump,
    bumpScale: 1.2,
    color: C_WET.clone(),
    roughness: 0.45,
    metalness: 0,
    side: THREE.DoubleSide,
    emissive: new THREE.Color(0x000000),
  });
  let clayGeo = latheFrom(P_LUMP, 72);
  const clay = new THREE.Mesh(clayGeo, clayMat);
  scene.add(clay);

  // batch of drying kulhads
  const finalGeo = latheFrom(P_KUL, 72);
  const batch = [];
  const slots = [[-2.3, -1.2], [2.3, -1.2], [-1.25, -2.4], [1.25, -2.4]];
  for (const [x, z] of slots) {
    const m = new THREE.Mesh(finalGeo, clayMat);
    m.position.set(x, 0, z);
    m.scale.setScalar(0.001);
    m.visible = false;
    scene.add(m);
    batch.push(m);
  }

  // ---- particles: water drips while throwing, embers while firing
  const soft = makeSoftTexture();
  const embers = [];
  for (let i = 0; i < 40; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xff8a2a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.userData = { life: Math.random(), x: (Math.random() - 0.5) * 4, z: (Math.random() - 0.5) * 2, speed: 0.3 + Math.random() * 0.5 };
    scene.add(s);
    embers.push(s);
  }

  // ---- state
  let target = 0;
  let p = 0;
  let lastShapeKey = "";
  let spin = 0;
  let spinSpeed = 0;
  let visible = true;
  let raf = 0;
  const clock = new THREE.Clock();
  let mobile = false;

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    mobile = w < 700;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) loop();
  });
  io.observe(canvas);

  function updateShape() {
    const a = smooth(range(p, 0.24, 0.38));
    const b = smooth(range(p, 0.38, 0.52));
    const k = `${a.toFixed(3)}|${b.toFixed(3)}`;
    if (k === lastShapeKey) return;
    lastShapeKey = k;
    const prof = b > 0 ? lerpProfile(P_CYL, P_KUL, b) : lerpProfile(P_LUMP, P_CYL, a);
    const g = latheFrom(prof, 72);
    clay.geometry = g;
    clayGeo.dispose();
    clayGeo = g;
  }

  function loop() {
    raf = 0;
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    p += (target - p) * 0.12;

    updateShape();

    // 1. drop in
    const drop = range(p, 0, 0.08);
    const bounce = drop < 1 ? (1 - drop) * 3.2 : 0;
    // 2. kneading squash
    const knead = range(p, 0.08, 0.2);
    const squash = knead > 0 && knead < 1 ? Math.abs(Math.sin(knead * Math.PI * 5)) * 0.28 : 0;
    clay.scale.set(1 + squash * 0.6, 1 - squash, 1 + squash * 0.6);
    clay.position.y = bounce;

    // 3. wheel spin
    const throwing = p > 0.2 && p < 0.58;
    spinSpeed += ((throwing ? 9 : p < 0.2 ? 0.3 : 0) - spinSpeed) * 0.05;
    spin += spinSpeed * dt;
    head.rotation.y = spin;
    clay.rotation.y = spin;
    clay.position.x = throwing ? Math.sin(t * 40) * 0.004 : 0; // slight wobble while throwing

    // 4. drying: wheel sinks away, batch appears
    const dry = smooth(range(p, 0.55, 0.68));
    wheel.position.y = -dry * 3.5;
    wheel.visible = dry < 0.99;
    batch.forEach((m, i) => {
      const s = smooth(range(p, 0.57 + i * 0.025, 0.66 + i * 0.025));
      m.visible = s > 0.001;
      m.scale.setScalar(Math.max(0.001, s));
      m.rotation.y = 0.4 * i;
    });
    sun.intensity = smooth(range(p, 0.55, 0.62)) * (1 - smooth(range(p, 0.72, 0.78))) * 3;

    // colour / surface
    const dryT = smooth(range(p, 0.58, 0.74));
    const kilnIn = smooth(range(p, 0.75, 0.8));
    const fire = range(p, 0.76, 1);
    const glow = Math.sin(Math.min(1, fire / 0.75) * Math.PI) * (fire < 1 ? 1 : 0);
    const cool = smooth(range(p, 0.86, 0.98));
    const col = C_WET.clone().lerp(C_DRY, dryT).lerp(C_KILN, kilnIn * (1 - cool)).lerp(C_FIRED, cool);
    clayMat.color.copy(col);
    clayMat.roughness = 0.45 + dryT * 0.5;
    clayMat.emissive.copy(C_GLOW).multiplyScalar(glow * 0.9);
    fireLight.intensity = glow * 14;
    hemi.intensity = 1.2 - kilnIn * 0.5 * (1 - cool);

    embers.forEach((s) => {
      const d = s.userData;
      d.life += dt * d.speed;
      if (d.life > 1) {
        d.life = 0;
        d.x = (Math.random() - 0.5) * 5;
        d.z = (Math.random() - 0.5) * 2.5;
      }
      s.position.set(d.x + Math.sin(t * 2 + d.z) * 0.2, -0.6 + d.life * 3.5, d.z);
      const sc = 0.15 + (1 - d.life) * 0.35;
      s.scale.set(sc, sc, sc);
      s.material.opacity = glow * Math.sin(d.life * Math.PI) * 0.9;
    });

    // camera: start close on the wheel, pull back for the drying batch
    const pull = smooth(range(p, 0.55, 0.7));
    const z = (mobile ? 9 : 7.6) + pull * 3.6;
    camera.position.set(Math.sin(t * 0.3) * 0.4, 2.6 + pull * 1.6, z);
    camera.lookAt(0, 0.7 + pull * 0.2, -pull * 0.8);

    renderer.render(scene, camera);
  }
  loop();

  return {
    setProgress(v) {
      target = v;
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      });
      bump.dispose();
      renderer.dispose();
    },
  };
}

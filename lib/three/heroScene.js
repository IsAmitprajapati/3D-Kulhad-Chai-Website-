import * as THREE from "three";
import { makeClayTextures, makeSoftTexture, makeChaiTexture } from "./textures";
import { KULHAD, latheFrom } from "./profiles";

/**
 * Hero scene: a hand-made 3D kulhad full of chai, rising steam,
 * and spices floating around it. Reacts to the pointer and to scroll.
 */
export function createHeroScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 1.4, 8);

  // ---- lights
  scene.add(new THREE.HemisphereLight(0xffe7c4, 0x6b3a1f, 1.3));
  const key = new THREE.DirectionalLight(0xfff1dd, 2.6);
  key.position.set(3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb067, 2.2);
  rim.position.set(-4, 3, -3);
  scene.add(rim);
  const warm = new THREE.PointLight(0xff8a3d, 6, 10, 1);
  warm.position.set(-2.5, 1, 2.5);
  scene.add(warm);

  // ---- kulhad
  const { map, bump } = makeClayTextures();
  const clayMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap: bump,
    bumpScale: 1.5,
    color: new THREE.Color("#c86636"),
    roughness: 0.9,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  const cup = new THREE.Mesh(latheFrom(KULHAD, 96), clayMat);

  const chaiMat = new THREE.MeshStandardMaterial({ map: makeChaiTexture(), roughness: 0.3, metalness: 0.05 });
  const chai = new THREE.Mesh(new THREE.CircleGeometry(0.815, 64), chaiMat);
  chai.rotation.x = -Math.PI / 2;
  chai.position.y = 1.8;

  const soft = makeSoftTexture();
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: soft, color: 0x3b1f12, transparent: true, opacity: 0.55, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.01;

  const kulhad = new THREE.Group();
  kulhad.add(cup, chai);
  kulhad.position.y = -1.05;

  const root = new THREE.Group();
  root.add(kulhad, shadow);
  shadow.position.y = -1.06;
  scene.add(root);

  // ---- steam
  const steamGroup = new THREE.Group();
  kulhad.add(steamGroup);
  const steam = [];
  for (let i = 0; i < 36; i++) {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })
    );
    s.userData = { life: Math.random(), speed: 0.12 + Math.random() * 0.12, ox: (Math.random() - 0.5) * 0.9, oz: (Math.random() - 0.5) * 0.9, sway: Math.random() * 6 };
    steamGroup.add(s);
    steam.push(s);
  }

  // ---- floating spices
  const spices = new THREE.Group();
  scene.add(spices);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.6, side: THREE.DoubleSide });
  const cardMat = new THREE.MeshStandardMaterial({ color: 0x8fb35a, roughness: 0.7 });
  const cinMat = new THREE.MeshStandardMaterial({ color: 0x7a3e1d, roughness: 0.8 });
  const gingerMat = new THREE.MeshStandardMaterial({ color: 0xe3b96c, roughness: 0.8 });
  const starMat = new THREE.MeshStandardMaterial({ color: 0x5a2a14, roughness: 0.7 });

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, -0.22);
  leafShape.quadraticCurveTo(0.14, 0, 0, 0.22);
  leafShape.quadraticCurveTo(-0.14, 0, 0, -0.22);
  const leafGeo = new THREE.ShapeGeometry(leafShape);

  const star = new THREE.Shape();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 ? 0.06 : 0.17;
    const a = (i / 16) * Math.PI * 2;
    i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const starGeo = new THREE.ExtrudeGeometry(star, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 });

  const makers = [
    () => new THREE.Mesh(leafGeo, leafMat),
    () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), cardMat); m.scale.set(1, 1.7, 1); return m; },
    () => new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 12), cinMat),
    () => new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), gingerMat),
    () => new THREE.Mesh(starGeo, starMat),
  ];
  const floaters = [];
  for (let i = 0; i < 18; i++) {
    const m = makers[i % makers.length]();
    const a = (i / 18) * Math.PI * 2;
    const r = 1.9 + Math.random() * 1.2;
    m.userData = { a, r, y: -0.8 + Math.random() * 2.8, speed: 0.08 + Math.random() * 0.12, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(1.2), bob: Math.random() * 6 };
    m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    spices.add(m);
    floaters.push(m);
  }

  // ---- state
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollP = 0;
  let layoutX = 1.7;
  let visible = true;
  let raf = 0;
  const clock = new THREE.Clock();

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const mobile = w < 900;
    layoutX = mobile ? 0 : 1.7;
    root.scale.setScalar(mobile ? 0.8 : 1);
    root.position.y = mobile ? 0.9 : 0;
    spices.position.x = layoutX;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const onMove = (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove);

  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) loop();
  });
  io.observe(canvas);

  function loop() {
    raf = 0;
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    root.position.x = layoutX + scrollP * -1.2;
    root.rotation.y = t * 0.25 + pointer.x * 0.6 + scrollP * 3;
    root.rotation.x = 0.18 + pointer.y * 0.15 + scrollP * 0.4;
    root.rotation.z = Math.sin(t * 0.6) * 0.03;
    kulhad.position.y = -1.05 + Math.sin(t * 1.2) * 0.06;
    camera.position.z = 8 - scrollP * 2.5;
    camera.position.x = pointer.x * 0.3;
    camera.lookAt(0, 0.2, 0);

    steamGroup.rotation.y = -root.rotation.y; // keep wisps facing the camera's world up
    for (const s of steam) {
      const d = s.userData;
      d.life += dt * d.speed;
      if (d.life > 1) {
        d.life = 0;
        d.ox = (Math.random() - 0.5) * 0.9;
        d.oz = (Math.random() - 0.5) * 0.9;
      }
      const l = d.life;
      s.position.set(d.ox * (1 - l * 0.4) + Math.sin(t + d.sway + l * 4) * 0.25 * l, 1.9 + l * 2.4, d.oz);
      const sc = 0.35 + l * 1.3;
      s.scale.set(sc, sc, sc);
      s.material.opacity = Math.sin(l * Math.PI) * 0.32;
    }

    for (const m of floaters) {
      const d = m.userData;
      d.a += dt * d.speed;
      m.position.set(Math.cos(d.a) * d.r, d.y + Math.sin(t + d.bob) * 0.2, Math.sin(d.a) * d.r * 0.6);
      m.rotation.x += dt * d.spin.x;
      m.rotation.y += dt * d.spin.y;
    }
    spices.rotation.y = pointer.x * 0.2;

    renderer.render(scene, camera);
  }
  loop();

  return {
    setScroll(p) {
      scrollP = p;
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
      bump.dispose();
      renderer.dispose();
    },
  };
}

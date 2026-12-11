import * as THREE from "three";

function canvas(w, h = w) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}

/** Neutral clay texture: speckles + throwing rings. Tint it with material.color. */
export function makeClayTextures() {
  const [c, g] = canvas(512);
  g.fillStyle = "#efe6dc";
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) {
    const light = Math.random() > 0.5;
    g.fillStyle = light
      ? `rgba(255,248,240,${Math.random() * 0.25})`
      : `rgba(70,40,25,${Math.random() * 0.14})`;
    g.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 3 + 1, Math.random() * 2 + 1);
  }
  for (let y = 0; y < 512; y += Math.random() * 9 + 4) {
    g.strokeStyle = `rgba(80,45,25,${Math.random() * 0.14 + 0.04})`;
    g.lineWidth = Math.random() * 2 + 0.6;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + y) * 1.3);
    g.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bump = new THREE.CanvasTexture(c);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  return { map, bump };
}

/** Soft round sprite for steam / fire particles. */
export function makeSoftTexture() {
  const [c, g] = canvas(128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.4, "rgba(255,255,255,.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Top-down chai surface with foam ring and tiny bubbles. */
export function makeChaiTexture() {
  const [c, g] = canvas(512);
  const grd = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  grd.addColorStop(0, "#d6a06a");
  grd.addColorStop(0.55, "#c48a52");
  grd.addColorStop(0.85, "#e7c79c");
  grd.addColorStop(1, "#b27a44");
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 170 + Math.random() * 80;
    g.beginPath();
    g.arc(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, Math.random() * 5 + 1, 0, Math.PI * 2);
    g.fillStyle = `rgba(255,245,225,${Math.random() * 0.5 + 0.2})`;
    g.fill();
  }
  g.globalAlpha = 0.25;
  g.strokeStyle = "#fff3df";
  g.lineWidth = 6;
  g.beginPath();
  g.arc(256, 256, 110, 0.3, 2.4);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Potter's wheel head: concentric grooves + radial marks so the spin reads. */
export function makeWheelTexture() {
  const [c, g] = canvas(512);
  g.fillStyle = "#5b4636";
  g.fillRect(0, 0, 512, 512);
  for (let r = 250; r > 0; r -= 10) {
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.strokeStyle = `rgba(0,0,0,${0.1 + Math.random() * 0.15})`;
    g.lineWidth = 2;
    g.stroke();
  }
  g.strokeStyle = "rgba(230,190,150,.45)";
  g.lineWidth = 8;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.beginPath();
    g.moveTo(256 + Math.cos(a) * 70, 256 + Math.sin(a) * 70);
    g.lineTo(256 + Math.cos(a) * 240, 256 + Math.sin(a) * 240);
    g.stroke();
  }
  // clay smears
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(150,100,70,${Math.random() * 0.4})`;
    g.beginPath();
    g.arc(256 + (Math.random() - 0.5) * 380, 256 + (Math.random() - 0.5) * 380, Math.random() * 14, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

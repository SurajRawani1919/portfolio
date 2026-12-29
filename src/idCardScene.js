import {
  AmbientLight,
  CanvasTexture,
  CapsuleGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const CARD_W = 2.1;
const CARD_H = 2.9;
const DEPTH = 0.07;
const STRAP = 1.25;
const PIVOT_Y = 2.55;
const TEX_W = 840;
const TEX_H = 1160;

function roundedRect(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const s = new Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function faceGeometry(w, h, r) {
  const geo = new ShapeGeometry(roundedRect(w, h, r), 12);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  }
  return geo;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function newCanvas() {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  return [c, c.getContext("2d")];
}

function fitText(ctx, text, weight, size, family, max) {
  let px = size;
  do {
    ctx.font = `${weight} ${px}px ${family}`;
    px -= 2;
  } while (ctx.measureText(text).width > max && px > 20);
}

function drawFront(img, { name, role }) {
  const [c, ctx] = newCanvas();
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  const photoH = 920;
  const scale = Math.max(TEX_W / img.width, photoH / img.height);
  const sw = TEX_W / scale;
  const sh = photoH / scale;
  ctx.drawImage(
    img,
    (img.width - sw) / 2,
    (img.height - sh) * 0.7,
    sw,
    sh,
    0,
    0,
    TEX_W,
    photoH
  );
  ctx.fillStyle = "#fff";
  fitText(ctx, name, 800, 64, "Syne, sans-serif", TEX_W - 112);
  ctx.fillText(name, 56, photoH + 106);
  ctx.fillStyle = "#ff5a50";
  ctx.font = "500 42px Outfit, sans-serif";
  ctx.fillText(role, 56, photoH + 172);
  return c;
}

function drawBack({ name, role, location, skills, github }) {
  const [c, ctx] = newCanvas();
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  ctx.fillStyle = "#e10600";
  ctx.fillRect(0, 0, TEX_W, 400);
  ctx.fillStyle = "#fff";
  const [first, ...rest] = name.split(" ");
  ctx.font = "800 112px Syne, sans-serif";
  ctx.fillText(first, 56, 244);
  fitText(ctx, rest.join(" "), 800, 64, "Syne, sans-serif", TEX_W - 112);
  ctx.fillText(rest.join(" "), 56, 330);
  ctx.font = "600 46px Outfit, sans-serif";
  ctx.fillText(role, 56, 500);
  ctx.fillStyle = "#b5b5b5";
  ctx.font = "400 40px Outfit, sans-serif";
  ctx.fillText(location, 56, 560);
  ctx.fillStyle = "#fff";
  ctx.font = "500 44px Outfit, sans-serif";
  skills.forEach((s, i) => ctx.fillText(s, 56, 690 + i * 70));
  ctx.fillStyle = "#b5b5b5";
  fitText(ctx, github, 400, 38, "Outfit, sans-serif", TEX_W - 112);
  ctx.fillText(github, 56, TEX_H - 64);
  return c;
}

/**
 * Mounts the hanging ID card on `canvas`. It swings on its strap, follows a
 * drag and settles face or back forward. Frames stop once it is at rest.
 * `onLost` fires if the browser drops the WebGL context, as phones may do.
 */
export async function mountIdCard(canvas, { photo, details, reducedMotion, onLost }) {
  const [img] = await Promise.all([
    loadImage(photo),
    document.fonts.load("800 64px Syne").catch(() => {}),
    document.fonts.load("500 44px Outfit").catch(() => {}),
  ]);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.1; // keep the photo true to colour
  scene.add(new AmbientLight("#ffffff", 0.9));
  const key = new DirectionalLight("#ffffff", 2);
  key.position.set(2, 3, 6);
  scene.add(key);

  const camera = new PerspectiveCamera(28, 1, 0.1, 50);

  const black = new MeshStandardMaterial({ color: "#151515", roughness: 0.55 });
  const strapMat = new MeshStandardMaterial({ color: "#0d0d0d", roughness: 0.9 });
  const metal = new MeshStandardMaterial({
    color: "#c9c9c9",
    envMap: env.texture,
    metalness: 1,
    roughness: 0.28,
  });

  const face = (source) => {
    const map = new CanvasTexture(source);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return new MeshStandardMaterial({ map, roughness: 0.55 });
  };

  // pivot (strap swing) > joint (card lags the strap) > card (spin)
  const pivot = new Group();
  pivot.position.y = PIVOT_Y;
  scene.add(pivot);

  const strap = new Mesh(new PlaneGeometry(0.2, STRAP + 0.6), strapMat);
  strap.position.y = -(STRAP - 0.6) / 2;
  pivot.add(strap);

  const joint = new Group();
  joint.position.y = -STRAP;
  pivot.add(joint);

  const ring = new Mesh(new TorusGeometry(0.12, 0.025, 12, 32), metal);
  joint.add(ring);

  const card = new Group();
  joint.add(card);
  const clip = new Mesh(new CapsuleGeometry(0.065, 0.2, 6, 16), metal);
  clip.position.y = -0.2;
  card.add(clip);

  const cardY = -0.3 - CARD_H / 2;
  const bodyGeo = new ExtrudeGeometry(roundedRect(CARD_W, CARD_H, 0.16), {
    depth: DEPTH,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 4,
    curveSegments: 12,
  });
  bodyGeo.translate(0, 0, -DEPTH / 2);
  const body = new Mesh(bodyGeo, black);
  body.position.y = cardY;
  card.add(body);

  const faceGeo = faceGeometry(CARD_W - 0.1, CARD_H - 0.1, 0.12);
  const front = new Mesh(faceGeo, face(drawFront(img, details)));
  front.position.set(0, cardY, DEPTH / 2 + 0.024);
  const back = new Mesh(faceGeo, face(drawBack(details)));
  back.position.set(0, cardY, -DEPTH / 2 - 0.024);
  back.rotation.y = Math.PI;
  card.add(front, back);

  // angle and velocity per degree of freedom
  const swing = { a: reducedMotion ? 0 : -0.55, v: 0 };
  const lag = { a: 0, v: 0 };
  const spin = { a: reducedMotion ? 0 : -1.4, v: 0 };
  let rest = 0; // spin settles here, always a multiple of PI
  let drag = null;
  let tilt = 0;
  let raf = 0;
  let last = 0;
  let visible = false;
  let disposed = false;

  const spring = (s, target, k, d, dt) => {
    s.v += ((target - s.a) * k - s.v * d) * dt;
    s.a += s.v * dt;
  };

  const draw = () => {
    pivot.rotation.z = swing.a;
    joint.rotation.z = lag.a;
    joint.rotation.x = -tilt * 0.12;
    card.rotation.y = spin.a;
    renderer.render(scene, camera);
  };

  const step = (dt) => {
    if (drag) spring(swing, drag.angle, 140, 18, dt);
    else spring(swing, 0, 22, 1.9, dt);
    spring(lag, -swing.v * 0.09, 60, 7, dt);
    if (!drag) spring(spin, rest, 16, 3.4, dt);
  };

  const settled = () =>
    !drag &&
    [swing, lag].every((s) => Math.abs(s.a) + Math.abs(s.v) < 0.002) &&
    Math.abs(spin.a - rest) + Math.abs(spin.v) < 0.002;

  const frame = (now) => {
    raf = 0;
    if (!visible || disposed) return;
    let dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 120);
      step(h);
      dt -= h;
    }
    draw();
    if (!settled()) raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (raf || !visible || disposed) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const snap = () => {
    swing.a = swing.v = lag.a = lag.v = spin.v = 0;
    spin.a = rest;
    draw();
  };

  const flip = () => {
    rest += Math.PI;
    if (reducedMotion) snap();
    else {
      swing.v += 0.5;
      wake();
    }
  };

  const angleTo = (e) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / r.height;
    const y = Math.max((e.clientY - r.top) / r.height, 0.3);
    return Math.max(-0.5, Math.min(0.5, Math.atan2(x, y)));
  };

  const onDown = (e) => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId);
    drag = {
      x: e.clientX,
      startX: e.clientX,
      startY: e.clientY,
      t: e.timeStamp,
      angle: swing.a,
      offset: swing.a - angleTo(e),
    };
    spin.v = 0;
    canvas.style.cursor = "grabbing";
    if (!reducedMotion) wake();
  };

  const onMove = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dt = Math.max((e.timeStamp - drag.t) / 1000, 0.004);
    drag.x = e.clientX;
    drag.t = e.timeStamp;
    if (reducedMotion) return;
    drag.angle = Math.max(-0.5, Math.min(0.5, angleTo(e) + drag.offset));
    spin.a += dx * 0.012;
    spin.v = Math.max(-14, Math.min(14, (dx * 0.012) / dt));
    tilt = Math.max(-1, Math.min(1, (e.clientY - drag.startY) / 200));
    wake();
  };

  const onUp = (e) => {
    if (!drag) return;
    const tap =
      e.type === "pointerup" &&
      Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 6;
    drag = null;
    tilt = 0;
    canvas.style.cursor = "";
    if (tap) {
      flip();
      return;
    }
    // a flick carries the card round before it settles on a side
    rest = Math.round((spin.a + spin.v * 0.3) / Math.PI) * Math.PI;
    if (reducedMotion) snap();
    else wake();
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  const handleLost = () => {
    if (!disposed) onLost();
  };
  canvas.addEventListener("webglcontextlost", handleLost);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole card in view, also on narrow screens
    const viewH = Math.max(5, 3.3 / camera.aspect);
    camera.position.set(0, 0, viewH / 2 / Math.tan((14 * Math.PI) / 180));
    camera.updateProjectionMatrix();
    draw();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion) wake();
    },
    { threshold: 0.3 }
  );
  io.observe(canvas);

  return {
    flip,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("webglcontextlost", handleLost);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      room.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
/** One model set for the interactive viewer and the rendered stills. */
export type PartKind = 'rect' | 'stainless' | 'black' | 'kitchen' | 'spiral' | 'longitudinal' | 'taper' | 'vcd' | 'flexible';

export const BG = 0xfaf7f0;

function spangle(THREE: any) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d6d6d6';
  g.fillRect(0, 0, 256, 256);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 520; i++) {
    const v = 175 + Math.floor(rnd() * 75);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.save();
    g.translate(rnd() * 256, rnd() * 256);
    g.rotate(rnd() * 3);
    const w = 8 + rnd() * 16;
    g.fillRect(0, 0, w, w * (0.5 + rnd() * 0.6));
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeMaterials(THREE: any) {
  const sp = spangle(THREE);
  const rough = sp.clone();
  rough.colorSpace = THREE.NoColorSpace;
  rough.needsUpdate = true;
  return {
    galv: new THREE.MeshStandardMaterial({ color: 0x94a2aa, map: sp, roughnessMap: rough, roughness: 0.62, metalness: 0.55 }),
    galvFlange: new THREE.MeshStandardMaterial({ color: 0x8e9ca4, roughness: 0.42, metalness: 0.7 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb4bfc5, roughness: 0.34, metalness: 0.8 }),
    steelFlange: new THREE.MeshStandardMaterial({ color: 0xaab6bc, roughness: 0.32, metalness: 0.8 }),
    black: new THREE.MeshStandardMaterial({ color: 0x4a545a, roughness: 0.58, metalness: 0.45 }),
    blackFlange: new THREE.MeshStandardMaterial({ color: 0x353d42, roughness: 0.5, metalness: 0.5 }),
    fabric: new THREE.MeshStandardMaterial({ color: 0xded4b8, roughness: 0.95, metalness: 0 }),
    orange: new THREE.MeshStandardMaterial({ color: 0xe8681c, roughness: 0.42, metalness: 0.2 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0e1316, roughness: 1, metalness: 0, side: THREE.BackSide }),
    bolt: new THREE.MeshStandardMaterial({ color: 0x6d7a80, roughness: 0.35, metalness: 0.85 }),
    seam: new THREE.MeshStandardMaterial({ color: 0x7d8b93, roughness: 0.5, metalness: 0.6 }),
  };
}

type Tone = 'galv' | 'steel' | 'black';

export function buildPart(THREE: any, kind: PartKind) {
  const M = makeMaterials(THREE);
  const g = new THREE.Group();
  const boltGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.016, 14);
  boltGeo.rotateZ(Math.PI / 2);
  const boltPos: [number, number, number][] = [];
  const mesh = (geo: any, mat: any, x = 0, y = 0, z = 0, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, mat: any, x: number, y: number, z: number) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const T = 0.02;
  const o = 0.042;
  const bw = 0.06;
  const th = 0.04;

  const flange = (x: number, W: number, H: number, fm: any, face: number, inward = 0) => {
    const bh = o + inward;
    const cy = o - bh / 2; // bar centre, measured outward from the duct outline
    box(th, bh, W + 2 * o, fm, x, H / 2 + cy, 0);
    box(th, bh, W + 2 * o, fm, x, -H / 2 - cy, 0);
    box(th, H + 2 * o - 2 * bh, bh, fm, x, 0, W / 2 + cy);
    box(th, H + 2 * o - 2 * bh, bh, fm, x, 0, -W / 2 - cy);
    const bx = x + face * (th / 2 + 0.006);
    const nz = Math.max(3, Math.round(W / 0.12));
    const ny = Math.max(3, Math.round(H / 0.12));
    for (let i = 0; i <= nz; i++) {
      const z = -W / 2 - o + bh / 2 + ((W + 2 * o - bh) * i) / nz;
      boltPos.push([bx, H / 2 + cy, z], [bx, -H / 2 - cy, z]);
    }
    for (let i = 1; i < ny; i++) {
      const y = -H / 2 - o + bh / 2 + ((H + 2 * o - bh) * i) / ny;
      boltPos.push([bx, y, W / 2 + cy], [bx, y, -W / 2 - cy]);
    }
  };

  const tubeOpen = (R: number, L: number, mat: any, side?: any) => {
    const geo = new THREE.CylinderGeometry(R, R, L, 72, 1, true);
    geo.rotateZ(Math.PI / 2);
    const m = new THREE.Mesh(geo, side ? side : mat);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  const rectRun = (opts: { L: number; W: number; H: number; segs: [number, number, any][]; flangeAt: number[]; fm: any; weld?: boolean; pleats?: [number, number] }) => {
    const { L, W, H } = opts;
    opts.segs.forEach(([x0, x1, mat]) => {
      const l = x1 - x0, cx = (x0 + x1) / 2;
      box(l, T, W, mat, cx, H / 2 - T / 2, 0);
      box(l, T, W, mat, cx, -H / 2 + T / 2, 0);
      box(l, H, T, mat, cx, 0, W / 2 - T / 2);
      box(l, H, T, mat, cx, 0, -W / 2 + T / 2);
    });
    { const lin = mesh(new THREE.BoxGeometry(L - 0.012, H - 2 * T - 0.008, W - 2 * T - 0.008), M.dark, 0, 0, 0, false); lin.receiveShadow = false; }
    // lock seam on the top, second seam on the near side
    box(L - 0.08, 0.01, 0.022, M.seam, 0, H / 2 + 0.004, W * 0.3);
    box(L - 0.08, 0.022, 0.01, M.seam, 0, -H / 2 + 0.16, W / 2 + 0.002);
    // transverse sheet joints between flanges
    const joints = opts.flangeAt.slice(0, -1).map((a, i) => (a + opts.flangeAt[i + 1]) / 2);
    joints.forEach((x) => {
      box(0.012, 0.008, W, M.seam, x, H / 2 + 0.002, 0);
      box(0.012, H, 0.008, M.seam, x, 0, W / 2 + 0.002);
    });
    opts.flangeAt.forEach((x, i) => flange(x, W, H, opts.fm, -1, i === 0 || i === opts.flangeAt.length - 1 ? 0.025 : 0));
    if (opts.pleats) {
      const [a, b] = opts.pleats;
      for (let x = a + 0.05; x < b - 0.04; x += 0.07) {
        box(0.014, 0.012, W + 0.02, M.fabric, x, H / 2 + 0.004, 0);
        box(0.014, H + 0.02, 0.012, M.fabric, x, 0, W / 2 + 0.004);
      }
    }
    if (opts.weld) {
      const beads: any[] = [];
      for (let x = -L / 2 + 0.06; x < L / 2 - 0.05; x += 0.032) beads.push(x);
      const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0105, 8, 6), M.steelFlange, beads.length);
      const m4 = new THREE.Matrix4();
      beads.forEach((x, i) => {
        m4.setPosition(x, H / 2 + 0.006, W / 2 - 0.012);
        inst.setMatrixAt(i, m4);
      });
      inst.castShadow = true;
      g.add(inst);
    }
  };

  const rect = (tone: Tone, L: number, W: number, H: number, weld = false) => {
    const mat = M[tone];
    const fm = tone === 'galv' ? M.galvFlange : tone === 'steel' ? M.steelFlange : M.blackFlange;
    rectRun({ L, W, H, segs: [[-L / 2, L / 2, mat]], flangeAt: [-L / 2 + th / 2, 0, L / 2 - th / 2], fm, weld });
  };

  if (kind === 'rect') rect('galv', 3.0, 0.95, 0.72);
  else if (kind === 'stainless') rect('steel', 3.0, 0.95, 0.72);
  else if (kind === 'black') rect('black', 2.8, 0.9, 0.68, true);
  else if (kind === 'kitchen') rect('black', 2.2, 1.0, 0.62, true);
  else if (kind === 'flexible') {
    const L = 2.6, W = 0.9, H = 0.68, a = -0.5, b = 0.5;
    rectRun({ L, W, H, segs: [[-L / 2, a, M.galv], [a, b, M.fabric], [b, L / 2, M.galv]], flangeAt: [-L / 2 + th / 2, a, b, L / 2 - th / 2], fm: M.galvFlange, pleats: [a, b] });
  } else if (kind === 'vcd') {
    const L = 0.62, W = 1.0, H = 0.8;
    rectRun({ L, W, H, segs: [[-L / 2, L / 2, M.galv]], flangeAt: [-L / 2 + th / 2, L / 2 - th / 2], fm: M.galvFlange });
    for (let i = 0; i < 6; i++) {
      const y = -H / 2 + T + 0.07 + i * ((H - 2 * T - 0.14) / 5);
      const b = box(0.15, 0.014, W - 2 * T - 0.02, M.steel, -0.02, y, 0);
      b.rotation.z = 0.5;
    }
    // actuator sits outside the frame: the one orange accent
    const cyl = new THREE.CylinderGeometry(0.02, 0.02, 0.12, 14);
    cyl.rotateX(Math.PI / 2);
    mesh(cyl, M.bolt, 0.05, 0, W / 2 + 0.05);
    box(0.17, 0.2, 0.15, M.orange, 0.05, 0, W / 2 + 0.17);
    const arm = box(0.02, 0.2, 0.014, M.bolt, 0.05, -0.1, W / 2 + 0.255);
    arm.rotation.z = 0.7;
    const pin = new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16);
    pin.rotateX(Math.PI / 2);
    mesh(pin, M.steel, 0.05, 0, W / 2 + 0.26);
  } else if (kind === 'spiral' || kind === 'longitudinal') {
    const R = kind === 'spiral' ? 0.4 : 0.36;
    const L = kind === 'spiral' ? 3.2 : 2.7;
    const mat = kind === 'spiral' ? M.galv : M.steel;
    tubeOpen(R, L, mat);
    tubeOpen(R - 0.012, L - 0.004, M.dark);
    const rim = new THREE.TorusGeometry(R, 0.01, 10, 72);
    rim.rotateY(Math.PI / 2);
    mesh(rim, mat, -L / 2, 0, 0);
    const rim2 = rim.clone();
    mesh(rim2, mat, L / 2, 0, 0);
    if (kind === 'spiral') {
      const pitch = 0.2;
      const pts: any[] = [];
      const n = Math.floor(((L - 0.1) / pitch) * 40);
      for (let i = 0; i <= n; i++) {
        const x = -L / 2 + 0.05 + (i / n) * (L - 0.1);
        const a = (2 * Math.PI * (x + L / 2)) / pitch;
        pts.push(new THREE.Vector3(x, (R + 0.002) * Math.cos(a), (R + 0.002) * Math.sin(a)));
      }
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, 0.0065, 6, false), M.seam);
    } else {
      const rod = new THREE.CylinderGeometry(0.008, 0.008, L - 0.1, 8);
      rod.rotateZ(Math.PI / 2);
      mesh(rod, M.seam, 0, R * Math.sin(Math.PI / 3), R * Math.cos(Math.PI / 3) * 1.0 + 0.0);
      [-0.38, 0.38].forEach((fx) => {
        const band = new THREE.TorusGeometry(R + 0.006, 0.018, 8, 72);
        band.rotateY(Math.PI / 2);
        mesh(band, M.steelFlange, fx * L, 0, 0);
      });
    }
  } else if (kind === 'taper') {
    const L = 1.7, W = 1.0, H = 0.78, r = 0.3, collar = 0.18;
    const N = 96;
    const ring = (x: number, rect: boolean, s: number) => {
      const out: any[] = [];
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const c = Math.cos(a), sn = Math.sin(a);
        if (rect) {
          const k = 1 / Math.max(Math.abs(c) / (W / 2), Math.abs(sn) / (H / 2));
          out.push(new THREE.Vector3(x, sn * k * s, c * k * s));
        } else out.push(new THREE.Vector3(x, sn * r * s, c * r * s));
      }
      return out;
    };
    const loft = (s: number, mat: any, side: any) => {
      const a = ring(-L / 2, true, s), b = ring(L / 2, false, s);
      const pos: number[] = [];
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        [a[i], b[i], b[j], a[i], b[j], a[j]].forEach((v) => pos.push(v.x, v.y, v.z));
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat.clone());
      m.material.side = side;
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    };
    loft(1, M.galv, THREE.FrontSide);
    loft(0.965, M.dark, THREE.BackSide);
    // round collar with a dark opening
    const cx = L / 2 + collar / 2 - 0.01;
    const c1 = new THREE.CylinderGeometry(r, r, collar, 56, 1, true);
    c1.rotateZ(Math.PI / 2);
    mesh(c1, M.galv, cx, 0, 0);
    const c2 = new THREE.CylinderGeometry(r - 0.012, r - 0.012, collar + 0.002, 56, 1, true);
    c2.rotateZ(Math.PI / 2);
    mesh(c2, M.dark, cx, 0, 0, false);
    const rimT = new THREE.TorusGeometry(r + 0.012, 0.022, 10, 56);
    rimT.rotateY(Math.PI / 2);
    mesh(rimT, M.galvFlange, L / 2 + collar - 0.01, 0, 0);
    // rect mouth flange; the loft is open here so the dark inside shows
    const wf = (x: number) => {
      box(th, bw, W + 2 * o, M.galvFlange, x, H / 2 + o - bw / 2, 0);
      box(th, bw, W + 2 * o, M.galvFlange, x, -H / 2 - o + bw / 2, 0);
      box(th, H + 2 * o - 2 * bw, bw, M.galvFlange, x, 0, W / 2 + o - bw / 2);
      box(th, H + 2 * o - 2 * bw, bw, M.galvFlange, x, 0, -W / 2 - o + bw / 2);
    };
    wf(-L / 2 + th / 2);
    const bx = -L / 2 - 0.006 + th / 2 - th / 2;
    for (let i = 0; i <= 8; i++) {
      const z = -W / 2 - o + bw / 2 + ((W + 2 * o - bw) * i) / 8;
      boltPos.push([bx, H / 2 + o - bw / 2, z], [bx, -H / 2 - o + bw / 2, z]);
    }
    for (let i = 1; i < 6; i++) {
      const y = -H / 2 - o + bw / 2 + ((H + 2 * o - bw) * i) / 6;
      boltPos.push([bx, y, W / 2 + o - bw / 2], [bx, y, -W / 2 - o + bw / 2]);
    }
    // ridges
    [0, 1, 2, 3].forEach(() => undefined);
  }

  if (boltPos.length) {
    const inst = new THREE.InstancedMesh(boltGeo, M.bolt, boltPos.length);
    const m4 = new THREE.Matrix4();
    boltPos.forEach((p, i) => {
      m4.setPosition(p[0], p[1], p[2]);
      inst.setMatrixAt(i, m4);
    });
    inst.castShadow = true;
    g.add(inst);
  }
  // sit on the floor, centred
  const bb = new THREE.Box3().setFromObject(g);
  const c = bb.getCenter(new THREE.Vector3());
  g.position.set(-c.x, -bb.min.y, -c.z);
  const wrap = new THREE.Group();
  wrap.add(g);
  return wrap;
}

/** Studio: warm off-white, faint grid that fades out, soft key from above-left, fill, contact shadow. */
export function buildStudio(THREE: any, scene: any, renderer: any, size = 2048) {
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 7, 15);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe7e1d4, 0.9));
  const key = new THREE.DirectionalLight(0xfff8ee, 2.4);
  key.position.set(-2.6, 5.2, 1.4);
  key.castShadow = true;
  key.shadow.mapSize.set(size, size);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 14;
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.01;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe9f0f4, 0.8);
  fill.position.set(3, 2.2, 4.5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.5);
  rim.position.set(2, 3, -4);
  scene.add(rim);
  const grid = new THREE.GridHelper(40, 80, 0xd8d2c4, 0xe3ded1);
  scene.add(grid);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.3 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  scene.add(floor);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
}

export async function addEnvironment(THREE: any, scene: any, renderer: any) {
  try {
    const { RoomEnvironment }: any = await import('three/examples/jsm/environments/RoomEnvironment.js');
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    pm.dispose();
  } catch {
    /* optional */
  }
}

/** Fit the camera to the object along the shared view direction. */
export function fitCamera(THREE: any, camera: any, obj: any, aspect: number, margin = 0.86) {
  const bb = new THREE.Box3().setFromObject(obj);
  const c = bb.getCenter(new THREE.Vector3());
  const sph = bb.getBoundingSphere(new THREE.Sphere());
  const dir = new THREE.Vector3(-1, 0.6, 1).normalize();
  let dist = sph.radius / Math.sin((camera.fov * Math.PI) / 360);
  const corners: any[] = [];
  for (let i = 0; i < 8; i++) corners.push(new THREE.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z));
  for (let it = 0; it < 4; it++) {
    camera.position.copy(c).addScaledVector(dir, dist);
    camera.lookAt(c);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
    let mx = 0;
    corners.forEach((v) => {
      const q = v.clone().project(camera);
      mx = Math.max(mx, Math.abs(q.x), Math.abs(q.y));
    });
    dist *= mx / margin;
  }
  camera.position.copy(c).addScaledVector(dir, dist);
  camera.lookAt(c);
  return { center: c, dist };
}

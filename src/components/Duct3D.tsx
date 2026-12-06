import { useEffect, useRef, useState } from 'react';

type Label = { key: string; text: string; pos: [number, number, number] };

/**
 * Interactive rectangular duct. Three.js is imported only when this mounts and only
 * on screens wide enough for it, so the rest of the site never pays for it.
 */
export default function Duct3D({ onFail }: { onFail?: () => void }) {
  const host = useRef<HTMLDivElement | null>(null);
  const [labels, setLabels] = useState<{ key: string; text: string; x: number; y: number }[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    (async () => {
      const THREE: any = await import('three');
      if (disposed || !host.current) return;

      const el = host.current;
      const W = 1.2;
      const H = 0.8;
      const L = 2.4;
      const T = 0.022;

      let renderer: any;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch {
        onFail?.();
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.touchAction = 'none';
      renderer.domElement.setAttribute('aria-label', 'Interactive 3D rectangular duct');

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

      // studio light
      scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe6e8, 1.15));
      const key = new THREE.DirectionalLight(0xffffff, 2.1);
      key.position.set(3.2, 5.4, 3.6);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 16;
      key.shadow.camera.left = -3;
      key.shadow.camera.right = 3;
      key.shadow.camera.top = 3;
      key.shadow.camera.bottom = -3;
      key.shadow.bias = -0.0012;
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xe8f0f2, 0.75);
      fill.position.set(-4, 2.4, -3);
      scene.add(fill);

      const steel = new THREE.MeshStandardMaterial({ color: 0xc6d0d4, metalness: 0.42, roughness: 0.38 });
      const steelDark = new THREE.MeshStandardMaterial({ color: 0x93a0a6, metalness: 0.5, roughness: 0.42 });
      const boltMat = new THREE.MeshStandardMaterial({ color: 0x6a757a, metalness: 0.7, roughness: 0.35 });
      const accent = new THREE.MeshStandardMaterial({ color: 0xe36a1e, metalness: 0.3, roughness: 0.45 });

      const duct = new THREE.Group();
      const box = (w: number, h: number, d: number, mat: any, x: number, y: number, z: number) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z);
        m.castShadow = true;
        m.receiveShadow = true;
        duct.add(m);
        return m;
      };

      // four panels, hollow, open ends
      box(L, T, W, steel, 0, H / 2, 0); // top
      box(L, T, W, steel, 0, -H / 2, 0); // bottom
      box(L, H, T, steel, 0, 0, W / 2); // near side
      box(L, H, T, steel, 0, 0, -W / 2); // far side

      // longitudinal seam along the top
      box(L - 0.06, 0.004, 0.012, steelDark, 0, H / 2 + T / 2, W * 0.32);

      // flanged joints: rings of four bars, with bolts
      const flangeAt = (x: number) => {
        const o = 0.035;
        const fw = 0.05;
        box(fw, 0.055, W + o * 2, steelDark, x, H / 2 + 0.01, 0);
        box(fw, 0.055, W + o * 2, steelDark, x, -H / 2 - 0.01, 0);
        box(fw, H + o * 2, 0.055, steelDark, x, 0, W / 2 + 0.01);
        box(fw, H + o * 2, 0.055, steelDark, x, 0, -W / 2 - 0.01);
        const bolt = new THREE.CylinderGeometry(0.013, 0.013, 0.012, 12);
        [
          [0, H / 2 + 0.02, W / 2 - 0.04],
          [0, H / 2 + 0.02, -W / 2 + 0.04],
          [0, -H / 2 - 0.02, W / 2 - 0.04],
          [0, -H / 2 - 0.02, -W / 2 + 0.04],
          [0, 0, W / 2 + 0.02],
          [0, 0, -W / 2 - 0.02],
        ].forEach(([bx, by, bz]) => {
          const m = new THREE.Mesh(bolt, boltMat);
          m.position.set(x + (x > 0 ? fw / 2 : -fw / 2), by, bz);
          m.rotation.z = Math.PI / 2;
          m.castShadow = true;
          duct.add(m);
        });
      };
      flangeAt(-L / 2 + 0.025);
      flangeAt(L / 2 - 0.025);

      // a single accent: damper quadrant on the near face, small and orange
      const q = box(0.02, 0.09, 0.09, accent, L / 2 - 0.2, H / 2 - 0.18, W / 2 + 0.012);
      q.castShadow = true;

      duct.position.y = 0.42;
      scene.add(duct);

      // grid floor
      const grid = new THREE.GridHelper(14, 28, 0xd6dad8, 0xe6e8e6);
      (grid.material as any).opacity = 0.9;
      (grid.material as any).transparent = true;
      scene.add(grid);

      // soft contact shadow
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const g2 = c.getContext('2d')!;
      const grad = g2.createRadialGradient(128, 128, 8, 128, 128, 126);
      grad.addColorStop(0, 'rgba(90,102,108,0.42)');
      grad.addColorStop(1, 'rgba(90,102,108,0)');
      g2.fillStyle = grad;
      g2.fillRect(0, 0, 256, 256);
      const shadowTex = new THREE.CanvasTexture(c);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 2.4),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.004;
      scene.add(shadow);

      // camera orbit state
      const cam = { az: 0.82, el: 0.46, r: 5.4 };
      const target = { az: cam.az, el: cam.el, r: cam.r };
      const apply = () => {
        const x = cam.r * Math.cos(cam.el) * Math.sin(cam.az);
        const y = cam.r * Math.sin(cam.el) + 0.4;
        const z = cam.r * Math.cos(cam.el) * Math.cos(cam.az);
        camera.position.set(x, y, z);
        camera.lookAt(0, 0.42, 0);
      };
      apply();

      const resize = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // pointer controls: drag to orbit, wheel / pinch to zoom
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        (e.target as Element).setPointerCapture?.(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        target.az -= (e.clientX - lastX) * 0.008;
        target.el = Math.max(-0.15, Math.min(1.25, target.el + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = () => {
        dragging = false;
      };
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        target.r = Math.max(3.1, Math.min(9, target.r + e.deltaY * 0.0016));
      };
      const cv = renderer.domElement;
      cv.addEventListener('pointerdown', onDown);
      cv.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      cv.addEventListener('wheel', onWheel, { passive: false });

      // dimension anchors in duct space
      const anchors: Label[] = [
        { key: 'L', text: 'L  1150 mm', pos: [0, -0.42 - 0.12, W / 2 + 0.05] },
        { key: 'W', text: 'W  1250 mm', pos: [L / 2 + 0.1, -0.42 - 0.06, 0] },
        { key: 'H', text: 'H  400 mm', pos: [-L / 2 - 0.12, 0.02, W / 2] },
        { key: 'g', text: '0.7 mm · 24 ga', pos: [0.15, H / 2 + 0.16, W / 2] },
      ];
      const v = new THREE.Vector3();
      const project = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        const out = anchors.map((a) => {
          v.set(a.pos[0], a.pos[1] + 0.42, a.pos[2]);
          v.project(camera);
          return { key: a.key, text: a.text, x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h };
        });
        setLabels(out);
      };

      let last = 0;
      const tick = (t: number) => {
        raf = requestAnimationFrame(tick);
        cam.az += (target.az - cam.az) * 0.14;
        cam.el += (target.el - cam.el) * 0.14;
        cam.r += (target.r - cam.r) * 0.14;
        apply();
        if (t - last > 90) {
          project();
          last = t;
        }
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        cv.removeEventListener('pointerdown', onDown);
        cv.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        cv.removeEventListener('wheel', onWheel);
        scene.traverse((o: any) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach((m: any) => m.dispose());
            else o.material.dispose();
          }
        });
        shadowTex.dispose();
        renderer.dispose();
        if (cv.parentNode) cv.parentNode.removeChild(cv);
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative">
      <div
        ref={host}
        className="h-[380px] w-full sm:h-[460px]"
        style={{ cursor: 'grab' }}
      />
      {ready && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {labels.map((l) => (
            <span
              key={l.key}
              className="tnum absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border border-line bg-white/90 px-1.5 py-0.5 text-[11px] leading-4 text-ink"
              style={{ left: l.x, top: l.y }}
            >
              {l.text}
            </span>
          ))}
        </div>
      )}
      <p className="t-cap mt-2 text-[12px]">
        اسحب للدوران · عجلة الماوس للتقريب · Drag to orbit, scroll to zoom
      </p>
    </div>
  );
}

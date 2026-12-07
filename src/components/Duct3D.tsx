import { useEffect, useRef, useState } from 'react';
import { ProductArt } from './ProductArt';
import { BG, addEnvironment, buildPart, buildStudio, fitCamera } from '../three/parts';

/**
 * Interactive rectangular duct. Three.js is imported only when this mounts and only
 * on screens wide enough for it. Same model, light rig and camera as the rendered stills.
 */
export default function Duct3D({ onFail, lang = 'ar' }: { onFail?: () => void; lang?: 'ar' | 'en' }) {
  const host = useRef<HTMLDivElement | null>(null);
  const [labels, setLabels] = useState<{ key: string; text: string; x: number; y: number }[]>([]);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let cleanup = () => {};
    (async () => {
      try {
        const THREE: any = await import('three');
        if (disposed || !host.current) return;
        const el = host.current;
        let renderer: any;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        } catch {
          setFailed(true);
          onFail?.();
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        el.appendChild(renderer.domElement);
        const cv = renderer.domElement;
        cv.style.width = '100%';
        cv.style.height = '100%';
        cv.style.display = 'block';
        cv.style.touchAction = 'none';
        cv.setAttribute('role', 'img');
        cv.setAttribute('aria-label', lang === 'ar' ? 'دكت مستطيل بطول 1150 مم وسمك 0.7 مم' : 'Rectangular duct, 1150 mm long with 0.7 mm sheet');

        const scene = new THREE.Scene();
        buildStudio(THREE, scene, renderer, 1024);
        await addEnvironment(THREE, scene, renderer);
        if (disposed) { scene.environment?.dispose(); renderer.dispose(); cv.remove(); return; }
        const part = buildPart(THREE, 'rect');
        scene.add(part);
        const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 80);

        const bb = new THREE.Box3().setFromObject(part);
        const size = bb.getSize(new THREE.Vector3());
        const W = size.z, H = size.y, L = size.x;
        const center = bb.getCenter(new THREE.Vector3());

        const resize = () => {
          const w = el.clientWidth || 1;
          const h = el.clientHeight || 1;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          const fit = fitCamera(THREE, camera, part, w / h, 0.92);
          base.dist = fit.dist;
          if (!inited) {
            target.r = fit.dist;
            cam.r = fit.dist;
            inited = true;
          }
          dirty = true;
        };
        const cam = { az: -Math.PI / 4, el: Math.asin(0.6 / Math.hypot(1.414, 0.6)), r: 10 };
        const target = { ...cam };
        const base = { dist: 10 };
        let inited = false;
        let dirty = true;
        let settle = true;
        const apply = () => {
          camera.position.set(
            center.x + cam.r * Math.cos(cam.el) * Math.sin(cam.az),
            center.y + cam.r * Math.sin(cam.el),
            center.z + cam.r * Math.cos(cam.el) * Math.cos(cam.az)
          );
          camera.lookAt(center);
        };
        resize();
        apply();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        const pointers = new Map<number, { x: number; y: number }>();
        const distance = () => {
          const [a, b] = [...pointers.values()];
          return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
        };
        const onDown = (e: PointerEvent) => {
          pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
          cv.setPointerCapture(e.pointerId);
        };
        const onMove = (e: PointerEvent) => {
          const previous = pointers.get(e.pointerId);
          if (!previous) return;
          const before = distance();
          pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
          const after = distance();
          if (before && after) {
            target.r = Math.max(base.dist * 0.5, Math.min(base.dist * 1.6, target.r * before / after));
          } else {
            target.az -= (e.clientX - previous.x) * 0.008;
            target.el = Math.max(0.05, Math.min(1.35, target.el + (e.clientY - previous.y) * 0.006));
          }
        };
        const onUp = (e: PointerEvent) => { pointers.delete(e.pointerId); };
        const onWheel = (e: WheelEvent) => {
          e.preventDefault();
          target.r = Math.max(base.dist * 0.5, Math.min(base.dist * 1.6, target.r + e.deltaY * 0.004 * base.dist * 0.2));
        };
        cv.addEventListener('pointerdown', onDown);
        cv.addEventListener('pointermove', onMove);
        cv.addEventListener('lostpointercapture', onUp);
        cv.addEventListener('wheel', onWheel, { passive: false });

        const ar = lang === 'ar';
        const v = new THREE.Vector3();
        const pts: [string, string, any][] = [
          ['L', 'L · 1150 mm', new THREE.Vector3(center.x, 0.0, center.z + W / 2 + 0.12)],
          ['W', ar ? 'W · حسب الطلب' : 'W · to order', new THREE.Vector3(center.x + L / 2 + 0.05, 0.0, center.z)],
          ['H', ar ? 'H · حسب الطلب' : 'H · to order', new THREE.Vector3(center.x - L / 2 - 0.1, H / 2, center.z + W / 2 + 0.1)],
          ['g', '0.7 mm · 24 ga', new THREE.Vector3(center.x + 0.3, H + 0.1, center.z + W / 2 - 0.1)],
        ];
        const project = () => {
          const w = el.clientWidth || 1, h = el.clientHeight || 1;
          setLabels(pts.map(([key, text, p]) => { v.copy(p).project(camera); return { key, text, x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h }; }));
        };
        let last = 0;
        const tick = (t: number) => {
          raf = requestAnimationFrame(tick);
          const moving = Math.abs(target.az - cam.az) + Math.abs(target.el - cam.el) + Math.abs(target.r - cam.r) > 0.0005;
          if (!moving && !dirty) {
            if (settle) { settle = false; project(); }
            return;
          }
          settle = true; dirty = false;
          cam.az += (target.az - cam.az) * 0.14;
          cam.el += (target.el - cam.el) * 0.14;
          cam.r += (target.r - cam.r) * 0.14;
          apply();
          if (t - last > 90) { project(); last = t; }
          renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(tick);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          cv.removeEventListener('pointerdown', onDown);
          cv.removeEventListener('pointermove', onMove);
          cv.removeEventListener('lostpointercapture', onUp);
          cv.removeEventListener('wheel', onWheel);
          scene.traverse((o: any) => {
            if (o.geometry) o.geometry.dispose();
            if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => m.dispose());
          });
          scene.environment?.dispose();
          renderer.dispose();
          if (cv.parentNode) cv.parentNode.removeChild(cv);
        };
      } catch (err) {
        console.error('[Duct3D]', err);
        setFailed(true);
        onFail?.();
      }
    })();
    return () => { disposed = true; cleanup(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (failed) return <ProductArt kind="rect" className="w-full" />;
  return (
    <div className="relative" style={{ background: '#' + BG.toString(16) }}>
      <div ref={host} className="h-[380px] w-full sm:h-[460px]" style={{ cursor: 'grab' }} />
      {ready && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {labels.map((l) => (
            <span key={l.key} dir="ltr" className="tnum absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-line bg-white/90 px-1.5 py-0.5 text-[11px] leading-4 text-ink" style={{ left: l.x, top: l.y }}>
              {l.text}
            </span>
          ))}
        </div>
      )}
      <p className="t-cap px-2 pb-2 text-[12px]">{ar0(lang)}</p>
    </div>
  );
}
const ar0 = (l: string) => (l === 'ar' ? 'الطول 1150 مم · السماكة 0.7 مم · العرض والارتفاع حسب الرسم. اسحب للدوران وقرّب بإصبعين أو بعجلة الماوس.' : 'Length 1150 mm · gauge 0.7 mm · width and height to drawing. Drag to orbit, pinch or scroll to zoom.');

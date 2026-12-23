'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Layers } from 'lucide-react';
import { Button } from './Button';

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function HardwareViewport() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const explodeRef = useRef(0.18);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [explodePct, setExplodePct] = useState(18);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    explodeRef.current = explodePct / 100;
  }, [explodePct]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !supportsWebGL()) return;

    let disposed = false;
    let rafId = 0;
    let inView = true;
    let cleanupThree: (() => void) | undefined;

    void (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !canvas || !stage) return;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(4.1, 2.75, 5.1);
        camera.lookAt(0, 0, 0);

        const resize = () => {
          const rect = stage.getBoundingClientRect();
          const w = Math.max(1, Math.floor(rect.width));
          const h = Math.max(1, Math.floor(rect.height));
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();

        // Industrial three-point studio lighting
        scene.add(new THREE.AmbientLight(0xd1d5db, 0.85));
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
        keyLight.position.set(5, 8, 6);
        scene.add(keyLight);

        const rimAmber = new THREE.DirectionalLight(0xf59e0b, 1.6);
        rimAmber.position.set(-5, 2, -4);
        scene.add(rimAmber);

        const fillCool = new THREE.DirectionalLight(0x94a3b8, 0.9);
        fillCool.position.set(-4, -3, 5);
        scene.add(fillCool);

        // Shared hardware materials
        const obsidianMat = new THREE.MeshStandardMaterial({
          color: 0x16191f,
          metalness: 0.72,
          roughness: 0.34,
        });
        const titaniumMat = new THREE.MeshStandardMaterial({
          color: 0x565e6d,
          metalness: 0.86,
          roughness: 0.24,
        });
        const amberMat = new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          metalness: 0.68,
          roughness: 0.22,
          emissive: 0x78350f,
          emissiveIntensity: 0.35,
        });
        const glassMat = new THREE.MeshStandardMaterial({
          color: 0x0b0e14,
          metalness: 0.95,
          roughness: 0.08,
        });
        const wireMat = new THREE.LineBasicMaterial({
          color: 0x374151,
          transparent: true,
          opacity: 0.55,
        });

        const podRoot = new THREE.Group();
        scene.add(podRoot);

        // Core chassis frame
        const chassisGeo = new THREE.BoxGeometry(1.75, 0.62, 1.75);
        const chassis = new THREE.Mesh(chassisGeo, obsidianMat);
        podRoot.add(chassis);

        const chassisEdgeGeo = new THREE.EdgesGeometry(chassisGeo);
        podRoot.add(new THREE.LineSegments(chassisEdgeGeo, wireMat));

        // Top armor plate (lifts vertically on explode)
        const topPlateGeo = new THREE.BoxGeometry(1.62, 0.14, 1.62);
        const topPlate = new THREE.Mesh(topPlateGeo, titaniumMat);
        topPlate.position.y = 0.4;
        podRoot.add(topPlate);

        // Amber optical LiDAR turret ring (lifts higher on explode)
        const turretGroup = new THREE.Group();
        const ringGeo = new THREE.TorusGeometry(0.54, 0.075, 20, 48);
        const ring = new THREE.Mesh(ringGeo, amberMat);
        ring.rotation.x = Math.PI / 2;
        turretGroup.add(ring);

        const lensGeo = new THREE.CylinderGeometry(0.42, 0.46, 0.28, 32);
        const lens = new THREE.Mesh(lensGeo, glassMat);
        turretGroup.add(lens);

        const scannerBarGeo = new THREE.BoxGeometry(0.68, 0.05, 0.08);
        const scannerBar = new THREE.Mesh(scannerBarGeo, amberMat);
        scannerBar.position.y = 0.14;
        turretGroup.add(scannerBar);

        turretGroup.position.y = 0.62;
        podRoot.add(turretGroup);

        // Bottom battery pack (drops vertically on explode)
        const batteryGeo = new THREE.BoxGeometry(1.38, 0.24, 1.38);
        const battery = new THREE.Mesh(batteryGeo, titaniumMat);
        battery.position.y = -0.44;
        podRoot.add(battery);

        // Four corner sensor booms (separate radially on explode)
        const boomGeo = new THREE.BoxGeometry(0.42, 0.18, 0.42);
        const capGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 20);
        const boomOffsets: Array<[number, number]> = [
          [1, 1],
          [-1, 1],
          [-1, -1],
          [1, -1],
        ];
        const booms = boomOffsets.map(([sx, sz]) => {
          const group = new THREE.Group();
          const block = new THREE.Mesh(boomGeo, obsidianMat);
          const cap = new THREE.Mesh(capGeo, amberMat);
          cap.position.y = 0.11;
          group.add(block);
          group.add(cap);
          group.position.set(sx * 1.02, 0.02, sz * 1.02);
          podRoot.add(group);
          return { group, sx, sz };
        });

        // Subtle CAD reference floor ring
        const floorRingGeo = new THREE.RingGeometry(2.15, 2.2, 64);
        const floorRingMat = new THREE.MeshBasicMaterial({
          color: 0x262a33,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        });
        const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
        floorRing.rotation.x = -Math.PI / 2;
        floorRing.position.y = -1.1;
        scene.add(floorRing);

        setWebglReady(true);

        const onPointerMove = (e: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
          pointerRef.current.x = Math.max(-1, Math.min(1, nx));
          pointerRef.current.y = Math.max(-1, Math.min(1, ny));
        };
        const onPointerLeave = () => {
          pointerRef.current.x = 0;
          pointerRef.current.y = 0;
        };

        stage.addEventListener('pointermove', onPointerMove, { passive: true });
        stage.addEventListener('pointerleave', onPointerLeave, { passive: true });

        const ro = new ResizeObserver(resize);
        ro.observe(stage);

        let smoothExplode = explodeRef.current;
        let lastTime = performance.now();

        const renderFrame = (now: number) => {
          if (disposed || !inView || document.hidden) {
            rafId = 0;
            return;
          }
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          // Smooth spring-like damping toward target explode factor
          smoothExplode += (explodeRef.current - smoothExplode) * Math.min(1, dt * 8.5);

          topPlate.position.y = 0.4 + smoothExplode * 0.62;
          turretGroup.position.y = 0.62 + smoothExplode * 1.18;
          turretGroup.rotation.y += dt * 0.65;
          battery.position.y = -0.44 - smoothExplode * 0.68;

          for (const { group, sx, sz } of booms) {
            group.position.set(
              sx * (1.02 + smoothExplode * 0.65),
              0.02 + smoothExplode * 0.14,
              sz * (1.02 + smoothExplode * 0.65)
            );
          }

          // Gentle idle rotation + cursor parallax
          const targetRotX = pointerRef.current.y * 0.18;
          const targetRotY = now * 0.00022 + pointerRef.current.x * 0.38;
          podRoot.rotation.x += (targetRotX - podRoot.rotation.x) * Math.min(1, dt * 5);
          podRoot.rotation.y += (targetRotY - podRoot.rotation.y) * Math.min(1, dt * 5);

          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(renderFrame);
        };

        const startLoop = () => {
          if (!rafId && !disposed && inView && !document.hidden) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(renderFrame);
          }
        };

        const io = new IntersectionObserver(
          (entries) => {
            inView = entries.some((entry) => entry.isIntersecting);
            if (inView) {
              startLoop();
            } else if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
          },
          { threshold: 0.05 }
        );
        io.observe(stage);

        const onVisibility = () => {
          if (document.hidden && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          } else {
            startLoop();
          }
        };
        document.addEventListener('visibilitychange', onVisibility);

        startLoop();

        cleanupThree = () => {
          disposed = true;
          if (rafId) window.cancelAnimationFrame(rafId);
          io.disconnect();
          ro.disconnect();
          document.removeEventListener('visibilitychange', onVisibility);
          stage.removeEventListener('pointermove', onPointerMove);
          stage.removeEventListener('pointerleave', onPointerLeave);
          chassisGeo.dispose();
          chassisEdgeGeo.dispose();
          topPlateGeo.dispose();
          ringGeo.dispose();
          lensGeo.dispose();
          scannerBarGeo.dispose();
          batteryGeo.dispose();
          boomGeo.dispose();
          capGeo.dispose();
          floorRingGeo.dispose();
          obsidianMat.dispose();
          titaniumMat.dispose();
          amberMat.dispose();
          glassMat.dispose();
          wireMat.dispose();
          floorRingMat.dispose();
          renderer.dispose();
        };
      } catch {
        // Fallback SVG remains visible cleanly when WebGL fails to initialize
      }
    })();

    return () => {
      disposed = true;
      if (cleanupThree) cleanupThree();
    };
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={stageRef}
        className="cad-grid-bg relative aspect-[5/4] w-full overflow-hidden rounded-xl border border-[#262a33] bg-[#0e1014]"
        aria-label="Interactive 3D exploded CAD viewer of the VERGE R-01 spatial inspection pod"
      >
        {/* Top corner CAD telemetry labels */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-[#767d8b]">
          <span>R-01 / Assembly View</span>
          <span className="inline-flex items-center gap-1.5 text-[#10b981]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            {webglReady ? 'WebGL Live' : 'CAD Schematic'}
          </span>
        </div>

        {/* Immediate isometric CAD SVG fallback for instant LCP & reduced motion */}
        <svg
          viewBox="0 0 420 336"
          fill="none"
          role="img"
          aria-label="VERGE R-01 isometric hardware schematic"
          className={`absolute inset-0 h-full w-full p-8 transition-opacity duration-300 ${
            webglReady ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <polygon points="210,74 308,128 210,182 112,128" fill="#181b21" stroke="#373d4a" strokeWidth="1.5" />
          <polygon points="112,128 210,182 210,236 112,182" fill="#111317" stroke="#373d4a" strokeWidth="1.5" />
          <polygon points="308,128 210,182 210,236 308,182" fill="#0d0f13" stroke="#373d4a" strokeWidth="1.5" />
          <ellipse cx="210" cy="118" rx="44" ry="22" stroke="#f59e0b" strokeWidth="3" fill="#090a0c" />
          <line x1="176" y1="118" x2="244" y2="118" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="132" cy="138" r="7" fill="#181b21" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="288" cy="138" r="7" fill="#181b21" stroke="#f59e0b" strokeWidth="1.5" />
          <polygon points="210,214 276,250 210,286 144,250" stroke="#262a33" strokeWidth="1.2" strokeDasharray="4 4" />
        </svg>

        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Bottom HUD */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono-tabular text-[#a1a7b3]">
          <span>EXP: {String(explodePct).padStart(3, '0')}%</span>
          <span>Move cursor to inspect</span>
        </div>
      </div>

      {/* Tactile assembly controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#262a33] bg-[#111317] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Button
            variant={explodePct < 50 ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setExplodePct(0)}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            Assembled
          </Button>
          <Button
            variant={explodePct >= 50 ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setExplodePct(85)}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Exploded
          </Button>
        </div>

        <label className="flex flex-1 min-w-[160px] items-center gap-3 text-xs text-[#a1a7b3]">
          <span className="font-mono-tabular shrink-0 uppercase tracking-wider text-[11px]">
            Separation
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={explodePct}
            onChange={(e) => setExplodePct(Number(e.target.value))}
            aria-label="Adjust 3D exploded hardware separation"
            className="h-1.5 w-full cursor-pointer accent-[#f59e0b]"
          />
        </label>
      </div>
    </div>
  );
}

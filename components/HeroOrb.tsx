"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The hero tech globe: volt wireframe icosahedron with the whole toolbox —
 * languages, frameworks, databases, devops — orbiting as text sprites.
 * Idle-spins, tilts toward the cursor, drag to throw it (inertia), click
 * for a kick. Sprites fade as they pass the far side of the sphere.
 */

// tier 0 = the core Kodastra stack (volt) · 1 = languages & libraries · 2 = devops & infra
const TECH: [string, 0 | 1 | 2][] = [
  ["JavaScript", 0],
  ["TypeScript", 0],
  ["Next.js", 0],
  ["React", 0],
  ["Vite", 0],
  ["Three.js", 0],
  ["Node.js", 0],
  ["Python", 0],
  ["Ruby", 1],
  ["Rails", 1],
  ["Solidity", 1],
  ["Go", 1],
  ["Rust", 1],
  ["PHP", 1],
  ["Vue", 1],
  ["Nuxt", 1],
  ["Svelte", 1],
  ["Angular", 1],
  ["Express", 1],
  ["NestJS", 1],
  ["Django", 1],
  ["FastAPI", 1],
  ["Flask", 1],
  ["Laravel", 1],
  ["GraphQL", 1],
  ["tRPC", 1],
  ["Prisma", 1],
  ["PostgreSQL", 1],
  ["MySQL", 1],
  ["MongoDB", 1],
  ["Redis", 1],
  ["Supabase", 1],
  ["Firebase", 1],
  ["Tailwind CSS", 1],
  ["GSAP", 1],
  ["WebGL", 1],
  ["WebAudio", 1],
  ["Electron", 1],
  ["React Native", 1],
  ["Expo", 1],
  ["Web3.js", 1],
  ["Ethers.js", 1],
  ["Hardhat", 1],
  ["LangChain", 1],
  ["OpenAI API", 1],
  ["Claude API", 1],
  ["TensorFlow", 1],
  ["PyTorch", 1],
  ["Jest", 1],
  ["Playwright", 1],
  ["Docker", 2],
  ["Kubernetes", 2],
  ["AWS", 2],
  ["GCP", 2],
  ["Azure", 2],
  ["Vercel", 2],
  ["Netlify", 2],
  ["Cloudflare", 2],
  ["GitHub Actions", 2],
  ["CI/CD", 2],
  ["Terraform", 2],
  ["Nginx", 2],
  ["Linux", 2],
  ["Git", 2],
];

const RADIUS = 2.05;
const TIER_COLOR = ["#d4ff3f", "#f0f0f2", "#93939b"] as const;
const TIER_OPACITY = [1, 0.85, 0.7] as const;
const TIER_HEIGHT = [0.26, 0.175, 0.16] as const;

function makeSprite(label: string, tier: 0 | 1 | 2, fontFamily: string): THREE.Sprite | null {
  const canvas = document.createElement("canvas");
  const g = canvas.getContext("2d");
  if (!g) return null;
  const font = `${tier === 0 ? 700 : 500} 64px ${fontFamily}`;
  g.font = font;
  const pad = 20;
  const w = Math.ceil(g.measureText(label).width) + pad * 2;
  canvas.width = w;
  canvas.height = 96;
  g.font = font; // canvas resize resets state
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = TIER_COLOR[tier];
  g.fillText(label, w / 2, 50);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  const h = TIER_HEIGHT[tier];
  sprite.scale.set((w / 96) * h, h, 1);
  return sprite;
}

export default function HeroOrb({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 50);
    camera.position.z = 5.6;

    // tilt (cursor parallax) wraps spin (drag + idle rotation)
    const tilt = new THREE.Group();
    const spin = new THREE.Group();
    tilt.add(spin);
    scene.add(tilt);

    const shellGeo = new THREE.IcosahedronGeometry(RADIUS * 0.93, 2);
    const shell = new THREE.LineSegments(
      new THREE.WireframeGeometry(shellGeo),
      new THREE.LineBasicMaterial({ color: 0xd4ff3f, transparent: true, opacity: 0.16 }),
    );
    spin.add(shell);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.6, 1),
      new THREE.MeshBasicMaterial({ color: 0xd4ff3f, wireframe: true, transparent: true, opacity: 0.5 }),
    );
    spin.add(core);

    // tech sprites on a fibonacci sphere — built once fonts are ready so the
    // labels render in JetBrains Mono, not the fallback
    const sprites: { s: THREE.Sprite; base: number }[] = [];
    const fontFamily =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jbmono").trim() ||
      "monospace";

    document.fonts.ready.then(() => {
      if (disposed) return;
      const n = TECH.length;
      const golden = Math.PI * (3 - Math.sqrt(5));
      TECH.forEach(([label, tier], i) => {
        const sprite = makeSprite(label, tier, fontFamily);
        if (!sprite) return;
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const a = golden * i;
        sprite.position.set(Math.cos(a) * r * RADIUS, y * RADIUS, Math.sin(a) * r * RADIUS);
        spin.add(sprite);
        sprites.push({ s: sprite, base: TIER_OPACITY[tier] });
      });
    });

    function size() {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    size();
    const ro = new ResizeObserver(size);
    ro.observe(host);

    // ---- interaction state ----
    const IDLE_X = 0.0009;
    const IDLE_Y = 0.0026;
    let vx = IDLE_X;
    let vy = IDLE_Y;
    let dragging = false;
    let moved = 0;
    let px = 0;
    let py = 0;
    let parX = 0;
    let parY = 0;
    let kick = 0;

    function onDown(e: PointerEvent) {
      dragging = true;
      moved = 0;
      px = e.clientX;
      py = e.clientY;
      host?.setPointerCapture(e.pointerId);
      if (host) host.style.cursor = "grabbing";
    }
    function onMove(e: PointerEvent) {
      if (!dragging) return;
      const dx = e.clientX - px;
      const dy = e.clientY - py;
      moved += Math.abs(dx) + Math.abs(dy);
      spin.rotation.y += dx * 0.005;
      spin.rotation.x += dy * 0.005;
      vy = dx * 0.005;
      vx = dy * 0.005;
      px = e.clientX;
      py = e.clientY;
    }
    function onUp() {
      dragging = false;
      if (moved < 6) kick = 0.28;
      if (host) host.style.cursor = "grab";
    }
    function onWinMove(e: MouseEvent) {
      parY = (e.clientX / window.innerWidth - 0.5) * 0.5;
      parX = (e.clientY / window.innerHeight - 0.5) * 0.35;
    }

    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    window.addEventListener("mousemove", onWinMove);
    host.style.cursor = "grab";
    host.style.touchAction = "pan-y";

    const worldPos = new THREE.Vector3();
    let raf = 0;

    function frame() {
      if (!dragging) {
        vx += (IDLE_X - vx) * 0.02;
        vy += (IDLE_Y - vy) * 0.02;
        spin.rotation.x += vx;
        spin.rotation.y += vy;
      }

      tilt.rotation.x += (parX - tilt.rotation.x) * 0.045;
      tilt.rotation.y += (parY - tilt.rotation.y) * 0.045;

      kick *= 0.92;
      const scale = 1 + kick;
      tilt.scale.setScalar(scale);

      // fade labels as they roll to the far side
      for (const { s, base } of sprites) {
        s.getWorldPosition(worldPos);
        const depth = THREE.MathUtils.clamp((worldPos.z / (RADIUS * scale) + 1) / 2, 0, 1);
        (s.material as THREE.SpriteMaterial).opacity = base * (0.08 + 0.92 * depth * depth);
      }

      core.rotation.y -= 0.004;
      core.rotation.x += 0.002;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      window.removeEventListener("mousemove", onWinMove);
      for (const { s } of sprites) {
        (s.material as THREE.SpriteMaterial).map?.dispose();
        s.material.dispose();
      }
      shellGeo.dispose();
      shell.geometry.dispose();
      (shell.material as THREE.Material).dispose();
      core.geometry.dispose();
      (core.material as THREE.Material).dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden />;
}

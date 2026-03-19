"use client";

import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 800;
const MOBILE_PARTICLE_COUNT = 350;

function Particles({ count }: { count: number }) {
  const mesh = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, velocities, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i * 3] = (Math.random() - 0.5) * 0.005;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;

      sizes[i] = Math.random() * 2 + 0.5;
    }
    return { positions, velocities, sizes };
  }, [count]);

  const handlePointerMove = useCallback((e: { clientX: number; clientY: number }) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  // Attach event listener
  useMemo(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("pointermove", handlePointerMove);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, [handlePointerMove]);

  useFrame((state) => {
    if (!mesh.current) return;
    const geo = mesh.current.geometry;
    const posAttr = geo.getAttribute("position");
    const arr = posAttr.array as Float32Array;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      arr[i3] += velocities[i3] + Math.sin(time * 0.2 + i) * 0.001;
      arr[i3 + 1] += velocities[i3 + 1] + Math.cos(time * 0.15 + i) * 0.001;
      arr[i3 + 2] += velocities[i3 + 2];

      // Mouse influence
      const dx = mouse.current.x * 5 - arr[i3];
      const dy = mouse.current.y * 5 - arr[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 3) {
        arr[i3] -= dx * 0.002;
        arr[i3 + 1] -= dy * 0.002;
      }

      // Boundary wrapping
      if (arr[i3] > 10) arr[i3] = -10;
      if (arr[i3] < -10) arr[i3] = 10;
      if (arr[i3 + 1] > 10) arr[i3 + 1] = -10;
      if (arr[i3 + 1] < -10) arr[i3 + 1] = 10;
      if (arr[i3 + 2] > 5) arr[i3 + 2] = -5;
      if (arr[i3 + 2] < -5) arr[i3 + 2] = 5;
    }
    posAttr.needsUpdate = true;

    // Gentle rotation
    mesh.current.rotation.y = time * 0.02;
    mesh.current.rotation.x = Math.sin(time * 0.01) * 0.05;
  });

  const vertexShader = `
    attribute float aSize;
    varying float vAlpha;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize * (200.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
      vAlpha = smoothstep(-5.0, 0.0, mvPosition.z);
    }
  `;

  const fragmentShader = `
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float alpha = smoothstep(0.5, 0.1, d) * vAlpha * 0.6;
      vec3 color = mix(vec3(0.47, 0.29, 0.89), vec3(0.75, 0.75, 0.85), vAlpha);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.05;
    groupRef.current.rotation.x = Math.sin(t * 0.03) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe octahedron */}
      <mesh position={[4, 2, -3]} rotation={[0.5, 0.5, 0]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#3a1c71" wireframe opacity={0.3} transparent />
      </mesh>

      {/* Wireframe torus */}
      <mesh position={[-5, -1, -4]} rotation={[1, 0.3, 0]}>
        <torusGeometry args={[1.2, 0.3, 8, 16]} />
        <meshBasicMaterial color="#4776e6" wireframe opacity={0.2} transparent />
      </mesh>

      {/* Small icosahedron */}
      <mesh position={[2, -3, -2]} rotation={[0.2, 0.8, 0]}>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshBasicMaterial color="#c0c0c0" wireframe opacity={0.25} transparent />
      </mesh>
    </group>
  );
}

export default function ParticleField() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const particleCount = isMobile ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT;

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Particles count={particleCount} />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}

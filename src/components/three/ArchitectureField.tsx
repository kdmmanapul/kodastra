"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

const nodes = [
  [-2.7, 0.6, 0],
  [-1.15, -0.9, 0.35],
  [0.2, 0.95, -0.25],
  [1.7, -0.55, 0.2],
  [2.8, 0.65, -0.2],
] as const;

function SystemMap({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  const linePositions = useMemo(() => {
    const values: number[] = [];
    for (let i = 0; i < nodes.length - 1; i += 1) {
      values.push(...nodes[i], ...nodes[i + 1]);
    }
    values.push(...nodes[0], ...nodes[2], ...nodes[1], ...nodes[3], ...nodes[2], ...nodes[4]);
    return new Float32Array(values);
  }, []);

  useFrame((state) => {
    if (!group.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.18) * 0.22;
    group.current.rotation.x = Math.sin(t * 0.12) * 0.05;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#8bb8c2" transparent opacity={0.34} />
      </lineSegments>

      {nodes.map((position, index) => (
        <group key={position.join("-")} position={position}>
          <mesh>
            <sphereGeometry args={[index === 2 ? 0.18 : 0.13, 24, 24]} />
            <meshPhysicalMaterial
              color={index === 2 ? "#f4f4f4" : "#9aa4a7"}
              roughness={0.2}
              metalness={0.72}
              clearcoat={0.45}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[index === 2 ? 0.46 : 0.32, 0.006, 8, 72]} />
            <meshBasicMaterial color={index === 2 ? "#F4F4F4" : "#00668F"} transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function ArchitectureField() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 4]} intensity={1.7} color="#f4f4f4" />
        <pointLight position={[-3, -1, 2]} intensity={1.1} color="#00668F" />
        <SystemMap reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

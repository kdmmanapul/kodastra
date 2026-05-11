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

function FluidSurface({ reducedMotion }: { reducedMotion: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (!material.current || reducedMotion) return;
    material.current.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  const shader = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color("#061720") },
        uColorB: { value: new THREE.Color("#00668F") },
        uFoam: { value: new THREE.Color("#F4F4F4") },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;

        void main() {
          vUv = uv;
          vec3 pos = position;
          float slow = uTime * 0.34;
          float wave = sin(pos.x * 0.78 + slow) * 0.1;
          wave += sin(pos.y * 1.16 - slow * 1.2) * 0.075;
          wave += sin((pos.x + pos.y) * 0.45 + slow * 0.65) * 0.08;
          pos.z += wave;
          vWave = wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uFoam;
        varying vec2 vUv;
        varying float vWave;

        void main() {
          float horizon = smoothstep(0.0, 1.0, vUv.y);
          vec3 base = mix(uColorA, uColorB, horizon * 0.7 + vWave * 1.8);
          float line = smoothstep(0.012, 0.0, abs(fract(vUv.y * 14.0 + vWave * 0.9) - 0.5) - 0.485);
          vec3 color = mix(base, uFoam, line * 0.18);
          float alpha = smoothstep(0.0, 0.28, vUv.y) * 0.72;
          gl_FragColor = vec4(color, alpha);
        }
      `,
    }),
    []
  );

  return (
    <mesh rotation={[-Math.PI / 2.45, 0, 0]} position={[0, -2.5, -1.6]}>
      <planeGeometry args={[18, 12, 72, 72]} />
      <shaderMaterial
        ref={material}
        uniforms={shader.uniforms}
        vertexShader={shader.vertexShader}
        fragmentShader={shader.fragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function VesselCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.22) * 0.16;
    group.current.rotation.z = Math.sin(t * 0.16) * 0.035;
    group.current.position.y = Math.sin(t * 0.38) * 0.1;
  });

  return (
    <group ref={group} position={[2.8, 0.15, -0.7]} rotation={[0.06, -0.55, 0]}>
      <mesh scale={[2.4, 0.22, 0.72]}>
        <capsuleGeometry args={[0.42, 1.4, 6, 18]} />
        <meshPhysicalMaterial
          color="#cfd6d8"
          roughness={0.22}
          metalness={0.72}
          clearcoat={0.6}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[1.28, 0.1, 1.28]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.012, 8, 128]} />
        <meshBasicMaterial color="#F4F4F4" transparent opacity={0.26} />
      </mesh>
      <mesh position={[0, 0.03, 0]} scale={[1.72, 0.1, 1.72]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.008, 8, 128]} />
        <meshBasicMaterial color="#00668F" transparent opacity={0.2} />
      </mesh>
      <mesh position={[-0.16, 0.02, 0]} scale={[0.055, 0.055, 2.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#F4F4F4" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function Atmosphere({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const count = 130;
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * 14;
      values[i * 3 + 1] = (Math.random() - 0.5) * 7;
      values[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    return values;
  }, []);

  useFrame((state) => {
    if (!points.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    points.current.rotation.y = Math.sin(t * 0.08) * 0.08;
    points.current.position.y = Math.sin(t * 0.11) * 0.12;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#b8d8df"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.38}
        depthWrite={false}
      />
    </points>
  );
}

function Scene() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.15, 6.2], fov: 46 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <color attach="background" args={["#071419"]} />
        <fog attach="fog" args={["#071419", 5.5, 14]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[0.5, 4, 5]} intensity={1.8} color="#f4f4f4" />
        <pointLight position={[-3, 1, 2]} intensity={1.6} color="#00668F" />
        <FluidSurface reducedMotion={reducedMotion} />
        <VesselCore reducedMotion={reducedMotion} />
        <Atmosphere reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

export default Scene;

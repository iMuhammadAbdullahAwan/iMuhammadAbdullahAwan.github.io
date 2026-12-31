"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Torus, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

type Props = { lite?: boolean };

/** Smoothly tilts the whole scene toward the pointer. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.35, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.25, 3, delta);
  });
  return <group ref={group}>{children}</group>;
}

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.15;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={mesh} scale={1.35}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#2e1065"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.65}
          distort={0.38}
          speed={1.8}
        />
      </mesh>
    </Float>
  );
}

function WireShell() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.08;
    ref.current.rotation.y -= delta * 0.12;
  });
  return (
    <Icosahedron ref={ref} args={[2.25, 1]}>
      <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
    </Icosahedron>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (a.current) a.current.rotation.z += delta * 0.25;
    if (b.current) b.current.rotation.z -= delta * 0.18;
  });
  return (
    <>
      <Torus ref={a} args={[2.75, 0.012, 16, 160]} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.55} />
      </Torus>
      <Torus ref={b} args={[3.15, 0.008, 16, 160]} rotation={[Math.PI / 1.8, -0.4, 0]}>
        <meshBasicMaterial color="#f472b6" transparent opacity={0.4} />
      </Torus>
    </>
  );
}

/** Small "satellites" orbiting the core, like services around an API. */
function Satellites({ count = 7 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const radius = 2.75 + (i % 2) * 0.4;
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.5, Math.sin(angle) * radius] as [number, number, number],
          color: ["#22d3ee", "#a78bfa", "#f472b6"][i % 3],
          size: 0.06 + (i % 3) * 0.025,
        };
      }),
    [count]
  );
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.3;
  });
  return (
    <group ref={group} rotation={[0.35, 0, 0.1]}>
      {items.map((s, i) => (
        <mesh key={i} position={s.position}>
          <sphereGeometry args={[s.size, 16, 16]} />
          <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={2} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene({ lite = false }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 45 }}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#c4b5fd" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#22d3ee" />
      <pointLight position={[3, -3, -2]} intensity={25} color="#ec4899" />
      <Rig>
        <Core />
        <WireShell />
        <Rings />
        <Satellites count={lite ? 5 : 8} />
      </Rig>
      <Sparkles count={lite ? 40 : 110} scale={[10, 7, 6]} size={2.2} speed={0.35} color="#c4b5fd" opacity={0.7} />
    </Canvas>
  );
}

"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows, Html } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

type TurntableProps = {
  imageUrl?: string;
  color?: string;
  label?: string;
};

function SeedCluster({ color, label }: { color: string; label?: string }) {
  const group = useRef<THREE.Group | null>(null);
  const reduced = usePrefersReducedMotion();

  useFrame((_, delta) => {
    if (group.current && !reduced) {
      group.current.rotation.y += delta * 0.35;
    }
  });

  const c = new THREE.Color(color || "#D98E30");

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <group>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r = 0.9 + Math.sin(i * 2.1) * 0.18;
            const y = (Math.cos(i * 1.7) * 0.35);
            const s = 0.12 + (i % 3) * 0.03;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * r, y, Math.sin(a) * r]}
                rotation={[i * 0.6, a, i * 0.3]}
                castShadow
              >
                <capsuleGeometry args={[s * 0.7, s * 1.6, 4, 8]} />
                <meshStandardMaterial
                  color={c}
                  roughness={0.65 + (i % 4) * 0.06}
                  metalness={0.08}
                />
              </mesh>
            );
          })}

          {Array.from({ length: 9 }).map((_, i) => (
            <mesh
              key={`inner-${i}`}
              position={[
                Math.cos(i * 1.1) * 0.45,
                Math.sin(i * 2.3) * 0.15,
                Math.sin(i * 1.1) * 0.45,
              ]}
              rotation={[i, i * 0.8, i * 0.5]}
              castShadow
            >
              <dodecahedronGeometry args={[0.14 + (i % 2) * 0.05, 0]} />
              <meshStandardMaterial
                color={c}
                roughness={0.7}
                metalness={0.06}
              />
            </mesh>
          ))}
        </group>

        {label && (
          <Html
            position={[0, -1.55, 0]}
            center
            distanceFactor={8}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap px-3 py-1.5 bg-canvas/90 backdrop-blur-sm border border-ink/10 rounded-sm">
              <span className="font-condensed uppercase text-[0.62rem] tracking-[0.24em] text-ink-muted">
                Drag / Auto-rotate
              </span>
            </div>
          </Html>
        )}
      </Float>
    </group>
  );
}

export function SpiceTurntable({
  color = "#D98E30",
  label,
  accent = "#A3341E",
}: {
  color?: string;
  label?: string;
  accent?: string;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.6, 4.6], fov: 32 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#F7F2EA"]} />
      <fog attach="fog" args={["#F7F2EA", 6, 12]} />

      <ambientLight intensity={reduced ? 0.95 : 0.7} />
      <directionalLight
        position={[3, 5, 3]}
        intensity={reduced ? 1.1 : 1.3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.35} color={accent} />
      <pointLight position={[0, 1.2, 2]} intensity={0.5} color={color} />

      <SeedCluster color={color} label={label} />

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={reduced ? 0.25 : 0.45}
        scale={8}
        blur={2.4}
        far={3}
      />
      <Environment preset="studio" />
    </Canvas>
  );
}

"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const SNOW_COUNT = 400;
const GLOBE_RADIUS = 2.2;
const GLOBE_Y_CENTER = 0.6;

function SnowParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, phases } = useMemo(() => {
    const pos = new Float32Array(SNOW_COUNT * 3);
    const vel = new Float32Array(SNOW_COUNT);
    const ph = new Float32Array(SNOW_COUNT);

    for (let i = 0; i < SNOW_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.random() * (GLOBE_RADIUS - 0.2);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) + GLOBE_Y_CENTER;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      vel[i] = 0.3 + Math.random() * 0.5;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, velocities: vel, phases: ph };
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const t = performance.now() * 0.001;

    for (let i = 0; i < SNOW_COUNT; i++) {
      const idx = i * 3;
      arr[idx + 1] -= velocities[i] * delta;
      arr[idx] += Math.sin(phases[i] + t) * 0.15 * delta;
      arr[idx + 2] += Math.cos(phases[i] + t * 1.2) * 0.15 * delta;

      const dx = arr[idx];
      const dy = arr[idx + 1] - GLOBE_Y_CENTER;
      const dz = arr[idx + 2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist > GLOBE_RADIUS - 0.15 || arr[idx + 1] < GLOBE_Y_CENTER - GLOBE_RADIUS + 0.4) {
        const theta = Math.random() * Math.PI * 2;
        const spread = Math.random() * (GLOBE_RADIUS - 0.4);
        arr[idx] = Math.cos(theta) * spread;
        arr[idx + 2] = Math.sin(theta) * spread;
        arr[idx + 1] = GLOBE_Y_CENTER + GLOBE_RADIUS - 0.4;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={SNOW_COUNT} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.08} sizeAttenuation transparent opacity={0.9} />
    </points>
  );
}

function Person({
  position,
  height,
  bodyColor,
  headColor,
}: {
  position: [number, number, number];
  height: number;
  bodyColor: string;
  headColor: string;
}) {
  const bodyHeight = height * 0.6;
  const headRadius = height * 0.15;
  const bodyY = position[1] + bodyHeight / 2;
  const headY = position[1] + bodyHeight + headRadius;

  return (
    <group>
      <mesh position={[position[0], bodyY, position[2]]}>
        <coneGeometry args={[height * 0.2, bodyHeight, 8]} />
        <meshLambertMaterial color={bodyColor} />
      </mesh>
      <mesh position={[position[0], headY, position[2]]}>
        <sphereGeometry args={[headRadius, 10, 10]} />
        <meshLambertMaterial color={headColor} />
      </mesh>
    </group>
  );
}

function Family() {
  const baseY = GLOBE_Y_CENTER - GLOBE_RADIUS + 0.65;
  return (
    <group>
      <Person position={[-0.45, baseY, 0.05]} height={1.3} bodyColor="#c0392b" headColor="#fad390" />
      <Person position={[0.45, baseY, 0.05]} height={1.2} bodyColor="#2980b9" headColor="#f8c291" />
      <Person position={[0, baseY, 0.25]} height={0.85} bodyColor="#27ae60" headColor="#f6b93b" />
    </group>
  );
}

function SnowGround() {
  return (
    <mesh position={[0, GLOBE_Y_CENTER - GLOBE_RADIUS + 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[GLOBE_RADIUS * 0.65, 32]} />
      <meshLambertMaterial color="#e8e8e8" />
    </mesh>
  );
}

function GlobeBase() {
  const baseY = GLOBE_Y_CENTER - GLOBE_RADIUS - 0.05;
  return (
    <group>
      <mesh position={[0, baseY - 0.25, 0]}>
        <cylinderGeometry args={[GLOBE_RADIUS * 0.85, GLOBE_RADIUS * 0.95, 0.5, 24]} />
        <meshLambertMaterial color="#5d3a1a" />
      </mesh>
      <mesh position={[0, baseY, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[GLOBE_RADIUS * 0.82, 0.06, 8, 32]} />
        <meshLambertMaterial color="#f4d03f" />
      </mesh>
    </group>
  );
}

function GlassDome() {
  return (
    <mesh position={[0, GLOBE_Y_CENTER, 0]}>
      <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
      <meshBasicMaterial color="#88aaff" transparent opacity={0.08} side={THREE.DoubleSide} />
    </mesh>
  );
}

function GlassHighlight() {
  return (
    <mesh position={[-0.6, GLOBE_Y_CENTER + 0.8, 1.6]}>
      <sphereGeometry args={[0.35, 16, 16]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.15} />
    </mesh>
  );
}

function GlobeScene() {
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group>
        <GlobeBase />
        <SnowGround />
        <Family />
        <SnowParticles />
        <GlassDome />
        <GlassHighlight />
      </group>
    </Float>
  );
}

const SnowGlobe: React.FC = () => {
  return (
    <div className="snowglobe-wrapper">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1} />
        <directionalLight position={[-3, 4, -2]} intensity={0.3} color="#b3d4fc" />
        <pointLight position={[0, 3, 0]} intensity={0.6} color="#ffeaa7" distance={10} />

        <GlobeScene />
      </Canvas>
    </div>
  );
};

export default SnowGlobe;

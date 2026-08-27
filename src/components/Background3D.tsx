import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null);

  const orbs = useMemo(() => {
    const items: { position: [number, number, number]; scale: number; color: string; speed: number }[] = [];
    const colors = ['#e0bd6f', '#d4a649', '#f5e9cf', '#eeb3a6', '#c08e2e'];
    for (let i = 0; i < 14; i++) {
      items.push({
        position: [
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 8 - 2,
        ],
        scale: Math.random() * 0.6 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 0.3 + 0.1,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const orb = orbs[i];
      child.position.y = orb.position[1] + Math.sin(t * orb.speed + i) * 1.2;
      child.position.x = orb.position[0] + Math.cos(t * orb.speed * 0.6 + i) * 0.6;
      child.rotation.z = t * 0.1 * orb.speed;
    });
    groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.15;
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={orb.color}
            transparent
            opacity={0.12}
            roughness={0.2}
            metalness={0.8}
            emissive={orb.color}
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.z = t * 0.01;
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] += Math.sin(t * 0.5 + i) * 0.002;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#e0bd6f"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LightWaves() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.05;
    meshRef.current.rotation.y = t * 0.07;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.08 + Math.sin(t * 0.5) * 0.04;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]} rotation={[0.5, 0.5, 0]}>
      <torusKnotGeometry args={[3.5, 0.15, 200, 32, 2, 3]} />
      <meshStandardMaterial
        color="#d4a649"
        emissive="#c08e2e"
        emissiveIntensity={0.1}
        transparent
        opacity={0.15}
        roughness={0.3}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 5]} intensity={0.6} color="#e0bd6f" />
        <pointLight position={[-10, -5, 5]} intensity={0.4} color="#eeb3a6" />
        <pointLight position={[0, 0, 5]} intensity={0.3} color="#f5e9cf" />
        <FloatingOrbs />
        <ParticleField />
        <LightWaves />
        <fog attach="fog" args={['#0a0806', 8, 22]} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950/60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212,166,73,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(238,179,166,0.05) 0%, transparent 50%)',
        }}
      />
    </div>
  );
}

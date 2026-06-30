import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

interface CrystalProps {
  /** Lower-cost path for phones / reduced-motion. */
  lite: boolean;
  interactive: boolean;
}

export function Crystal({ lite, interactive }: CrystalProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;

    // ambient auto-rotation
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.z += delta * 0.02;

    // pointer parallax (desktop only)
    if (interactive) {
      target.current.x = state.pointer.y * 0.35;
      target.current.y = state.pointer.x * 0.5;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        target.current.x,
        0.05
      );
    } else {
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }

    // breathing core
    if (core.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} scale={lite ? 1.15 : 1.3}>
      {/* faceted shell */}
      <mesh castShadow>
        <icosahedronGeometry args={[1.35, 0]} />
        {lite ? (
          <meshStandardMaterial
            color="#cfd3ff"
            metalness={0.9}
            roughness={0.12}
            emissive="#3a2e80"
            emissiveIntensity={0.35}
            flatShading
          />
        ) : (
          <MeshTransmissionMaterial
            samples={6}
            resolution={256}
            thickness={1.4}
            roughness={0.06}
            ior={1.42}
            chromaticAberration={0.5}
            anisotropy={0.3}
            distortion={0.3}
            distortionScale={0.4}
            temporalDistortion={0.1}
            color="#dfe2ff"
            attenuationColor="#b9a8ff"
            attenuationDistance={2.4}
            flatShading
          />
        )}
      </mesh>

      {/* glowing inner core */}
      <mesh ref={core} scale={0.55}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#9a87ff" toneMapped={false} />
      </mesh>

      {/* wire halo */}
      <mesh scale={1.55}>
        <icosahedronGeometry args={[1.35, 0]} />
        <meshBasicMaterial
          color="#5ee7d6"
          wireframe
          transparent
          opacity={lite ? 0.1 : 0.14}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

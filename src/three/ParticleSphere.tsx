import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  count: number;
  interactive: boolean;
  reduced: boolean;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    // gentle breathing along the radial direction
    vec3 dir = normalize(position);
    float pulse = sin(uTime * 0.6 + aPhase) * 0.06;
    vec3 pos = position + dir * pulse;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    vTwinkle = 0.6 + 0.4 * sin(uTime * 1.6 + aPhase * 3.0);
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.08, d);
    // small bright core for bloom to catch
    float core = smoothstep(0.16, 0.0, d) * 0.35;
    vec3 col = vColor + core;
    gl_FragColor = vec4(col, alpha * vTwinkle * 0.58);
  }
`;

export function ParticleSphere({ count, interactive, reduced }: Props) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, phases, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const white = new THREE.Color("#e9fff8");
    const teal = new THREE.Color("#46e6bd");
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      // ~90% form a clean shell (fibonacci sphere), rest scatter in the volume
      const shell = Math.random() < 0.9;
      const r = shell ? 2.3 : 0.9 + Math.random() * 1.4;
      let x, y, z;
      if (shell) {
        const t = i / count;
        const inc = Math.acos(1 - 2 * t);
        const az = golden * i;
        x = Math.sin(inc) * Math.cos(az);
        y = Math.sin(inc) * Math.sin(az);
        z = Math.cos(inc);
      } else {
        const u = Math.random() * 2 - 1;
        const a = Math.random() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        x = s * Math.cos(a);
        y = u;
        z = s * Math.sin(a);
      }
      positions[i * 3] = x * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = z * r;

      scales[i] = shell ? 3 + Math.random() * 5 : 2 + Math.random() * 3;
      phases[i] = Math.random() * Math.PI * 2;

      const c = Math.random() < 0.22 ? teal : white;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, scales, phases, colors };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 13 },
      uPixelRatio: { value: Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (mat.current) mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    if (!group.current) return;
    group.current.rotation.y += delta * 0.05;
    if (interactive) {
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.3,
        0.04
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        state.pointer.x * 0.12,
        0.04
      );
    } else if (!reduced) {
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  count: number;
  interactive: boolean;
  reduced: boolean;
}

const RADIUS = 3.3;
const BRANCHES = 4;
const SPIN = 0.95;
const RANDOMNESS = 0.34;
const RAND_POWER = 2.6;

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
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.5 + aPhase * 4.0);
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
    float core = smoothstep(0.18, 0.0, d) * 0.4;
    gl_FragColor = vec4(vColor + core, alpha * vTwinkle * 0.62);
  }
`;

export function Galaxy({ count, interactive, reduced }: Props) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, phases, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const inside = new THREE.Color("#eafff9");
    const outside = new THREE.Color("#1aa886");
    const rand = (r: number) =>
      Math.pow(Math.random(), RAND_POWER) * (Math.random() < 0.5 ? 1 : -1) * RANDOMNESS * r;

    for (let i = 0; i < count; i++) {
      const r = Math.random() * RADIUS;
      const branch = ((i % BRANCHES) / BRANCHES) * Math.PI * 2;
      const spin = r * SPIN;

      const x = Math.cos(branch + spin) * r + rand(r);
      const y = rand(r) * 0.4;
      const z = Math.sin(branch + spin) * r + rand(r);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = inside.clone().lerp(outside, Math.min(r / RADIUS, 1));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      // brighter, bigger toward the core → bloom reads as a glowing centre
      const coreBias = 1 - r / RADIUS;
      scales[i] = 2 + Math.random() * 4 + coreBias * 5;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, scales, phases, colors };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 10 },
      uPixelRatio: { value: Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (mat.current) mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    if (!group.current) return;

    // continuous swirl
    group.current.rotation.y += delta * 0.12;

    // breathe: expand and contract — the motion you asked for
    const breathe = reduced ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
    group.current.scale.setScalar(breathe);

    // tilt so we read the spiral at an angle + gentle pointer parallax
    const baseTilt = 0.5;
    if (interactive) {
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        baseTilt + state.pointer.y * 0.25,
        0.04
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        state.pointer.x * 0.12,
        0.04
      );
    } else {
      group.current.rotation.x = baseTilt;
    }
  });

  return (
    <group ref={group} rotation={[0.5, 0, 0]}>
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

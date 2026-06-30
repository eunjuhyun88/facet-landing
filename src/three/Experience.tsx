import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { ParticleSphere } from "./ParticleSphere";
import { useIsMobile, usePrefersReducedMotion } from "../hooks/useMediaQuery";

interface ExperienceProps {
  /** When false the render loop is parked to save battery (hero off-screen). */
  active: boolean;
}

export function Experience({ active }: ExperienceProps) {
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  const lite = isMobile || reduced;
  const count = reduced ? 1200 : isMobile ? 2200 : 4800;

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 38 }}
      dpr={[1, lite ? 1.5 : 2]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      style={{ pointerEvents: "none" }}
    >
      <AdaptiveDpr pixelated />
      <fog attach="fog" args={["#06070a", 6, 14]} />

      <Suspense fallback={null}>
        <ParticleSphere count={count} interactive={!lite} reduced={reduced} />

        {/* Bloom is the premium glue — desktop only (too costly on phones). */}
        {!lite && (
          <EffectComposer>
            <Bloom
              intensity={0.5}
              luminanceThreshold={0.34}
              luminanceSmoothing={0.6}
              mipmapBlur
              radius={0.5}
            />
            <Vignette eskil={false} offset={0.2} darkness={0.7} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}

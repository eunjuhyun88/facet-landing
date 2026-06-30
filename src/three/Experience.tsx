import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, Float, AdaptiveDpr } from "@react-three/drei";
import { Crystal } from "./Crystal";
import { ParticleField } from "./ParticleField";
import { useIsMobile, usePrefersReducedMotion } from "../hooks/useMediaQuery";

interface ExperienceProps {
  /** When false the render loop is parked to save battery (hero off-screen). */
  active: boolean;
}

export function Experience({ active }: ExperienceProps) {
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  const lite = isMobile || reduced;
  const particleCount = reduced ? 0 : isMobile ? 600 : 2200;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      dpr={[1, lite ? 1.5 : 2]}
      gl={{
        antialias: !lite,
        alpha: true,
        powerPreference: "high-performance",
      }}
      frameloop={active ? "always" : "never"}
      style={{ pointerEvents: "none" }}
    >
      <AdaptiveDpr pixelated />
      <color attach="background" args={["#07070b"]} />
      <fog attach="fog" args={["#07070b", 7, 16]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#8b7bff" />
      <pointLight position={[-6, -2, -4]} intensity={28} color="#5ee7d6" />
      <pointLight position={[0, -4, 3]} intensity={18} color="#ff5c9a" />

      <Suspense fallback={null}>
        <Float
          speed={reduced ? 0 : 1.4}
          rotationIntensity={reduced ? 0 : 0.4}
          floatIntensity={reduced ? 0 : 0.7}
        >
          <Crystal lite={lite} interactive={!lite} />
        </Float>

        {particleCount > 0 && <ParticleField count={particleCount} />}

        {/* procedural studio lighting — no external HDRI to download */}
        <Environment resolution={lite ? 128 : 256}>
          <Lightformer
            form="rect"
            intensity={2}
            color="#8b7bff"
            position={[3, 3, 4]}
            scale={[5, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#5ee7d6"
            position={[-4, 1, 2]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.4}
            color="#ff5c9a"
            position={[0, -3, 3]}
            scale={[3, 3, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1}
            color="#ffffff"
            position={[0, 2, -4]}
            scale={[6, 6, 1]}
          />
        </Environment>
      </Suspense>
    </Canvas>
  );
}

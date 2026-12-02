"use client";

import { AdaptiveDpr } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useState, useRef } from "react";
import { satellites } from "./config";
import { Planet } from "./Planet";
import type { OrbitalLabelRef } from "./OrbitalLabel";
import { Satellite } from "./Satellite";

function CameraRig() {
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    if (!size.width || !size.height) return;
    const distance = 8.2 * Math.max(1, size.height / size.width);
    camera.position.set(0.25, 0.6, distance);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
  }, [camera, size]);

  return null;
}

function Scene({
  reducedMotion,
  mobile,
  planetLabel,
  satelliteLabels,
}: {
  reducedMotion: boolean;
  mobile: boolean;
  planetLabel: OrbitalLabelRef;
  satelliteLabels: { current: (HTMLSpanElement | null) }[];
}) {
  const planetSegments = mobile ? 48 : 80;
  const satelliteSegments = mobile ? 20 : 28;

  return (
    <>
      <CameraRig />
      {!reducedMotion && <AdaptiveDpr />}
      <ambientLight intensity={0.08} />
      <hemisphereLight args={["#ffb089", "#141414", 0.3]} />
      <directionalLight position={[3.4, 2.6, 4.8]} intensity={2.4} color="#fff1e8" />
      <directionalLight position={[-4.2, 0.4, -2.2]} intensity={2.1} color="#ff6518" />
      <pointLight
        position={[0, 0, 0]}
        intensity={3.5}
        color="#ff6518"
        distance={6}
        decay={2}
      />
      <Planet label={planetLabel} reducedMotion={reducedMotion} segments={planetSegments} />
      {satellites.map((config, index) => (
        <Satellite
          key={config.label}
          config={config}
          label={satelliteLabels[index]}
          reducedMotion={reducedMotion}
          segments={satelliteSegments}
        />
      ))}
    </>
  );
}

export default function OrbitalScene() {
  const planetLabel = useRef<HTMLSpanElement>(null);
  const [satelliteLabels] = useState(() => satellites.map(() => ({ current: null as HTMLSpanElement | null })));
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [mobile, setMobile] = useState(() =>
    window.matchMedia("(max-width: 1023px)").matches,
  );

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(max-width: 1023px)");
    const onMotion = () => setReducedMotion(motion.matches);
    const onViewport = () => setMobile(viewport.matches);

    motion.addEventListener("change", onMotion);
    viewport.addEventListener("change", onViewport);

    return () => {
      motion.removeEventListener("change", onMotion);
      viewport.removeEventListener("change", onViewport);
    };
  }, []);

  return (
    <>
      <Canvas
        className="h-full w-full"
        camera={{ position: [0.25, 0.6, 8.2], fov: 42, near: 0.1, far: 40 }}
        dpr={mobile ? [1, 1.25] : [1, 1.7]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x101010, 0);
        }}
      >
        <Scene reducedMotion={reducedMotion} mobile={mobile} planetLabel={planetLabel} satelliteLabels={satelliteLabels} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
        <span ref={planetLabel} className="invisible absolute top-0 left-0 block w-[6.75rem] origin-top-left text-center font-sans text-[10px] leading-snug font-semibold tracking-[0.14em] text-white uppercase [text-shadow:0_1px_3px_#301407,0_0_8px_#301407]">
          Crescimento<br />digital
        </span>
        {satellites.map(({ label }, index) => (
          <span
            key={label}
            ref={(element) => { satelliteLabels[index].current = element; }}
            className="invisible absolute top-0 left-0 origin-top-left font-sans text-[10px] font-medium tracking-[0.11em] whitespace-nowrap text-foreground uppercase [text-shadow:0_1px_6px_#101010,0_1px_3px_#101010]"
          >
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

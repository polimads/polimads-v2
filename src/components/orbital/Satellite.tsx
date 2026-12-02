"use client";

import { OrbitalLabel, type OrbitalLabelRef } from "./OrbitalLabel";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import type { SatelliteConfig } from "./config";

type SatelliteProps = {
  config: SatelliteConfig;
  reducedMotion: boolean;
  segments: number;
  label: OrbitalLabelRef;
};

export function Satellite({ config, reducedMotion, segments, label }: SatelliteProps) {
  const pivotRef = useRef<Group>(null);
  const angle = useRef(config.phase);

  useFrame((_, delta) => {
    if (!reducedMotion) {
      angle.current += Math.min(delta, 0.05) * config.speed;
    }

    if (pivotRef.current) {
      pivotRef.current.rotation.z = angle.current;
    }
  });

  return (
    <group rotation={config.tilt}>
      <mesh>
        <torusGeometry args={[config.radius, 0.007, 8, 160]} />
        <meshStandardMaterial color="#a4522f" emissive="#a74720" emissiveIntensity={0.42} roughness={0.75} transparent opacity={0.46} depthWrite={false} />
      </mesh>
      <group ref={pivotRef} rotation={[0, 0, config.phase]}>
        <group position={[config.radius, 0, 0]}>
          <mesh>
            <sphereGeometry args={[config.size, segments, segments]} />
            <meshPhysicalMaterial
              color="#9b6248"
              emissive="#6f260a"
              emissiveIntensity={0.25}
              roughness={0.36}
              metalness={0.39}
              clearcoat={0.48}
              clearcoatRoughness={0.32}
            />
          </mesh>
          <OrbitalLabel label={label} position={[0.30, config.labelLift, 0]} distanceFactor={7.7} depth={50} satellite />
        </group>
      </group>
    </group>
  );
}

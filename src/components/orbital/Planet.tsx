"use client";

import { OrbitalLabel, type OrbitalLabelRef } from "./OrbitalLabel";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Mesh, ShaderMaterial } from "three";
import { atmosphereFragmentShader, planetFragmentShader, planetVertexShader } from "./shaders";

type PlanetProps = {
  reducedMotion: boolean;
  segments: number;
  label: OrbitalLabelRef;
};

export function Planet({ reducedMotion, segments, label }: PlanetProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.09;
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.78, segments, segments]} />
        <shaderMaterial ref={materialRef} uniforms={uniforms} vertexShader={planetVertexShader} fragmentShader={planetFragmentShader} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.92, segments, segments]} />
        <shaderMaterial vertexShader={planetVertexShader} fragmentShader={atmosphereFragmentShader} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <OrbitalLabel label={label} distanceFactor={5.6} depth={40} />
    </group>
  );
}

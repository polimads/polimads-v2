"use client";

import { applyProps, Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Color, MathUtils, Object3D, OrthographicCamera, type InstancedMesh, type MeshStandardMaterial } from "three";
import { journeyStages, roomPitch } from "./journeyStages";
import { storeFixtures, type Fixture } from "./storeFixtures";
import { StoreShoppers } from "./StoreShoppers";

const floorIdle = new Color("#39332f");
const floorActive = new Color("#845238");
const edgeIdle = new Color("#593c2d");
const edgeActive = new Color("#ff6518");
const backdrop = "#181614";

function Fixtures({ items, active }: { items: readonly Fixture[]; active: boolean }) {
  const ref = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new Object3D();
    const color = new Color();
    items.forEach(({ position, size, color: value }, index) => {
      dummy.position.set(...position);
      dummy.scale.set(...size);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, color.set(value));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial color={active ? "#fff6ed" : "#d8d2ce"} roughness={0.84} />
    </instancedMesh>
  );
}

function Room({ index, active, animate, onSelect }: {
  index: number;
  active: boolean;
  animate: boolean;
  onSelect: (index: number) => void;
}) {
  const floor = useRef<MeshStandardMaterial>(null);
  const edge = useRef<MeshStandardMaterial>(null);
  const emphasis = useRef(active ? 1 : 0);
  const stage = journeyStages[index];

  useFrame((_, delta) => {
    emphasis.current = animate ? MathUtils.damp(emphasis.current, Number(active), 8, delta) : Number(active);
    if (floor.current) floor.current.color.lerpColors(floorIdle, floorActive, emphasis.current);
    if (edge.current) {
      edge.current.color.lerpColors(edgeIdle, edgeActive, emphasis.current);
      edge.current.emissiveIntensity = emphasis.current * 0.24;
    }
  });

  return (
    <group position={[(index - 2) * roomPitch, 0, 0]} name={stage.id}>
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[4.94, 0.28, 4.9]} />
        <meshStandardMaterial ref={floor} color={active ? floorActive : floorIdle} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.87, -2.35]}>
        <boxGeometry args={[4.94, 1.74, 0.17]} />
        <meshStandardMaterial color={active ? "#514037" : "#2d2926"} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.75, -2.35]}>
        <boxGeometry args={[4.94, 0.092, 0.24]} />
        <meshStandardMaterial color="#62564d" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.45, -2.25]}>
        <boxGeometry args={[4.60, 0.022, 0.023]} />
        <meshStandardMaterial color={active ? "#ff9a59" : "#715646"} emissive="#ff6518" emissiveIntensity={active ? 0.18 : 0} />
      </mesh>
      <mesh position={[0, -0.064, 2.46]}>
        <boxGeometry args={[4.94, 0.053, 0.024]} />
        <meshStandardMaterial ref={edge} color={active ? edgeActive : edgeIdle} emissive="#ff6518" />
      </mesh>
      {[-1.48, -0.50, 0.50, 1.48].map((x) => (
        <mesh key={x} position={[x, 0.002, 0]}>
          <boxGeometry args={[0.012, 0.004, 4.84]} />
          <meshBasicMaterial color={active ? "#6a4e3f" : "#2f2b28"} />
        </mesh>
      ))}
      {index < journeyStages.length - 1 && (
        <mesh position={[roomPitch / 2, -0.065, 1.33]}>
          <boxGeometry args={[0.22, 0.13, 1.6]} />
          <meshStandardMaterial color="#4c423a" />
        </mesh>
      )}
      <Fixtures items={storeFixtures[index]} active={active} />
      <StoreShoppers positions={stage.shoppers} stage={index} animate={animate} />
      <mesh
        position={[0, 0.01, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(event) => { event.stopPropagation(); onSelect(index); }}
      >
        <planeGeometry args={[4.98, 4.98]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

function StoreCamera({ active, mobile }: { active: number; mobile: boolean }) {
  const { camera, size, invalidate } = useThree();

  useLayoutEffect(() => {
    if (!(camera instanceof OrthographicCamera) || !size.width || !size.height) return;
    const center = mobile ? (active - 2) * roomPitch : 0;
    camera.position.set(center + 11, 24, 35);
    camera.lookAt(center, mobile ? 0.62 : 0.50, 0);
    const zoom = Math.min(size.width / (mobile ? 7.45 : 28.4), size.height / (mobile ? 6.0 : 11.5));
    applyProps(camera, { zoom });
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    invalidate();
  }, [active, camera, invalidate, mobile, size]);

  return null;
}

function SceneLifecycle({ onReady, onUnavailable }: { onReady: () => void; onUnavailable: () => void }) {
  const gl = useThree((state) => state.gl);
  const rendered = useRef(false);
  useFrame(() => {
    if (rendered.current) return;
    rendered.current = true;
    onReady();
  });

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onUnavailable);
    return () => canvas.removeEventListener("webglcontextlost", onUnavailable);
  }, [gl, onUnavailable]);

  return null;
}

export default function StoreJourneyScene({ active, mobile, animate, onSelect, onReady, onUnavailable }: {
  active: number;
  mobile: boolean;
  animate: boolean;
  onSelect: (index: number) => void;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const context = document.createElement("canvas").getContext("webgl2");
      if (!context) {
        onUnavailable();
        return;
      }
      context.getExtension("WEBGL_lose_context")?.loseContext();
      setSupported(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [onUnavailable]);

  if (!supported) return null;

  return (
    <Canvas
      orthographic
      camera={{ near: 0.1, far: 130 }}
      frameloop={animate ? "always" : "demand"}
      dpr={mobile ? 1 : [1, 1.4]}
      gl={{ alpha: false, antialias: !mobile, powerPreference: "low-power" }}
      className={mobile ? "" : "cursor-pointer"}
    >
      <color attach="background" args={[backdrop]} />
      <StoreCamera active={active} mobile={mobile} />
      <SceneLifecycle onReady={onReady} onUnavailable={onUnavailable} />
      <hemisphereLight color="#fff0e1" groundColor="#48302a" intensity={1.85} />
      <directionalLight color="#fff0e3" position={[-5, 10, 7]} intensity={2} />
      <directionalLight color="#ff884b" position={[7, 6, -9]} intensity={0.52} />
      {journeyStages.map(({ id }, index) => (!mobile || active === index) && (
        <Room key={id} index={index} active={active === index} animate={animate} onSelect={onSelect} />
      ))}
    </Canvas>
  );
}

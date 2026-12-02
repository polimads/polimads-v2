import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";
import type { ShopperPosition } from "./journeyStages";

type Part = {
  offset: [number, number, number];
  size: [number, number, number];
  color: string;
  stride?: number;
};

const coats = ["#7e6355", "#413934", "#9b826b", "#aa6440", "#5f635d", "#b6a291"];
const skin = ["#b58366", "#784f3d", "#d1a486", "#94614b"];

function clothing(index: number, stage: number): Part[] {
  const coat = coats[index % coats.length];
  const pieces: Part[] = [
    { offset: [0, 0.58, 0], size: [0.225, 0.30, 0.125], color: coat },
    { offset: [0, 0.46, 0], size: [0.185, 0.15, 0.115], color: coat },
    { offset: [-0.146, 0.565, 0.012], size: [0.052, 0.28, 0.065], color: coat },
    { offset: [0.146, 0.565, 0.012], size: [0.052, 0.28, 0.065], color: coat },
    { offset: [-0.058, 0.23, 0], size: [0.075, 0.39, 0.09], color: "#393631", stride: 1 },
    { offset: [0.058, 0.23, 0], size: [0.075, 0.39, 0.09], color: "#393631", stride: -1 },
    { offset: [-0.058, 0.038, 0.021], size: [0.086, 0.063, 0.146], color: "#272421", stride: 1 },
    { offset: [0.058, 0.038, 0.021], size: [0.086, 0.063, 0.146], color: "#272421", stride: -1 },
  ];

  if (stage >= 3 || (stage === 2 && index % 3 === 0)) {
    pieces.push(
      { offset: [0.162, 0.36, 0.12], size: [0.14, 0.12, 0.09], color: index % 2 ? "#9d7657" : "#a4512f" },
      { offset: [0.16, 0.43, 0.12], size: [0.08, 0.039, 0.027], color: "#a18268" },
    );
  }

  return pieces;
}

export function StoreShoppers({ positions, stage, animate }: {
  positions: readonly ShopperPosition[];
  stage: number;
  animate: boolean;
}) {
  const bodies = useRef<InstancedMesh>(null);
  const heads = useRef<InstancedMesh>(null);
  const elapsed = useRef(0);
  const dummy = useMemo(() => new Object3D(), []);
  const shoppers = useMemo(() => positions.map(([x, z, facing], index) => ({
    x, z, facing, index,
    scale: 0.9 + (index % 5) * 0.055,
    parts: clothing(index, stage),
  })), [positions, stage]);
  const bodyCount = shoppers.reduce((sum, shopper) => sum + shopper.parts.length, 0);

  function placeShoppers(time: number) {
    const body = bodies.current;
    const head = heads.current;
    if (!body || !head) return;
    let partIndex = 0;
    for (const shopper of shoppers) {
      const { x, z, scale, facing, index, parts } = shopper;
      const phase = time * (0.7 + index % 4 * 0.13) + index * 1.61;
      const forward = Math.sin(phase);
      const side = Math.cos(phase);
      const amplitude = stage === 0 ? 0.16 : stage === 4 ? 0.036 : 0.085;
      const yaw = facing + side * 0.09;
      const sine = Math.sin(yaw);
      const cosine = Math.cos(yaw);
      const centerX = x + sine * amplitude * forward + cosine * amplitude * side * 0.35;
      const centerZ = z + cosine * amplitude * forward - sine * amplitude * side * 0.35;

      dummy.rotation.set(0, yaw, 0);
      for (const { offset: [localX, y, localZ], size, stride } of parts) {
        const movingZ = localZ + (stride ?? 0) * amplitude * forward * 0.23;
        dummy.position.set(centerX + (localX * cosine + movingZ * sine) * scale, y * scale, centerZ + (movingZ * cosine - localX * sine) * scale);
        dummy.scale.set(size[0] * scale, size[1] * scale, size[2] * scale);
        dummy.updateMatrix();
        body.setMatrixAt(partIndex++, dummy.matrix);
      }

      dummy.position.set(centerX, 0.81 * scale, centerZ);
      dummy.scale.set(0.088 * scale, 0.105 * scale, 0.084 * scale);
      dummy.updateMatrix();
      head.setMatrixAt(index * 2, dummy.matrix);
      dummy.position.set(centerX, 0.872 * scale, centerZ);
      dummy.scale.set(0.091 * scale, 0.054 * scale, 0.088 * scale);
      dummy.updateMatrix();
      head.setMatrixAt(index * 2 + 1, dummy.matrix);
    }
    body.instanceMatrix.needsUpdate = true;
    head.instanceMatrix.needsUpdate = true;
  }

  useLayoutEffect(() => {
    const body = bodies.current;
    const head = heads.current;
    if (!body || !head) return;
    const color = new Color();
    let partIndex = 0;
    for (const { index, parts } of shoppers) {
      for (const part of parts) body.setColorAt(partIndex++, color.set(part.color));
      head.setColorAt(index * 2, color.set(skin[index % skin.length]));
      head.setColorAt(index * 2 + 1, color.set(index % 3 === 0 ? "#534237" : "#262322"));
    }
    if (body.instanceColor) body.instanceColor.needsUpdate = true;
    if (head.instanceColor) head.instanceColor.needsUpdate = true;
  }, [shoppers]);

  useFrame((_, delta) => {
    if (animate) elapsed.current += Math.min(delta, 0.04);
    placeShoppers(elapsed.current);
  });

  return (
    <>
      <instancedMesh ref={bodies} args={[undefined, undefined, bodyCount]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={heads} args={[undefined, undefined, positions.length * 2]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
    </>
  );
}

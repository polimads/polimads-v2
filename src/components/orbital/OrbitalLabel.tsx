import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import { PerspectiveCamera, Vector3, type Group } from "three";

export type OrbitalLabelRef = RefObject<HTMLSpanElement | null>;

export function OrbitalLabel({
  label,
  position,
  distanceFactor,
  depth,
  satellite = false,
}: {
  label: OrbitalLabelRef;
  position?: [number, number, number];
  distanceFactor: number;
  depth: number;
  satellite?: boolean;
}) {
  const anchor = useRef<Group>(null);
  const point = useMemo(() => new Vector3(), []);
  const ray = useMemo(() => new Vector3(), []);

  useFrame(({ camera, size }) => {
    const element = label.current;
    if (!element || !anchor.current || !(camera instanceof PerspectiveCamera)) return;

    anchor.current.getWorldPosition(point);
    const distance = point.distanceTo(camera.position);
    ray.subVectors(point, camera.position).normalize();
    const closest = -camera.position.dot(ray);
    const clearance = Math.sqrt(Math.max(0, camera.position.lengthSq() - closest * closest));
    const opacity = satellite ? Math.min(1, Math.max(0, (clearance - 0.76) / 0.22)) : 1;
    const scale = distanceFactor / (2 * Math.tan(camera.fov * Math.PI / 360) * distance);
    point.project(camera);
    const x = (point.x + 1) * size.width / 2;
    const y = (1 - point.y) * size.height / 2;
    element.style.setProperty("visibility", point.z >= -1 && point.z <= 1 ? "visible" : "hidden");
    element.style.setProperty("opacity", String(opacity));
    element.style.setProperty("z-index", String(Math.round(depth * (camera.far - distance) / (camera.far - camera.near))));
    element.style.setProperty("transform", `translate3d(${x}px,${y}px,0) scale(${scale}) translate(-50%,-50%)`);
  });

  return <group ref={anchor} position={position} />;
}

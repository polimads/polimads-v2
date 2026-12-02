export type SatelliteConfig = {
  label: string;
  radius: number;
  speed: number;
  phase: number;
  size: number;
  tilt: [number, number, number];
  labelLift: number;
};

export const satellites: SatelliteConfig[] = [
  {
    label: "Estratégia",
    radius: 1.62,
    speed: 0.2,
    phase: 0.45,
    size: 0.105,
    tilt: [1.24, 0.22, 0.15],
    labelLift: 0.22,
  },
  {
    label: "Performance",
    radius: 2.08,
    speed: 0.14,
    phase: 2.15,
    size: 0.12,
    tilt: [-1.35, 0.48, 0.46],
    labelLift: -0.22,
  },
  {
    label: "Tecnologia",
    radius: 2.52,
    speed: 0.11,
    phase: 3.85,
    size: 0.1,
    tilt: [0.47, -1.24, 1.12],
    labelLift: 0.24,
  },
  {
    label: "Inteligência",
    radius: 1.88,
    speed: 0.17,
    phase: 5.2,
    size: 0.11,
    tilt: [-1.28, -0.28, -0.35],
    labelLift: -0.2,
  },
];

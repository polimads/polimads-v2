export type Fixture = {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
};

function box(x: number, y: number, z: number, width: number, height: number, depth: number, color: string): Fixture {
  return { position: [x, y, z], size: [width, height, depth], color };
}

const metal = "#68615b";
const graphite = "#302c29";
const counter = "#817163";
const sand = "#b69479";
const rust = "#b4572d";
const apparel = ["#5d5148", "#8a7465", "#ae633c", "#b39b86", "#635e5a", "#856658"];

function rack(x: number, z: number, width: number, count: number, acrossDepth = false): Fixture[] {
  const part = (offset: number, y: number, w: number, h: number, d: number, color: string) => acrossDepth
    ? box(x, y, z + offset, d, h, w, color)
    : box(x + offset, y, z, w, h, d, color);

  return [
    part(0, 1.49, width, 0.045, 0.055, metal),
    ...[-0.47, 0.47].flatMap((end) => [
      part(end * width, 0.75, 0.055, 1.48, 0.06, metal),
      part(end * width, 0.035, 0.15, 0.07, 0.51, graphite),
    ]),
    ...Array.from({ length: count }, (_, index) => {
      const offset = width * ((index + 1) / (count + 1) - 0.5);
      const length = 0.45 + (index % 3) * 0.085;
      const color = apparel[index % apparel.length];
      return [
        part(offset, 1.35, 0.035, 0.21, 0.25, metal),
        part(offset, 1.32 - length / 2, 0.09, length, 0.20, color),
        part(offset, 1.22, 0.11, 0.14, 0.33, color),
      ];
    }).flat(),
  ];
}

function display(x: number, z: number, width: number, depth: number): Fixture[] {
  return [
    box(x, 0.32, z, width * 0.9, 0.64, depth * 0.9, graphite),
    box(x, 0.67, z, width, 0.11, depth, counter),
    box(x - width * 0.20, 0.76, z, width * 0.34, 0.06, depth * 0.52, sand),
    box(x - width * 0.20, 0.81, z, width * 0.28, 0.04, depth * 0.47, rust),
    box(x + width * 0.23, 0.76, z, width * 0.27, 0.06, depth * 0.44, "#a49b8b"),
  ];
}

const entrance = [
  box(-0.6, 2.2, -1.89, 2.66, 0.15, 0.22, graphite),
  box(-0.6, 2.1, -1.77, 2.44, 0.047, 0.035, "#e07b44"),
  box(-1.86, 1.07, -1.89, 0.12, 2.14, 0.21, metal),
  box(0.66, 1.07, -1.89, 0.12, 2.14, 0.21, metal),
  box(1.62, 0.66, -1.92, 0.81, 1.32, 0.53, graphite),
  box(1.62, 1.14, -1.64, 0.55, 0.039, 0.027, rust),
  box(1.62, 1.02, -1.64, 0.34, 0.032, 0.027, sand),
  box(-0.58, 0.018, -1.75, 2.35, 0.036, 0.71, "#4b3c33"),
];

const browse = [
  ...rack(0, -1.83, 3.89, 14),
  ...rack(-0.72, 0.62, 1.94, 7, true),
  ...display(1.46, -0.03, 0.88, 0.70),
];

const product = [
  ...display(-0.21, 0.12, 1.51, 0.89),
  ...display(-1.41, -1.74, 1.01, 0.65),
  ...display(-0.08, -1.74, 1.01, 0.65),
  ...display(1.25, -1.74, 1.01, 0.65),
  box(1.85, 1.05, -0.53, 0.075, 1.68, 0.91, metal),
  box(1.80, 1.05, -0.53, 0.028, 1.53, 0.76, "#8f8479"),
];

const cart = [
  ...display(-1.15, -0.63, 1.69, 0.79),
  ...display(1.10, -1.65, 1.78, 0.82),
  box(-1.14, 0.88, -0.64, 0.42, 0.24, 0.26, "#a97452"),
  box(1.10, 0.86, -1.65, 0.38, 0.21, 0.27, rust),
  box(1.10, 1.00, -1.65, 0.18, 0.10, 0.03, "#8b634e"),
];

const checkout = [
  box(0.26, 0.45, -1.18, 2.65, 0.90, 0.73, "#5c483b"),
  box(0.26, 0.94, -1.18, 2.76, 0.10, 0.85, counter),
  box(0.26, 0.36, -0.80, 2.42, 0.035, 0.028, rust),
  box(0.70, 1.03, -1.15, 0.32, 0.08, 0.27, graphite),
  box(0.70, 1.17, -1.24, 0.33, 0.22, 0.06, "#515b55"),
  box(-0.41, 1.07, -1.17, 0.44, 0.17, 0.28, sand),
  ...[-0.03, 1.45].flatMap((x) => [
    box(x, 0.39, 0.12, 0.041, 0.78, 0.044, metal),
    box(x, 0.39, 1.41, 0.041, 0.78, 0.044, metal),
    box(x, 0.65, 0.77, 0.038, 0.035, 1.25, "#886554"),
  ]),
];

export const storeFixtures = [entrance, browse, product, cart, checkout] as const;

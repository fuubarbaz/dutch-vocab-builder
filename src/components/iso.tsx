import React from 'react';
import { G, Polygon, Circle, Ellipse, Polyline, Path } from 'react-native-svg';

// Isometric drawing. Room coordinates: x runs down to the right, y down to the left, z up.

export const UNIT = 20;
export const SIZE = 10;
export const WALL = 5.5;

export type P = [number, number, number];

export const project = ([x, y, z]: P) =>
  `${(x - y) * 0.866 * UNIT},${((x + y) * 0.5 - z) * UNIT}`;
export const sx = (x: number, y: number) => (x - y) * 0.866 * UNIT;
export const sy = (x: number, y: number, z: number) => ((x + y) * 0.5 - z) * UNIT;

export function Face({ points, fill }: { points: P[]; fill: string }) {
  return <Polygon points={points.map(project).join(' ')} fill={fill} stroke="#00000033" strokeWidth={0.6} />;
}

/** A box with its three visible faces shaded from one colour. */
export function Box({ x, y, z = 0, w, d, h, color }: {
  x: number; y: number; z?: number; w: number; d: number; h: number; color: string;
}) {
  const [X2, Y2, Z2] = [x + w, y + d, z + h];
  const top: P[] = [[x, y, Z2], [X2, y, Z2], [X2, Y2, Z2], [x, Y2, Z2]];
  const front: P[] = [[x, Y2, z], [X2, Y2, z], [X2, Y2, Z2], [x, Y2, Z2]];
  const side: P[] = [[X2, y, z], [X2, Y2, z], [X2, Y2, Z2], [X2, y, Z2]];
  return (
    <G>
      {z === 0 && <Polygon points={([[x, y, 0], [X2 + 0.35, y, 0], [X2 + 0.35, Y2 + 0.35, 0], [x, Y2 + 0.35, 0]] as P[]).map(project).join(' ')} fill="#0000001c" />}
      <Face points={front} fill={shade(color, -18)} />
      <Face points={side} fill={shade(color, -36)} />
      <Face points={top} fill={color} />
      <Polyline points={[[x, Y2, Z2], [X2, Y2, Z2], [X2, y, Z2]].map(p => project(p as P)).join(' ')} fill="none" stroke="#ffffff66" strokeWidth={1.2} />
    </G>
  );
}

export function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, v + amount));
  return `rgb(${clamp(n >> 16)},${clamp((n >> 8) & 255)},${clamp(n & 255)})`;
}

/** Flat shape on the back-right wall (y = 0). */
export const onRightWall = (x1: number, x2: number, z1: number, z2: number): P[] =>
  [[x1, 0, z1], [x2, 0, z1], [x2, 0, z2], [x1, 0, z2]];
/** Flat shape on the back-left wall (x = 0). */
export const onLeftWall = (y1: number, y2: number, z1: number, z2: number): P[] =>
  [[0, y1, z1], [0, y2, z1], [0, y2, z2], [0, y1, z2]];

export type BoxSpec = [x: number, y: number, z: number, w: number, d: number, h: number, color: string];
export const boxes = (...list: BoxSpec[]) => (
  <>{list.map(([x, y, z, w, d, h, color], i) => <Box key={i} x={x} y={y} z={z} w={w} d={d} h={h} color={color} />)}</>
);

export const dot = (x: number, y: number, z: number, r: number, fill: string) =>
  <Circle cx={sx(x, y)} cy={sy(x, y, z)} r={r} fill={fill} />;

export const line = (points: P[], color: string, width = 2.5) => (
  <Polyline points={points.map(project).join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
);

export const windowOnLeft = (y1: number, y2: number, z1: number, z2: number) => {
  const mid = (y1 + y2) / 2;
  return (
    <>
      <Face points={onLeftWall(y1, y2, z1, z2)} fill="#ffffff" />
      <Face points={onLeftWall(y1 + 0.2, mid - 0.1, z1 + 0.2, z2 - 0.2)} fill="#a5d8ff" />
      <Face points={onLeftWall(mid + 0.1, y2 - 0.2, z1 + 0.2, z2 - 0.2)} fill="#a5d8ff" />
    </>
  );
};

export const wallClock = (x: number, z: number) => (
  <>
    <Circle cx={sx(x, 0)} cy={sy(x, 0, z)} r={12} fill="#fff" stroke="#37474f" strokeWidth={2.5} />
    {line([[x, 0, z + 0.4], [x, 0, z], [x + 0.35, 0, z]], '#37474f', 2)}
  </>
);

export const chair = (x: number, y: number, color: string) => boxes(
  [x, y, 0, 0.15, 0.15, 0.8, '#455a64'], [x + 0.85, y, 0, 0.15, 0.15, 0.8, '#455a64'],
  [x, y + 0.85, 0, 0.15, 0.15, 0.8, '#455a64'], [x + 0.85, y + 0.85, 0, 0.15, 0.15, 0.8, '#455a64'],
  [x, y, 0.8, 1, 1, 0.2, color], [x, y, 1, 0.2, 1, 1.2, color],
);

// Leaf direction from the top of the pot: [sideways, height, width].
const LEAVES: [number, number, number][] = [
  [-4, -46, 9], [12, -40, 9], [-19, -32, 10], [22, -27, 10], [3, -30, 11],
  [-24, -14, 9], [25, -10, 9], [-11, -18, 10], [13, -15, 10],
];

/** A potted leafy plant standing on (x, y, z). */
export const pottedPlant = (x: number, y: number, z = 0, scale = 1) => (
  <G transform={`translate(${sx(x, y)}, ${sy(x, y, z)}) scale(${scale})`}>
    <Path d="M -14 -20 L 14 -20 L 10 0 Q 0 5 -10 0 Z" fill="#c1653a" stroke="#7a3b1e" strokeWidth={0.8} />
    <Ellipse cx={0} cy={-20} rx={15} ry={5} fill="#d9784a" stroke="#7a3b1e" strokeWidth={0.8} />
    <Ellipse cx={0} cy={-20} rx={12} ry={3.5} fill="#4e342e" />
    <G transform="translate(0, -20)">
      {LEAVES.map(([dx, dy, w], i) => {
        // Bulge each side of the leaf at right angles to its midrib.
        const len = Math.hypot(dx, dy);
        const [nx, ny] = [(-dy / len) * w, (dx / len) * w];
        const [bx, by] = [dx * 0.25, dy * 0.25];
        const [mx, my] = [dx * 0.65, dy * 0.65];
        const tip = `${dx},${dy}`;
        return (
          <G key={i}>
            <Path d={`M 0 0 Q ${bx},${by - 6} ${bx},${by}`} stroke="#33691e" strokeWidth={1.5} fill="none" />
            <Path
              d={`M ${bx},${by} Q ${mx + nx},${my + ny} ${tip} Q ${mx - nx},${my - ny} ${bx},${by} Z`}
              fill={i % 2 ? '#43a047' : '#2e7d32'} stroke="#1b5e20" strokeWidth={0.6}
            />
            <Path d={`M ${bx},${by} L ${tip}`} stroke="#a5d6a7" strokeWidth={0.7} fill="none" />
          </G>
        );
      })}
    </G>
  </G>
);

// Tableware, drawn upright in screen space so the shapes stay recognisable.
const at = (x: number, y: number, z: number) => `translate(${sx(x, y)}, ${sy(x, y, z)})`;

export const wineGlass = (x: number, y: number, z: number) => (
  <G transform={at(x, y, z)}>
    <Ellipse cx={0} cy={0} rx={8} ry={3} fill="#e1f5fe" stroke="#546e7a" strokeWidth={1} />
    <Path d="M 0 0 L 0 -14" stroke="#546e7a" strokeWidth={1.8} />
    <Path d="M -9 -34 C -11 -21 -6 -14 0 -14 C 6 -14 11 -21 9 -34 Z" fill="#e1f5fe" stroke="#546e7a" strokeWidth={1.2} />
    <Path d="M -9.4 -25 C -8 -18 -5 -15 0 -15 C 5 -15 8 -18 9.4 -25 Z" fill="#8e1b3a" />
    <Ellipse cx={0} cy={-34} rx={9} ry={2.5} fill="none" stroke="#546e7a" strokeWidth={1} />
  </G>
);

export const plate = (x: number, y: number, z: number) => (
  <G transform={at(x, y, z)}>
    <Ellipse cx={0} cy={0} rx={18} ry={10} fill="#ffffff" stroke="#546e7a" strokeWidth={1.2} />
    <Ellipse cx={0} cy={0} rx={11} ry={6} fill="#f5f5f5" stroke="#90a4ae" strokeWidth={0.8} />
  </G>
);

export const fork = (x: number, y: number, z: number) => (
  <G transform={`${at(x, y, z)} rotate(35)`}>
    <Path d="M -2 16 L -1.5 -2 Q -7 -4 -6 -16 L -4 -16 L -3.5 -7 L -2 -7 L -1.5 -16 L 1.5 -16 L 2 -7 L 3.5 -7 L 4 -16 L 6 -16 Q 7 -4 1.5 -2 L 2 16 Z"
      fill="#cfd8dc" stroke="#37474f" strokeWidth={0.9} />
  </G>
);

export const knife = (x: number, y: number, z: number) => (
  <G transform={`${at(x, y, z)} rotate(35)`}>
    <Path d="M -2 2 L -2 -18 Q 5 -14 3 2 Z" fill="#eceff1" stroke="#37474f" strokeWidth={0.9} />
    <Path d="M -2.5 2 L 3 2 L 2.5 17 L -2 17 Z" fill="#455a64" />
  </G>
);

/** Floor, walls, floorboards and skirting shared by every scene. */
export function Scenery({ floor }: { floor: string }) {
  const seam = (a: P, b: P) => <Polyline points={`${project(a)} ${project(b)}`} fill="none" stroke="#00000012" strokeWidth={1} />;
  return (
    <G>
      <Face points={[[0, 0, 0], [SIZE, 0, 0], [SIZE, SIZE, 0], [0, SIZE, 0]]} fill={floor} />
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
        <G key={i}>
          {seam([0, i, 0], [SIZE, i, 0])}
          {seam([(i * 3.7) % SIZE, i - 1, 0], [(i * 3.7) % SIZE, i, 0])}
        </G>
      ))}
      <Face points={onRightWall(0, SIZE, 0, WALL)} fill="#f3eee4" />
      <Face points={onLeftWall(0, SIZE, 0, WALL)} fill="#ddd5c7" />
      <Face points={onRightWall(0, SIZE, 0, 0.3)} fill="#ffffff" />
      <Face points={onLeftWall(0, SIZE, 0, 0.3)} fill="#eeeae2" />
    </G>
  );
}

export { Circle, Ellipse, G };

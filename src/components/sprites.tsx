import React from 'react';
import { G, Path, Circle, Ellipse, Rect } from 'react-native-svg';
import { sx, sy } from '@/components/iso';

// Hand-drawn objects in screen space. Each has its origin at the bottom centre
// and is placed on a room coordinate, so shapes stay recognisable at any spot.

const INK = '#37474f';

export const sprite = (x: number, y: number, z: number, children: React.ReactNode, scale = 1) => (
  <G transform={`translate(${sx(x, y)}, ${sy(x, y, z)}) scale(${scale})`}>{children}</G>
);

const shadow = (rx: number) => <Ellipse cx={0} cy={0} rx={rx} ry={rx * 0.35} fill="#00000022" />;

const path = (d: string, fill: string, width = 1, stroke = INK) =>
  <Path d={d} fill={fill} stroke={stroke} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />;

const stroke = (d: string, color: string, width = 2) =>
  <Path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;

const circle = (cx: number, cy: number, r: number, fill: string, width = 1) =>
  <Circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth={width} />;

const wheel = (cx: number, cy: number, r: number) => (
  <>
    <Circle cx={cx} cy={cy} r={r} fill="none" stroke="#212121" strokeWidth={3} />
    {stroke(`M ${cx - r} ${cy} L ${cx + r} ${cy} M ${cx} ${cy - r} L ${cx} ${cy + r} M ${cx - r * 0.7} ${cy - r * 0.7} L ${cx + r * 0.7} ${cy + r * 0.7} M ${cx + r * 0.7} ${cy - r * 0.7} L ${cx - r * 0.7} ${cy + r * 0.7}`, '#90a4ae', 0.7)}
    {circle(cx, cy, 2, '#cfd8dc', 0.8)}
  </>
);

export type Hat = 'chef' | 'cap' | 'none';

export const figure = (top: string, hair = '#5d4037', hat: Hat = 'none', legs = '#37474f') => (
  <>
    {shadow(15)}
    {path('M -9 -2 L -8 -30 L 8 -30 L 9 -2 L 3 -2 L 0 -22 L -3 -2 Z', legs, 0.8)}
    {path('M -11 0 Q -11 -5 -6 -5 L -2 -4 L -2 0 Z', '#212121')}
    {path('M 11 0 Q 11 -5 6 -5 L 2 -4 L 2 0 Z', '#212121')}
    {stroke('M -11 -50 Q -17 -40 -15 -29', top, 6)}
    {stroke('M 11 -50 Q 17 -40 15 -29', top, 6)}
    {circle(-15, -27, 3, '#f1c27d', 0.6)}
    {circle(15, -27, 3, '#f1c27d', 0.6)}
    {path('M -12 -28 L -11 -48 Q -10 -56 0 -56 Q 10 -56 11 -48 L 12 -28 Q 0 -24 -12 -28 Z', top)}
    <Rect x={-3} y={-60} width={6} height={6} fill="#e0ac69" />
    {circle(0, -68, 10, '#f1c27d', 0.8)}
    {path('M -10 -68 Q -12 -80 0 -80 Q 12 -80 10 -68 Q 7 -75 0 -73 Q -6 -71 -10 -68 Z', hair, 0.6)}
    <Circle cx={-3.5} cy={-67} r={1.2} fill={INK} />
    <Circle cx={3.5} cy={-67} r={1.2} fill={INK} />
    {stroke('M -3 -62.5 Q 0 -60.5 3 -62.5', '#8d4a3a', 1)}
    {hat === 'chef' && path('M -8 -76 L -9 -86 Q -14 -95 -4 -94 Q 0 -101 4 -94 Q 14 -95 9 -86 L 8 -76 Z', '#ffffff')}
    {hat === 'cap' && path('M -11 -74 Q -10 -84 0 -84 Q 10 -84 11 -74 L 15 -72 L -11 -72 Z', top)}
  </>
);

export const bicycle = (color: string) => (
  <>
    {shadow(30)}
    {wheel(-20, -15, 14)}
    {wheel(20, -15, 14)}
    {stroke('M -20 -15 L -5 -32 L 12 -32 L 0 -14 L -20 -15 M 0 -14 L -8 -38 M 20 -15 L 11 -40', color, 3)}
    {stroke('M -13 -38 L -3 -38', '#212121', 4)}
    {stroke('M 11 -40 L 10 -44 L 17 -45', '#212121', 3)}
    {circle(0, -14, 3.5, '#607d8b')}
  </>
);

export const car = (
  <>
    {shadow(48)}
    {path('M -46 -12 Q -46 -24 -34 -26 L -22 -42 Q -19 -46 -12 -46 L 14 -46 Q 20 -46 24 -41 L 34 -28 Q 46 -26 46 -18 L 46 -10 L -46 -10 Z', '#e53935', 1.2)}
    {path('M -18 -40 L -29 -27 L -2 -27 L -2 -42 L -14 -42 Z', '#b3e5fc')}
    {path('M 3 -42 L 3 -27 L 28 -27 L 20 -39 Q 18 -42 13 -42 Z', '#b3e5fc')}
    {stroke('M 0 -26 L 0 -12 M 6 -21 L 12 -21', '#7f1d1d', 1.5)}
    {circle(43, -19, 3, '#ffeb3b')}
    {circle(-26, -10, 10, '#212121')}
    {circle(-26, -10, 4, '#cfd8dc')}
    {circle(26, -10, 10, '#212121')}
    {circle(26, -10, 4, '#cfd8dc')}
  </>
);

export const tree = (
  <>
    {shadow(22)}
    {path('M -5 0 L -4 -34 L -14 -48 L -10 -50 L -1 -40 L 1 -54 L 5 -54 L 3 -38 L 12 -48 L 15 -45 L 5 -32 L 6 0 Z', '#795548')}
    {[[-18, -55, 16], [18, -56, 16], [0, -50, 17], [-10, -74, 18], [12, -74, 17], [0, -88, 15]].map(([cx, cy, r], i) =>
      <Circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#43a047' : '#388e3c'} />)}
    {[[-14, -78], [6, -90], [16, -62], [-20, -58], [2, -68]].map(([cx, cy], i) =>
      <Ellipse key={i} cx={cx} cy={cy} rx={5} ry={3} fill="#81c784" />)}
  </>
);

export const suitcase = (color: string) => (
  <>
    {shadow(18)}
    {stroke('M -6 -38 L -6 -50 L 6 -50 L 6 -38', INK, 3)}
    <Rect x={-15} y={-40} width={30} height={36} rx={5} fill={color} stroke={INK} strokeWidth={1.2} />
    {stroke('M -7 -36 L -7 -8 M 0 -36 L 0 -8 M 7 -36 L 7 -8', '#00000044', 2)}
    {circle(-9, -2, 3, '#212121')}
    {circle(9, -2, 3, '#212121')}
  </>
);

export const backpack = (color: string) => (
  <>
    {shadow(18)}
    {stroke('M -6 -36 Q 0 -48 6 -36', INK, 3)}
    {path('M -15 -2 L -15 -24 Q -14 -40 0 -40 Q 14 -40 15 -24 L 15 -2 Q 0 2 -15 -2 Z', color, 1.2)}
    <Rect x={-10} y={-20} width={20} height={15} rx={4} fill="#00000033" stroke={INK} strokeWidth={0.8} />
    {stroke('M -7 -15 L 7 -15 M -15 -26 Q 0 -32 15 -26', '#ffffffaa', 1.2)}
  </>
);

export const basket = (
  <>
    {shadow(20)}
    {stroke('M -14 -18 Q 0 -42 14 -18', INK, 3)}
    {path('M -20 -20 L 20 -20 L 15 0 L -15 0 Z', '#e53935', 1.2)}
    {stroke('M -10 -16 L -8 -4 M 0 -16 L 0 -4 M 10 -16 L 8 -4', '#7f1d1d', 2.5)}
    {stroke('M -21 -20 L 21 -20', '#b71c1c', 4)}
  </>
);

export const trolley = (
  <>
    {shadow(30)}
    {stroke('M -34 -50 L -24 -48 L -16 -16 L 22 -16', '#607d8b', 3)}
    {path('M -22 -42 L 30 -42 L 22 -20 L -17 -20 Z', '#eceff1', 1.5)}
    {stroke('M -12 -42 L -10 -20 M 0 -42 L 0 -20 M 12 -42 L 10 -20 M -20 -31 L 26 -31', '#78909c', 1)}
    {stroke('M -34 -50 L -40 -50', '#d32f2f', 5)}
    {circle(-14, -6, 5, '#212121')}
    {circle(20, -6, 5, '#212121')}
    {stroke('M -16 -16 L -14 -10 M 22 -16 L 20 -10', '#607d8b', 2)}
  </>
);

export const apple = (cx: number, cy: number) => (
  <G transform={`translate(${cx}, ${cy})`}>
    {path('M 0 -11 C -3 -14 -10 -12 -9 -5 C -8 2 -3 2 0 0 C 3 2 8 2 9 -5 C 10 -12 3 -14 0 -11 Z', '#e53935', 0.8)}
    {stroke('M 0 -11 Q 0 -15 2 -17', '#5d4037', 1.5)}
    {path('M 1 -15 Q 6 -19 8 -14 Q 4 -12 1 -15 Z', '#43a047', 0.5)}
    <Ellipse cx={-4} cy={-8} rx={2} ry={3} fill="#ffffff66" />
  </G>
);

export const bread = (
  <>
    {path('M -20 -2 Q -26 -20 -6 -21 L 12 -20 Q 27 -17 20 -2 Q 0 4 -20 -2 Z', '#d89b45', 1.2, '#8d5a22')}
    {stroke('M -11 -18 L -6 -9 M 0 -19 L 5 -10 M 11 -17 L 15 -10', '#f6d08b', 3)}
  </>
);

export const cheese = (
  <>
    {path('M -20 -4 L -20 -18 L 18 -30 L 20 -16 L 20 -8 L -2 2 Z', '#fbc02d', 1.2, '#b28704')}
    {path('M -20 -18 L -2 -12 L 18 -30 Z', '#ffe082', 1, '#b28704')}
    {[[-13, -8, 3], [2, -5, 2.5], [12, -14, 3.5], [-4, -2, 1.8]].map(([cx, cy, r], i) =>
      <Circle key={i} cx={cx} cy={cy} r={r} fill="#d99a00" />)}
  </>
);

export const milkCarton = (
  <>
    {path('M -9 0 L -9 -24 L 0 -34 L 9 -24 L 9 0 Z', '#ffffff', 1.2)}
    <Rect x={-9} y={-18} width={18} height={11} fill="#1e88e5" />
    {path('M -3 -31 L -3 -37 L 3 -37 L 3 -31 Z', '#1e88e5')}
    <Ellipse cx={0} cy={-12.5} rx={5} ry={3} fill="#ffffff" />
  </>
);

export const cup = (
  <>
    <Ellipse cx={0} cy={0} rx={15} ry={5} fill="#eceff1" stroke={INK} strokeWidth={1} />
    {stroke('M 8 -15 Q 18 -15 16 -9 Q 14 -4 7 -5', '#1e88e5', 3)}
    {path('M -10 -18 L -8 -3 Q 0 1 8 -3 L 10 -18 Z', '#42a5f5', 1.2)}
    <Ellipse cx={0} cy={-18} rx={10} ry={3.5} fill="#6d4c41" stroke={INK} strokeWidth={1} />
    {stroke('M -3 -23 Q -7 -28 -3 -33 M 4 -23 Q 0 -28 4 -33', '#90a4ae', 1.5)}
  </>
);

export const drinkingGlass = (
  <>
    {path('M -8 -24 L -6 0 Q 0 3 6 0 L 8 -24 Z', '#e1f5fecc', 1.2, '#546e7a')}
    {path('M -7 -15 L -5.5 -1 Q 0 2 5.5 -1 L 7 -15 Q 0 -12 -7 -15 Z', '#4fc3f7', 0.6, '#0277bd')}
    <Ellipse cx={0} cy={-24} rx={8} ry={2.5} fill="none" stroke="#546e7a" strokeWidth={1} />
  </>
);

export const kettle = (
  <>
    {stroke('M -8 -24 Q 0 -40 10 -22', INK, 4)}
    {path('M -12 -16 L -24 -24 L -22 -27 L -9 -22 Z', '#90a4ae')}
    {path('M -12 0 Q -15 -20 -8 -25 L 8 -25 Q 15 -20 12 0 Q 0 3 -12 0 Z', '#b0bec5', 1.2)}
    {circle(0, -27, 3, '#263238')}
    {stroke('M -6 -20 Q -9 -10 -7 -4', '#ffffff', 2)}
  </>
);

export const pan = (
  <>
    {stroke('M 14 -10 L 34 -17', '#212121', 5)}
    {path('M -16 -12 L -14 0 Q 0 6 14 0 L 16 -12 Z', '#c62828', 1.2)}
    <Ellipse cx={0} cy={-12} rx={16} ry={6} fill="#90a4ae" stroke={INK} strokeWidth={1.2} />
    <Ellipse cx={0} cy={-15} rx={14} ry={5} fill="#cfd8dc" stroke={INK} strokeWidth={1} />
    {circle(0, -19, 3, '#212121')}
  </>
);

export const tableLamp = (
  <>
    {shadow(14)}
    <Ellipse cx={0} cy={-2} rx={11} ry={4} fill="#455a64" />
    {stroke('M 0 -3 L 0 -56', '#455a64', 3.5)}
    {path('M -11 -76 L 11 -76 L 19 -52 Q 0 -46 -19 -52 Z', '#ffe082', 1.2)}
    <Ellipse cx={0} cy={-76} rx={11} ry={3} fill="#fff8e1" stroke={INK} strokeWidth={0.8} />
    {stroke('M -8 -72 L -13 -55', '#ffffff', 2)}
  </>
);

export const shoe = (color: string) => (
  <>
    {shadow(16)}
    {path('M -15 -3 L -14 -14 Q -8 -17 -4 -11 Q 3 -8 11 -7 Q 17 -5 16 -1 L -15 -1 Z', color, 1.2)}
    {stroke('M -15 -1 L 16 -1', '#eceff1', 3)}
    {stroke('M -4 -11 L -6 -7 M 0 -10 L -2 -6 M 4 -9 L 2 -5', '#ffffff', 1.2)}
  </>
);

export const slipper = (color: string) => (
  <>
    <Ellipse cx={0} cy={-3} rx={15} ry={7} fill={color} stroke={INK} strokeWidth={1.2} />
    {path('M -2 -9 Q 12 -15 15 -5 Q 8 -1 0 -2 Z', color, 1.2)}
    <Circle cx={8} cy={-8} r={4} fill="#ffffff" />
  </>
);

export const ballSprite = (kind: 'foot' | 'basket') => (
  <>
    {shadow(15)}
    {circle(0, -14, 14, kind === 'foot' ? '#ffffff' : '#ef6c00', 1.2)}
    {kind === 'foot' ? (
      <>
        {path('M 0 -20 L 6 -15 L 4 -9 L -4 -9 L -6 -15 Z', '#212121', 0.5)}
        {stroke('M 0 -20 L 0 -28 M 6 -15 L 13 -18 M 4 -9 L 9 -3 M -4 -9 L -9 -3 M -6 -15 L -13 -18', '#212121', 1)}
      </>
    ) : stroke('M -14 -14 L 14 -14 M 0 -28 L 0 0 M -10 -24 Q -2 -14 -10 -4 M 10 -24 Q 2 -14 10 -4', '#212121', 1.2)}
  </>
);

export const dumbbell = (
  <>
    {shadow(28)}
    {stroke('M -18 -10 L 18 -10', '#b0bec5', 5)}
    {[-24, -17, 17, 24].map((cx, i) => (
      <Ellipse key={i} cx={cx} cy={-11} rx={4.5} ry={Math.abs(cx) > 20 ? 9 : 13} fill="#263238" stroke="#90a4ae" strokeWidth={1} />
    ))}
  </>
);

export const wheelchair = (
  <>
    {shadow(28)}
    {stroke('M -16 -60 L -10 -56 L -8 -28 L 14 -28 L 20 -6 L 28 -6', '#455a64', 3.5)}
    <Rect x={-9} y={-54} width={7} height={24} rx={2} fill="#1565c0" />
    <Rect x={-9} y={-31} width={24} height={6} rx={2} fill="#1565c0" />
    {stroke('M -6 -40 L 13 -40 L 13 -30', '#455a64', 3)}
    {wheel(-6, -18, 18)}
    {circle(22, -5, 5, '#212121')}
  </>
);

export const crutch = (
  <>
    {shadow(9)}
    {stroke('M 0 0 L 0 -22 L -6 -36 L -6 -60 M 0 -22 L 6 -36 L 6 -60 M -6 -44 L 6 -44', '#90a4ae', 3)}
    {stroke('M -10 -62 L 10 -62', '#263238', 6)}
    {stroke('M 0 0 L 0 -5', '#212121', 6)}
  </>
);

export const aeroplane = (
  <>
    {path('M -40 2 Q -42 -8 -28 -8 L 26 -8 L 36 -24 L 43 -24 L 39 -4 Q 42 6 30 7 L -30 8 Q -38 8 -40 2 Z', '#ffffff', 1.2)}
    {path('M -8 2 L 16 24 L 24 24 L 12 2 Z', '#b0bec5')}
    {path('M -6 -8 L 10 -24 L 17 -24 L 10 -8 Z', '#b0bec5')}
    {path('M 34 -22 L 41 -22 L 39 -8 L 29 -8 Z', '#1e88e5', 0.8)}
    {[-22, -12, -2, 8, 18].map(cx => <Circle key={cx} cx={cx} cy={-2} r={2.5} fill="#4fc3f7" />)}
  </>
);

export const thermometer = (
  <>
    <G transform="rotate(35)">
      <Rect x={-5} y={-38} width={10} height={34} rx={5} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
      {circle(0, -2, 7, '#e53935', 1.2)}
      {stroke('M 0 -4 L 0 -26', '#e53935', 3)}
      {stroke('M 1 -32 L 5 -32 M 2 -26 L 5 -26 M 2 -20 L 5 -20 M 2 -14 L 5 -14', INK, 1)}
    </G>
  </>
);

export const plaster = (
  <G transform="translate(0, -8) rotate(-30)">
    <Rect x={-23} y={-8} width={46} height={16} rx={8} fill="#e8b88a" stroke="#a9744a" strokeWidth={1.2} />
    <Rect x={-8} y={-7} width={16} height={14} fill="#f7dcc0" stroke="#a9744a" strokeWidth={0.8} />
    {[-17, -13, 13, 17].map(cx => <React.Fragment key={cx}><Circle cx={cx} cy={-3} r={1} fill="#a9744a" /><Circle cx={cx} cy={3} r={1} fill="#a9744a" /></React.Fragment>)}
  </G>
);

/** An upright sheet: prescription, form or bill. */
export const paper = (heading: string) => (
  <G transform="rotate(-8)">
    {path('M -13 -36 L 7 -36 L 13 -30 L 13 0 L -13 0 Z', '#ffffff', 1.2)}
    <Rect x={-9} y={-32} width={13} height={4} fill={heading} />
    {stroke('M -9 -22 L 9 -22 M -9 -16 L 9 -16 M -9 -10 L 3 -10', '#90a4ae', 1.5)}
    {stroke('M -1 -5 Q 2 -9 4 -5 T 10 -5', '#1565c0', 1.2)}
  </G>
);

export const passport = (
  <G transform="rotate(-10)">
    <Rect x={-12} y={-32} width={24} height={32} rx={3} fill="#7b1f2b" stroke={INK} strokeWidth={1.2} />
    <Circle cx={0} cy={-19} r={6} fill="none" stroke="#ffd54f" strokeWidth={1.5} />
    {stroke('M -6 -19 L 6 -19 M 0 -25 L 0 -13 M -6 -6 L 6 -6', '#ffd54f', 1.2)}
  </G>
);

export const pencil = (
  <G transform="translate(0, -8) rotate(-35)">
    {path('M -22 -5 L 16 -5 L 26 0 L 16 5 L -22 5 Z', '#fdd835', 1.2)}
    {path('M 16 -5 L 26 0 L 16 5 Z', '#f1c27d', 0.8)}
    {path('M 23 -1.5 L 26 0 L 23 1.5 Z', '#212121', 0.5)}
    <Rect x={-28} y={-5} width={7} height={10} rx={2} fill="#f48fb1" stroke={INK} strokeWidth={1} />
  </G>
);

export const pen = (
  <G transform="translate(0, -8) rotate(-35)">
    <Rect x={-22} y={-4} width={36} height={8} rx={3} fill="#1565c0" stroke={INK} strokeWidth={1.2} />
    {path('M 14 -4 L 24 0 L 14 4 Z', '#cfd8dc', 1)}
    {stroke('M -20 -6 L -6 -6', '#cfd8dc', 2.5)}
  </G>
);

export const ruler = (
  <G transform="translate(0, -6) rotate(25)">
    <Rect x={-28} y={-6} width={56} height={12} fill="#ffca28" stroke="#8d6e00" strokeWidth={1.2} />
    {[-22, -16, -10, -4, 2, 8, 14, 20].map((cx, i) => <React.Fragment key={cx}>{stroke(`M ${cx} -6 L ${cx} ${i % 2 ? -2 : 1}`, INK, 1)}</React.Fragment>)}
  </G>
);

export const exerciseBook = (
  <G transform="rotate(-10)">
    <Rect x={-14} y={-32} width={28} height={32} rx={2} fill="#42a5f5" stroke={INK} strokeWidth={1.2} />
    <Rect x={-8} y={-26} width={16} height={9} fill="#ffffff" />
    {stroke('M -10 -31 L -10 -1', '#1565c0', 2)}
  </G>
);

export const bathroomScales = (
  <>
    {path('M -22 -6 Q -22 -18 0 -18 Q 22 -18 22 -6 Q 22 4 0 4 Q -22 4 -22 -6 Z', '#eceff1', 1.5)}
    {circle(0, -11, 6, '#ffffff', 1)}
    {stroke('M 0 -11 L 3 -15', '#e53935', 1.5)}
    <Ellipse cx={-10} cy={-2} rx={5} ry={2.5} fill="#90a4ae" />
    <Ellipse cx={10} cy={-2} rx={5} ry={2.5} fill="#90a4ae" />
  </>
);

export const medicineBottle = (
  <>
    <Rect x={-9} y={-24} width={18} height={24} rx={3} fill="#fb8c00" stroke={INK} strokeWidth={1.2} />
    <Rect x={-7} y={-31} width={14} height={7} rx={1} fill="#ffffff" stroke={INK} strokeWidth={1} />
    <Rect x={-9} y={-18} width={18} height={11} fill="#ffffff" />
    {stroke('M 0 -16 L 0 -9 M -3.5 -12.5 L 3.5 -12.5', '#e53935', 2.5)}
  </>
);

export const waterBottle = (
  <>
    {shadow(10)}
    {path('M -9 0 L -9 -28 Q -9 -34 -4 -36 L 4 -36 Q 9 -34 9 -28 L 9 0 Q 0 3 -9 0 Z', '#26c6da', 1.2)}
    <Rect x={-5} y={-43} width={10} height={7} rx={2} fill="#263238" />
    <Rect x={-9} y={-22} width={18} height={10} fill="#ffffffcc" />
  </>
);

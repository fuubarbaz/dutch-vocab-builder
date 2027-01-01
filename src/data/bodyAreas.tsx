import React from 'react';
import { Path, Circle, Ellipse, Rect } from 'react-native-svg';
import { Area, item } from '@/data/placeTypes';

// Front-facing figures, drawn straight into the scene's coordinates
// (roughly -175…175 wide and -112…198 tall), without a room around them.

const INK = '#5d4037';
const SKIN = '#f1c27d';

const shape = (d: string, fill: string) =>
  <Path d={d} fill={fill} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />;
const line = (d: string, color = INK, width = 2) =>
  <Path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />;
const oval = (cx: number, cy: number, rx: number, ry: number, fill: string) =>
  <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} stroke={INK} strokeWidth={1.2} />;

/** Draws a shape and its mirror image. */
const both = (draw: (side: 1 | -1) => React.ReactNode) => <>{draw(-1)}{draw(1)}</>;

export const BODY_AREAS: Area[] = [
  {
    id: 'body', title: 'Body', dutch: 'het lichaam', floor: '#ffffff', plain: true,
    items: [
      item('het been', 'leg', both(s => shape(`M ${s * 3} 72 L ${s * 30} 72 L ${s * 25} 178 L ${s * 9} 178 Z`, SKIN))),
      item('de voet', 'foot', both(s => shape(`M ${s * 9} 176 L ${s * 25} 176 Q ${s * 46} 182 ${s * 44} 194 L ${s * 8} 194 Z`, SKIN))),
      item('de knie', 'knee', both(s => <>
        <Ellipse cx={s * 17} cy={130} rx={10} ry={11} fill="#ecb66f" />
        {line(`M ${s * 11} 127 Q ${s * 17} 121 ${s * 23} 127`, '#b9803f', 1.5)}
      </>)),
      item('de arm', 'arm', both(s => shape(`M ${s * 30} -40 L ${s * 46} -34 L ${s * 74} 56 L ${s * 60} 61 Z`, SKIN))),
      item('de hand', 'hand', both(s => oval(s * 70, 70, 11, 13, SKIN))),
      item('de vinger', 'finger', both(s => <>
        {[-7, -2, 3, 8].map(d => <React.Fragment key={d}>{line(`M ${s * (70 + d)} 80 L ${s * (72 + d * 1.3)} 97`, INK, 5.5)}{line(`M ${s * (70 + d)} 80 L ${s * (72 + d * 1.3)} 97`, SKIN, 3.5)}</React.Fragment>)}
      </>)),
      item('de elleboog', 'elbow', both(s => <>
        <Circle cx={s * 52} cy={10} r={8.5} fill="#ecb66f" />
        {line(`M ${s * 47} 8 Q ${s * 52} 13 ${s * 57} 7`, '#b9803f', 1.5)}
      </>)),
      item('de nek', 'neck', <Rect x={-9} y={-60} width={18} height={18} fill={SKIN} stroke={INK} strokeWidth={1.2} />),
      item('de borst', 'chest', shape('M -32 -46 Q 0 -38 32 -46 L 28 8 L -28 8 Z', '#42a5f5')),
      item('de buik', 'belly', <>
        {shape('M -28 8 L 28 8 L 31 52 L -31 52 Z', '#90caf9')}
        <Circle cx={0} cy={34} r={2.5} fill={INK} />
      </>),
      item('de heup', 'hip', shape('M -31 52 L 31 52 L 33 84 L 3 84 L 0 72 L -3 84 L -33 84 Z', '#37474f')),
      item('de schouder', 'shoulder', both(s => shape(
        `M ${s * 24} -46 Q ${s * 46} -46 ${s * 51} -22 L ${s * 38} -16 L ${s * 30} -30 Z`, '#1e88e5',
      ))),
      item('het hoofd', 'head', <>
        {oval(0, -80, 23, 26, SKIN)}
        <Circle cx={-8} cy={-82} r={2.2} fill={INK} />
        <Circle cx={8} cy={-82} r={2.2} fill={INK} />
        {line('M -7 -68 Q 0 -63 7 -68')}
      </>),
      item('het haar', 'hair', shape('M -25 -80 Q -30 -112 0 -110 Q 30 -112 25 -80 Q 18 -98 4 -94 Q -14 -90 -25 -80 Z', '#5d4037')),
    ],
  },
  {
    id: 'face', title: 'Face', dutch: 'het gezicht', floor: '#ffffff', plain: true,
    items: [
      item('de nek', 'neck', <Rect x={-30} y={130} width={60} height={55} fill="#e8b06a" stroke={INK} strokeWidth={1.2} />),
      item('het oor', 'ear', both(s => <>
        {oval(s * 100, 42, 20, 28, SKIN)}
        {line(`M ${s * 100} 28 Q ${s * 113} 42 ${s * 100} 56`)}
      </>)),
      item('de wang', 'cheek', <>
        {shape('M -96 30 Q -100 -75 0 -78 Q 100 -75 96 30 Q 92 150 0 158 Q -92 150 -96 30 Z', SKIN)}
        {both(s => <Circle cx={s * 58} cy={78} r={20} fill="#ef9a9a" />)}
      </>),
      item('het voorhoofd', 'forehead', <Ellipse cx={0} cy={-30} rx={62} ry={22} fill="#f5cc8f" />),
      item('het haar', 'hair', shape('M -104 26 Q -122 -112 0 -108 Q 122 -112 104 26 Q 92 -40 45 -55 Q -20 -40 -70 -50 Q -94 -20 -104 26 Z', '#5d4037')),
      item('de wenkbrauw', 'eyebrow', both(s => line(`M ${s * 18} 0 Q ${s * 40} -13 ${s * 64} 0`, '#4e342e', 8))),
      item('het oog', 'eye', both(s => <>
        {oval(s * 40, 24, 22, 14, '#ffffff')}
        <Circle cx={s * 40} cy={24} r={10} fill="#6d4c41" />
        <Circle cx={s * 40} cy={24} r={4.5} fill="#212121" />
        <Circle cx={s * 40 + 4} cy={20} r={2.5} fill="#ffffff" />
      </>)),
      item('de neus', 'nose', shape('M -6 26 Q -8 60 -20 74 Q -16 90 0 84 Q 16 90 20 74 Q 8 60 6 26 Z', '#e8b06a')),
      item('de mond', 'mouth', <>
        {shape('M -42 104 Q -20 96 0 103 Q 20 96 42 104 Q 24 132 0 132 Q -24 132 -42 104 Z', '#c62828')}
        {shape('M -30 106 Q 0 112 30 106 Q 16 117 0 117 Q -16 117 -30 106 Z', '#ffffff')}
      </>),
      item('de kin', 'chin', <Ellipse cx={0} cy={147} rx={28} ry={10} fill="#e8b06a" />),
    ],
  },
];

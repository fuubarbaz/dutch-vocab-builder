import React from 'react';

import {
  Box, Face, P, BoxSpec, sx, sy, boxes, dot, line, windowOnLeft, wallClock,
  onLeftWall, onRightWall, pottedPlant, Circle, Ellipse, G,
} from '@/components/iso';
import { Area, item } from '@/data/placeTypes';

const bikeWheel = (x: number) =>
  <Ellipse cx={sx(x, 1.2)} cy={sy(x, 1.2, 0.9)} rx={15} ry={18} fill="none" stroke="#263238" strokeWidth={3} />;

export const HOME_ROOMS: Area[] = [
  {
    id: 'living', title: 'Living room', dutch: 'de woonkamer', floor: '#e8d3b0',
    items: [
      item('het raam', 'window', windowOnLeft(6.2, 9.6, 1.9, 5)),
      item('de vensterbank', 'windowsill', <>
        {boxes([0, 6.2, 1.7, 0.6, 3.4, 0.2, '#eceff1'])}
        {pottedPlant(0.3, 7.2, 1.9, 0.5)}
        {pottedPlant(0.3, 8.7, 1.9, 0.5)}
      </>),
      item('de verwarming', 'radiator', boxes(
        ...[0, 1, 2, 3, 4, 5, 6].map((i): BoxSpec => [0, 6.5 + i * 0.4, 0.2, 0.3, 0.28, 1.2, '#fafafa']),
      )),
      item('het schilderij', 'painting', <>
        <Face points={onLeftWall(2.8, 4.8, 2.5, 4.3)} fill="#8d6e63" />
        <Face points={onLeftWall(3, 4.6, 2.7, 4.1)} fill="#ffd54f" />
        <Face points={[[0, 3.1, 2.7], [0, 4.5, 2.7], [0, 3.8, 3.7]]} fill="#66bb6a" />
      </>),
      item('de klok', 'clock', wallClock(6.8, 4)),
      item('de deur', 'door', <>
        <Face points={onRightWall(7.8, 9.6, 0, 4.4)} fill="#a1662f" />
        <Face points={onRightWall(8.1, 9.3, 2.4, 4)} fill="#b3e5fc" />
        {dot(8.2, 0, 2, 3, '#ffd54f')}
      </>),
      item('de boekenkast', 'bookcase', <>
        {boxes([0.3, 0.2, 0, 2, 0.9, 3.8, '#bc8f5f'])}
        {[0.9, 1.9, 2.9].map(z => (
          <G key={z}>
            <Face points={[[0.45, 1.1, z - 0.6], [2.15, 1.1, z - 0.6], [2.15, 1.1, z + 0.2], [0.45, 1.1, z + 0.2]]} fill="#6d4c2f" />
            {line([[0.7, 1.1, z - 0.5], [0.7, 1.1, z]], '#ef5350', 5)}
            {line([[1.05, 1.1, z - 0.5], [1.05, 1.1, z - 0.1]], '#42a5f5', 5)}
            {line([[1.4, 1.1, z - 0.5], [1.4, 1.1, z + 0.05]], '#ffca28', 5)}
          </G>
        ))}
      </>),
      item('de televisie', 'television', <>
        {boxes([3.4, 0.2, 0, 2.8, 1, 0.8, '#cfa676'], [3.7, 0.5, 0.8, 2.2, 0.25, 1.6, '#37474f'])}
        <Face points={[[3.85, 0.75, 0.95], [5.75, 0.75, 0.95], [5.75, 0.75, 2.25], [3.85, 0.75, 2.25]]} fill="#4fc3f7" />
      </>),
      item('de lamp', 'lamp', boxes(
        [0.5, 1.4, 0, 0.6, 0.6, 0.1, '#455a64'], [0.75, 1.65, 0, 0.1, 0.1, 2.5, '#455a64'], [0.4, 1.3, 2.5, 0.8, 0.8, 0.8, '#ffe082'],
      )),
      item('het vloerkleed', 'rug', <>
        <Face points={[[2.6, 2.6, 0], [7, 2.6, 0], [7, 6.4, 0], [2.6, 6.4, 0]]} fill="#ef9a9a" />
        <Face points={[[3, 3, 0], [6.6, 3, 0], [6.6, 6, 0], [3, 6, 0]]} fill="#e57373" />
      </>),
      item('de bank', 'sofa', boxes(
        [0.2, 2.4, 0, 0.5, 3.2, 1.9, '#5c6bc0'], [0.7, 2.4, 0, 1.2, 0.4, 1.3, '#5c6bc0'],
        [0.7, 2.8, 0, 1.2, 2.4, 0.8, '#7986cb'], [0.7, 5.2, 0, 1.2, 0.4, 1.3, '#5c6bc0'],
      )),
      item('de salontafel', 'coffee table', boxes(
        [3.7, 3.5, 0, 0.2, 0.2, 0.7, '#8d6e63'], [5.4, 3.5, 0, 0.2, 0.2, 0.7, '#8d6e63'],
        [3.7, 5, 0, 0.2, 0.2, 0.7, '#8d6e63'], [5.4, 5, 0, 0.2, 0.2, 0.7, '#8d6e63'],
        [3.6, 3.4, 0.7, 2.1, 1.9, 0.2, '#d7a86e'],
      )),
      item('het kopje', 'cup', <>
        {boxes([4.5, 4.1, 0.9, 0.45, 0.45, 0.55, '#ffffff'])}
        <Ellipse cx={sx(4.72, 4.32)} cy={sy(4.72, 4.32, 1.45)} rx={6} ry={3} fill="#6d4c41" />
      </>),
      item('de plant', 'plant', pottedPlant(8.8, 3, 0, 1.35)),
    ],
  },
  {
    id: 'kitchen', title: 'Kitchen', dutch: 'de keuken', floor: '#cfd8dc',
    items: [
      item('het raam', 'window', windowOnLeft(5.6, 8.8, 2, 4.4)),
      item('het keukenkastje', 'kitchen cupboard', boxes([0, 1.8, 3.2, 0.9, 1.5, 1.6, '#90a4ae'], [0, 3.4, 3.2, 0.9, 1.5, 1.6, '#90a4ae'])),
      item('de afzuigkap', 'extractor hood', boxes([3.4, 0, 3.4, 1.4, 1, 0.5, '#b0bec5'], [3.85, 0, 3.9, 0.5, 0.5, 1.4, '#b0bec5'])),
      item('het aanrecht', 'kitchen counter', boxes([0.3, 0.2, 0, 5, 1.3, 1.6, '#eceff1'], [0.3, 0.2, 1.6, 5, 1.4, 0.2, '#8d6e63'])),
      item('de oven', 'oven', <>
        <Face points={[[3.4, 1.5, 0.3], [4.8, 1.5, 0.3], [4.8, 1.5, 1.4], [3.4, 1.5, 1.4]]} fill="#37474f" />
        {line([[3.6, 1.5, 1.2], [4.6, 1.5, 1.2]], '#cfd8dc', 3)}
      </>),
      item('de gootsteen', 'sink', <>
        <Face points={[[1.2, 0.5, 1.82], [2.6, 0.5, 1.82], [2.6, 1.3, 1.82], [1.2, 1.3, 1.82]]} fill="#78909c" />
        {line([[1.9, 0.4, 1.8], [1.9, 0.4, 2.6], [1.9, 0.9, 2.5]], '#546e7a', 4)}
      </>),
      item('het fornuis', 'stove', <>
        <Face points={[[3.3, 0.35, 1.82], [4.9, 0.35, 1.82], [4.9, 1.45, 1.82], [3.3, 1.45, 1.82]]} fill="#263238" />
        <Ellipse cx={sx(4.5, 1)} cy={sy(4.5, 1, 1.84)} rx={7} ry={4} fill="none" stroke="#ff7043" strokeWidth={2} />
      </>),
      item('de pan', 'pan', <>
        {boxes([3.4, 0.5, 1.82, 0.7, 0.7, 0.5, '#ef5350'])}
        {line([[4.1, 0.85, 2.25], [4.8, 0.85, 2.25]], '#263238', 4)}
      </>),
      item('de waterkoker', 'kettle', <>
        {boxes([0.5, 0.5, 1.8, 0.5, 0.5, 0.8, '#42a5f5'])}
        {line([[0.6, 0.75, 2.6], [0.75, 0.75, 2.95], [0.95, 0.75, 2.6]], '#263238')}
      </>),
      item('de koelkast', 'fridge', <>
        {boxes([5.7, 0.2, 0, 1.4, 1.4, 3.8, '#eceff1'])}
        {line([[5.7, 1.6, 2.4], [7.1, 1.6, 2.4]], '#607d8b', 2)}
        {line([[6.8, 1.6, 2.7], [6.8, 1.6, 3.3]], '#607d8b', 3)}
      </>),
      item('de prullenbak', 'bin', boxes([8.4, 0.5, 0, 0.9, 0.9, 1.3, '#78909c'], [8.35, 0.45, 1.3, 1, 1, 0.15, '#546e7a'])),
      item('de stoel', 'chair', boxes(
        [2.7, 5.5, 0, 0.15, 0.15, 0.8, '#00897b'], [3.5, 5.5, 0, 0.15, 0.15, 0.8, '#00897b'],
        [2.7, 6.3, 0, 0.15, 0.15, 0.8, '#00897b'], [3.5, 6.3, 0, 0.15, 0.15, 0.8, '#00897b'],
        [2.7, 5.5, 0.8, 1, 1, 0.2, '#26a69a'], [2.7, 5.5, 1, 0.2, 1, 1.3, '#26a69a'],
      )),
      item('de eettafel', 'dining table', boxes(
        [4.2, 5, 0, 0.2, 0.2, 1.3, '#8d6e63'], [6.8, 5, 0, 0.2, 0.2, 1.3, '#8d6e63'],
        [4.2, 7, 0, 0.2, 0.2, 1.3, '#8d6e63'], [6.8, 7, 0, 0.2, 0.2, 1.3, '#8d6e63'],
        [4.1, 4.9, 1.3, 3, 2.4, 0.2, '#d7a86e'],
      )),
      item('het bord', 'plate', <>
        <Ellipse cx={sx(5, 6.1)} cy={sy(5, 6.1, 1.5)} rx={13} ry={7} fill="#fff" stroke="#90a4ae" />
        <Ellipse cx={sx(5, 6.1)} cy={sy(5, 6.1, 1.5)} rx={7} ry={4} fill="#eceff1" />
      </>),
      item('het glas', 'glass', boxes([6.2, 5.5, 1.5, 0.35, 0.35, 0.7, '#81d4fa'])),
    ],
  },
  {
    id: 'hall', title: 'Hallway', dutch: 'de hal', floor: '#bcaaa4',
    items: [
      item('de voordeur', 'front door', <>
        <Face points={onRightWall(7, 9.2, 0, 4.8)} fill="#1b5e20" />
        <Face points={onRightWall(7.5, 8.7, 3, 4.3)} fill="#b3e5fc" />
        <Face points={onRightWall(7.6, 8.6, 2, 2.3)} fill="#cfd8dc" />
        {dot(7.4, 0, 2.3, 3.5, '#ffd54f')}
      </>),
      item('de meterkast', 'meter cupboard', <>
        <Face points={onRightWall(5, 6.4, 0, 3.6)} fill="#d7ccc8" />
        {dot(6.1, 0, 1.9, 3, '#5d4037')}
      </>),
      item('de spiegel', 'mirror', <>
        <Face points={onLeftWall(7, 8.4, 1.6, 4.4)} fill="#8d6e63" />
        <Face points={onLeftWall(7.15, 8.25, 1.75, 4.25)} fill="#e1f5fe" />
      </>),
      // Dutch stairs: narrow and steep. Highest step first so lower ones overlap it.
      item('de trap', 'stairs', boxes(
        ...[7, 6, 5, 4, 3, 2, 1, 0].map((i): BoxSpec => [0.1, 5.8 - i * 0.65, 0, 1.8, 0.65, (i + 1) * 0.62, '#a1887f']),
      )),
      item('de kapstok', 'coat rack', <>
        <Face points={onRightWall(2.4, 4.6, 3.5, 3.8)} fill="#6d4c41" />
        {dot(2.7, 0.1, 3.4, 3, '#263238')}
        {dot(4.3, 0.1, 3.4, 3, '#263238')}
      </>),
      item('de jas', 'coat', <>
        <Face points={[[3.1, 0.15, 3.5], [3.9, 0.15, 3.5], [4.3, 0.15, 1.6], [2.7, 0.15, 1.6]]} fill="#f9a825" />
        {line([[3.5, 0.15, 3.4], [3.5, 0.15, 1.7]], '#795548', 2)}
      </>),
      item('de fiets', 'bicycle', <>
        {bikeWheel(2.6)}
        {bikeWheel(5.2)}
        {line([[2.6, 1.2, 0.9], [3.6, 1.2, 1.8], [4.6, 1.2, 1.8], [3.8, 1.2, 0.8], [2.6, 1.2, 0.9]], '#d32f2f', 3.5)}
        {line([[3.4, 1.2, 2.2], [3.8, 1.2, 0.8]], '#d32f2f', 3.5)}
        {line([[5.2, 1.2, 0.9], [4.5, 1.2, 2.4], [4.2, 1.2, 2.5]], '#d32f2f', 3.5)}
        {line([[3.1, 1.2, 2.2], [3.7, 1.2, 2.2]], '#263238', 5)}
      </>),
      item('de deurmat', 'doormat', <Face points={[[7, 0.3, 0], [9.2, 0.3, 0], [9.2, 1.8, 0], [7, 1.8, 0]]} fill="#6d4c41" />),
      item('de paraplu', 'umbrella', <>
        {boxes([9.1, 2.6, 0, 0.6, 0.6, 1, '#78909c'])}
        {line([[9.4, 2.9, 1], [9.4, 2.9, 2.6], [9.15, 2.9, 2.6]], '#1565c0', 4)}
      </>),
      item('de schoenen', 'shoes', boxes(
        [4, 6.5, 0, 1, 0.45, 0.35, '#5d4037'], [4, 7.2, 0, 1, 0.45, 0.35, '#5d4037'],
        [4, 6.5, 0.35, 0.45, 0.45, 0.25, '#5d4037'], [4, 7.2, 0.35, 0.45, 0.45, 0.25, '#5d4037'],
      )),
    ],
  },
  {
    id: 'bedroom', title: 'Bedroom', dutch: 'de slaapkamer', floor: '#e0c9a6',
    items: [
      item('het raam', 'window', windowOnLeft(6, 8.8, 2, 4.6)),
      item('het gordijn', 'curtain', <>
        <Face points={onLeftWall(5.2, 6, 0.8, 4.9)} fill="#7e57c2" />
        <Face points={onLeftWall(8.8, 9.6, 0.8, 4.9)} fill="#7e57c2" />
      </>),
      item('de spiegel', 'mirror', <>
        <Face points={onRightWall(8, 9.4, 0.6, 4.4)} fill="#8d6e63" />
        <Face points={onRightWall(8.15, 9.25, 0.75, 4.25)} fill="#e1f5fe" />
      </>),
      item('de kast', 'wardrobe', <>
        {boxes([5.4, 0.2, 0, 2.2, 1.3, 4, '#bc8f5f'])}
        {line([[6.5, 1.5, 0.2], [6.5, 1.5, 3.8]], '#6d4c2f', 2)}
      </>),
      item('het nachtkastje', 'bedside table', boxes([0.3, 0.6, 0, 1.2, 1.2, 1.1, '#a1887f'])),
      item('de wekker', 'alarm clock', <>
        {boxes([0.6, 0.9, 1.1, 0.4, 0.7, 0.5, '#e53935'])}
        {dot(1, 1.25, 1.35, 4, '#fff')}
      </>),
      item('het bed', 'bed', boxes(
        [0.2, 2.1, 0, 0.35, 3, 2, '#8d6e63'], [0.55, 2.1, 0, 4, 3, 0.8, '#fafafa'],
      )),
      item('het kussen', 'pillow', boxes([0.75, 2.6, 0.8, 0.9, 2, 0.35, '#ffffff'])),
      item('het dekbed', 'duvet', boxes([2, 2.1, 0.8, 2.55, 3, 0.25, '#ffb74d'])),
      item('de wasmand', 'laundry basket', boxes([7.8, 3.8, 0, 1.1, 1.1, 1.4, '#d7a86e'], [8, 4, 1.4, 0.7, 0.7, 0.2, '#90caf9'])),
      item('de pantoffels', 'slippers', boxes([2.2, 6, 0, 0.9, 0.4, 0.25, '#ec407a'], [2.2, 6.7, 0, 0.9, 0.4, 0.25, '#ec407a'])),
    ],
  },
];


import React from 'react';

import {
  Face, boxes, dot, line, windowOnLeft, wallClock, chair,
  onLeftWall, onRightWall, pottedPlant, wineGlass, plate, fork, knife, sx, sy, Circle, Ellipse,
} from '@/components/iso';
import * as art from '@/components/sprites';
import { sprite } from '@/components/sprites';
import { Place, Area, item } from '@/data/placeTypes';
import { HOME_ROOMS } from '@/data/homeRooms';
import { BODY_AREAS } from '@/data/bodyAreas';

const single = (id: string, title: string, dutch: string, floor: string, items: Area['items']): Place =>
  ({ id, title, dutch, areas: [{ id, title, dutch, floor, items }] });

const person = (x: number, y: number, top: string, hat: art.Hat = 'none', hair?: string) =>
  sprite(x + 0.3, y + 0.3, 0, art.figure(top, hair, hat));

export const PLACES: Place[] = [
  { id: 'home', title: 'Home', dutch: 'thuis', areas: HOME_ROOMS },

  { id: 'human', title: 'Human body', dutch: 'het lichaam', areas: BODY_AREAS },

  single('supermarket', 'Supermarket', 'de supermarkt', '#eceff1', [
    item('het schap', 'shelf', <>
      {boxes([0.2, 2, 0, 1, 4, 0.2, '#90a4ae'], [0.2, 2, 1.3, 1, 4, 0.2, '#90a4ae'], [0.2, 2, 2.6, 1, 4, 0.2, '#90a4ae'], [0.2, 2, 0, 0.15, 4, 3.4, '#b0bec5'])}
      {[2.4, 3.2, 4, 4.8, 5.4].map(y => <React.Fragment key={y}>{boxes([0.5, y, 1.5, 0.5, 0.45, 0.8, '#ffb300'], [0.5, y, 0.2, 0.5, 0.45, 0.9, '#8e24aa'])}</React.Fragment>)}
    </>),
    item('de koeling', 'chiller', <>
      {boxes([0.5, 0.2, 0, 3, 1.2, 3.6, '#b3e5fc'])}
      {line([[2, 1.4, 0.2], [2, 1.4, 3.4]], '#546e7a', 2)}
    </>),
    item('de melk', 'milk', <>{sprite(1.2, 1.6, 1.6, art.milkCarton)}{sprite(2, 1.6, 1.6, art.milkCarton)}</>),
    item('de statiegeldautomaat', 'bottle return machine', <>
      {boxes([7.8, 0.2, 0, 1.4, 1, 3, '#43a047'])}
      {dot(8.5, 1.2, 2, 7, '#1b1b1b')}
    </>),
    item('het brood', 'bread', <>{boxes([4.4, 0.2, 0, 2.6, 1.2, 1.5, '#bc8f5f'])}{sprite(5, 0.9, 1.5, art.bread)}{sprite(6.4, 0.9, 1.5, art.bread)}</>),
    item('de appel', 'apple', <>{boxes([3.4, 3.4, 0, 1.6, 1.6, 0.9, '#a1887f'])}{sprite(4.2, 4.2, 0.9, <>{art.apple(-9, -4)}{art.apple(9, -4)}{art.apple(0, -11)}{art.apple(0, 3)}</>)}</>),
    item('de kaas', 'cheese', <>{boxes([6, 3.2, 0, 1.4, 1.4, 0.9, '#a1887f'])}{sprite(6.7, 3.9, 0.9, art.cheese)}</>),
    item('de winkelwagen', 'shopping trolley', sprite(3.4, 7.6, 0, art.trolley, 1.1)),
    item('de kassamedewerker', 'cashier', person(6.6, 5.6, '#1e88e5')),
    item('de kassa', 'checkout', <>
      {boxes([7.6, 5.2, 0, 1.4, 3, 1.4, '#78909c'], [7.8, 5.6, 1.4, 0.9, 0.7, 0.8, '#37474f'])}
    </>),
    item('het mandje', 'basket', sprite(6.2, 8.7, 0, art.basket, 1.1)),
  ]),

  single('hospital', 'Hospital', 'het ziekenhuis', '#e0f2f1', [
    item('het raam', 'window', windowOnLeft(6, 9, 2.2, 4.6)),
    item('de EHBO-doos', 'first aid kit', <>
      <Face points={onRightWall(4.4, 5.8, 2.4, 3.8)} fill="#ffffff" />
      {line([[5.1, 0, 2.7], [5.1, 0, 3.5]], '#e53935', 6)}
      {line([[4.7, 0, 3.1], [5.5, 0, 3.1]], '#e53935', 6)}
    </>),
    item('het medicijn', 'medicine', <>{boxes([6.4, 0.2, 0, 1.6, 1, 2, '#eceff1'])}{sprite(6.8, 0.8, 2, art.medicineBottle)}{sprite(7.6, 0.8, 2, art.medicineBottle)}</>),
    item('de monitor', 'monitor', <>
      {boxes([0.3, 0.4, 0, 0.9, 0.9, 2, '#b0bec5'], [0.3, 0.3, 2, 1.4, 0.4, 1.1, '#263238'])}
      {line([[0.4, 0.7, 2.5], [0.7, 0.7, 2.5], [0.9, 0.7, 2.9], [1.1, 0.7, 2.2], [1.3, 0.7, 2.5], [1.6, 0.7, 2.5]], '#69f0ae', 2)}
    </>),
    item('het ziekenhuisbed', 'hospital bed', <>
      {boxes([0.5, 2, 0.6, 0.2, 2.4, 1.6, '#90a4ae'], [0.7, 2, 0.6, 3.6, 2.4, 0.5, '#ffffff'], [2, 2, 1.1, 2.3, 2.4, 0.15, '#80cbc4'])}
      {boxes([0.8, 2.2, 0, 0.2, 0.2, 0.6, '#546e7a'], [4, 4.1, 0, 0.2, 0.2, 0.6, '#546e7a'], [4, 2.2, 0, 0.2, 0.2, 0.6, '#546e7a'])}
    </>),
    item('het infuus', 'IV drip', <>
      {line([[1.2, 5, 0], [1.2, 5, 3.6]], '#546e7a', 3)}
      {boxes([1, 4.9, 2.8, 0.4, 0.2, 0.7, '#b3e5fc'])}
    </>),
    item('de dokter', 'doctor', <>{person(5.6, 2.6, '#ffffff')}{line([[5.75, 3.25, 2.6], [5.9, 3.25, 2], [6.1, 3.25, 2.6]], '#37474f', 2)}</>),
    item('de balie', 'reception desk', boxes([7.4, 4, 0, 1.4, 2.8, 1.6, '#4db6ac'], [7.3, 3.9, 1.6, 1.6, 3, 0.15, '#eceff1'])),
    item('de verpleegkundige', 'nurse', person(4.2, 6.4, '#42a5f5')),
    item('de rolstoel', 'wheelchair', sprite(2.8, 8, 0, art.wheelchair, 1.1)),
    item('de kruk', 'crutch', sprite(6.8, 7.8, 0, art.crutch, 1.1)),
  ]),

  single('gemeente', 'Town hall', 'de gemeente', '#d7ccc8', [
    item('de vlag', 'flag', <>
      {line([[0, 2.4, 2.6], [0, 2.4, 4.9]], '#5d4037', 3)}
      <Face points={onLeftWall(2.4, 4.2, 4.3, 4.8)} fill="#ae1c28" />
      <Face points={onLeftWall(2.4, 4.2, 3.8, 4.3)} fill="#ffffff" />
      <Face points={onLeftWall(2.4, 4.2, 3.3, 3.8)} fill="#21468b" />
    </>),
    item('de klok', 'clock', wallClock(8.4, 4.2)),
    item('het scherm', 'screen', <>
      <Face points={onRightWall(1.6, 4.6, 3, 4.6)} fill="#212121" />
      {line([[2, 0, 4.1], [4.2, 0, 4.1]], '#ffca28', 4)}
      {line([[2, 0, 3.5], [3.4, 0, 3.5]], '#ffca28', 4)}
    </>),
    item('de ambtenaar', 'civil servant', person(2.6, 0.4, '#6a1b9a')),
    item('het loket', 'service counter', boxes([1, 1.4, 0, 4.2, 1.2, 1.6, '#8d6e63'], [0.9, 1.3, 1.6, 4.4, 1.4, 0.15, '#eceff1'])),
    item('het pasfotohokje', 'photo booth', <>
      {boxes([7, 0.2, 0, 2, 1.8, 3.4, '#1565c0'])}
      <Face points={[[7.4, 2, 0.3], [8.6, 2, 0.3], [8.6, 2, 2.8], [7.4, 2, 2.8]]} fill="#ef6c00" />
    </>),
    item('het formulier', 'form', sprite(1.9, 2, 1.75, art.paper('#1565c0'), 0.9)),
    item('het paspoort', 'passport', sprite(4.1, 2, 1.75, art.passport, 0.9)),
    item('het nummerapparaat', 'ticket dispenser', <>
      {boxes([7.4, 4, 0, 0.5, 0.5, 1.6, '#546e7a'], [7.2, 3.8, 1.6, 0.9, 0.9, 0.9, '#e53935'])}
      {line([[7.65, 4.7, 1.9], [7.65, 4.9, 1.4]], '#ffffff', 5)}
    </>),
    item('de wachtbank', 'waiting bench', boxes(
      [0.3, 5.5, 0, 0.3, 3.6, 1.8, '#ef6c00'], [0.6, 5.5, 0, 1, 3.6, 0.8, '#fb8c00'],
    )),
    item('de pen', 'pen', <>{boxes([4.6, 5.6, 0, 1.2, 1.2, 1.2, '#a1887f'])}{sprite(5.2, 6.2, 1.2, art.pen)}</>),
    item('de plant', 'plant', pottedPlant(8.05, 7.85, 0, 1.25)),
  ]),

  single('station', 'Train station', 'het station', '#cfd8dc', [
    item('het vertrekbord', 'departure board', <>
      <Face points={onLeftWall(6, 9.4, 3, 4.8)} fill="#0d47a1" />
      {[4.4, 3.9, 3.4].map(z => <React.Fragment key={z}>{line([[0, 9.1, z], [0, 6.3, z]], '#ffd54f', 3)}</React.Fragment>)}
    </>),
    item('de klok', 'clock', wallClock(8.6, 4.4)),
    item('het spoor', 'track', <>
      <Face points={[[0, 0, 0.02], [10, 0, 0.02], [10, 2, 0.02], [0, 2, 0.02]]} fill="#8d6e63" />
      {line([[0, 0.5, 0.05], [10, 0.5, 0.05]], '#455a64', 3)}
      {line([[0, 1.5, 0.05], [10, 1.5, 0.05]], '#455a64', 3)}
    </>),
    item('de trein', 'train', <>
      {boxes([0.4, 0.4, 0.3, 6.6, 1.2, 2.4, '#ffc917'], [0.4, 0.4, 2.7, 6.6, 1.2, 0.3, '#0063d3'])}
      {[1, 2.4, 3.8, 5.2].map(x => <Face key={x} points={[[x, 1.6, 1.4], [x + 1, 1.6, 1.4], [x + 1, 1.6, 2.4], [x, 1.6, 2.4]]} fill="#0d47a1" />)}
    </>),
    item('de kaartautomaat', 'ticket machine', <>
      {boxes([0.3, 3, 0, 1, 1.4, 2.8, '#ffc917'])}
      <Face points={[[1.3, 3.2, 1.6], [1.3, 4.2, 1.6], [1.3, 4.2, 2.4], [1.3, 3.2, 2.4]]} fill="#0d47a1" />
    </>),
    item('het incheckpaaltje', 'check-in post', <>
      {boxes([3.4, 3.8, 0, 0.4, 0.4, 1.6, '#0063d3'], [3.3, 3.7, 1.6, 0.6, 0.6, 0.6, '#eceff1'])}
      {dot(3.6, 4.3, 1.9, 4, '#e53935')}
    </>),
    item('de conducteur', 'conductor', <>
      {person(6.2, 3.2, '#0d47a1', 'cap')}
    </>),
    item('het bankje', 'bench', boxes([0.3, 5.6, 0, 0.3, 3, 1.8, '#5d4037'], [0.6, 5.6, 0.6, 1, 3, 0.25, '#8d6e63'], [0.8, 5.8, 0, 0.2, 0.2, 0.6, '#455a64'], [0.8, 8.2, 0, 0.2, 0.2, 0.6, '#455a64'])),
    item('de koffer', 'suitcase', sprite(4.2, 6.8, 0, art.suitcase('#c62828'), 1.15)),
    item('de prullenbak', 'bin', boxes([8.4, 4.4, 0, 0.9, 0.9, 1.4, '#455a64'], [8.35, 4.35, 1.4, 1, 1, 0.15, '#263238'])),
    item('het fietsenrek', 'bike rack', <>
      {[5.4, 6.2, 7, 7.8].map(x => <React.Fragment key={x}>{line([[x, 8, 0], [x, 8, 1.2], [x, 9.2, 1.2], [x, 9.2, 0]], '#546e7a', 3)}</React.Fragment>)}
      {line([[5.4, 8, 1.2], [7.8, 8, 1.2]], '#546e7a', 3)}
    </>),
  ]),

  single('airport', 'Airport', 'het vliegveld', '#eceff1', [
    item('het raam', 'window', <>
      <Face points={onLeftWall(1.4, 7.4, 1.8, 5)} fill="#81d4fa" />
    </>),
    item('het vliegtuig', 'aeroplane', sprite(0, 4.4, 3.4, art.aeroplane)),
    item('het vertrekbord', 'departure board', <>
      <Face points={onRightWall(5.4, 9.2, 3.2, 5)} fill="#212121" />
      {[4.6, 4.1, 3.6].map(z => <React.Fragment key={z}>{line([[5.8, 0, z], [8.8, 0, z]], '#ffca28', 3)}</React.Fragment>)}
    </>),
    item('de incheckbalie', 'check-in desk', boxes([0.6, 0.4, 0, 3, 1.2, 1.6, '#3949ab'], [0.5, 0.3, 1.6, 3.2, 1.4, 0.15, '#eceff1'], [1.2, 0.5, 1.75, 0.9, 0.3, 0.7, '#263238'])),
    item('de veiligheidspoort', 'security gate', boxes([5, 1.6, 0, 0.4, 0.6, 3.4, '#90a4ae'], [6.8, 1.6, 0, 0.4, 0.6, 3.4, '#90a4ae'], [5, 1.6, 3.4, 2.2, 0.6, 0.4, '#607d8b'])),
    item('de bagageband', 'baggage belt', <>
      {boxes([7.4, 3.2, 0, 2, 5, 0.8, '#78909c'], [7.6, 3.4, 0.8, 1.6, 4.6, 0.15, '#37474f'], [7.9, 4, 0.95, 1, 1.2, 0.6, '#2e7d32'])}
    </>),
    item('de piloot', 'pilot', person(4.4, 3.8, '#1a237e', 'cap')),
    item('de stoel', 'seat', <>{chair(0.6, 7.6, '#5e35b1')}{chair(0.6, 8.8, '#5e35b1')}</>),
    item('de koffer', 'suitcase', sprite(3.6, 6.6, 0, art.suitcase('#ef6c00'), 1.15)),
    item('de bagagekar', 'luggage trolley', <>
      {boxes([5, 7, 0.4, 1.8, 1.1, 0.2, '#b0bec5'], [5.2, 7.2, 0.6, 1.1, 0.8, 0.8, '#6d4c41'])}
      {line([[6.8, 7.5, 0.5], [7, 7.5, 2]], '#455a64', 3)}
      {dot(5.2, 8.1, 0.2, 5, '#263238')}
      {dot(6.6, 8.1, 0.2, 5, '#263238')}
    </>),
    item('het paspoort', 'passport', <>{boxes([3, 8.4, 0, 1, 1, 1, '#a1887f'])}{sprite(3.5, 8.9, 1, art.passport)}</>),
  ]),

  single('sports', 'Sports hall', 'de sporthal', '#ffe0b2', [
    item('het kluisje', 'locker', <>
      {boxes([0.2, 1.2, 0, 1, 3, 3.2, '#1e88e5'])}
      {line([[1.2, 2.2, 0.2], [1.2, 2.2, 3]], '#0d47a1', 2)}
      {line([[1.2, 3.2, 0.2], [1.2, 3.2, 3]], '#0d47a1', 2)}
    </>),
    item('de basket', 'basketball hoop', <>
      <Face points={onLeftWall(6.2, 8.2, 3.4, 4.9)} fill="#ffffff" />
      <Ellipse cx={sx(0.6, 7.2)} cy={sy(0.6, 7.2, 3.6)} rx={14} ry={6} fill="none" stroke="#ef6c00" strokeWidth={3.5} />
    </>),
    item('het doel', 'goal', <>
      {[3.6, 4.4, 5.2, 6].map(x => <React.Fragment key={x}>{line([[x, 0.2, 0], [x, 0.2, 2.4]], '#b0bec5', 1)}</React.Fragment>)}
      {line([[2.8, 1, 0], [2.8, 1, 2.6], [6.8, 1, 2.6], [6.8, 1, 0]], '#d32f2f', 5)}
    </>),
    item('de scheidsrechter', 'referee', <>{person(7.6, 1.6, '#212121')}{dot(7.9, 2.3, 2.6, 3.5, '#ffca28')}</>),
    item('het net', 'net', <>
      {line([[2.4, 4.6, 0], [2.4, 4.6, 2.4]], '#455a64', 4)}
      {line([[7.6, 4.6, 0], [7.6, 4.6, 2.4]], '#455a64', 4)}
      <Face points={[[2.4, 4.6, 1.3], [7.6, 4.6, 1.3], [7.6, 4.6, 2.3], [2.4, 4.6, 2.3]]} fill="#ffffffcc" />
    </>),
    item('de bank', 'bench', boxes([0.4, 5, 0.6, 0.9, 3, 0.25, '#8d6e63'], [0.6, 5.2, 0, 0.5, 0.2, 0.6, '#455a64'], [0.6, 7.6, 0, 0.5, 0.2, 0.6, '#455a64'])),
    item('de bal', 'ball', sprite(4.4, 6.4, 0, art.ballSprite('foot'), 1.1)),
    item('de mat', 'mat', boxes([6, 6, 0, 2.6, 1.8, 0.25, '#43a047'])),
    item('de halter', 'dumbbell', sprite(8.4, 5, 0, art.dumbbell)),
    item('de bidon', 'water bottle', sprite(3.4, 8.4, 0, art.waterBottle)),
  ]),

  single('doctor', 'Doctor', 'de huisartsenpraktijk', '#e3f2fd', [
    item('het raam', 'window', windowOnLeft(6, 9, 2.2, 4.6)),
    item('de klok', 'clock', wallClock(8.6, 4.2)),
    item('de poster', 'poster', <>
      <Face points={onRightWall(5, 6.8, 2.2, 4.4)} fill="#ffffff" />
      {dot(5.9, 0, 3.7, 9, '#ef5350')}
      {line([[5.3, 0, 2.9], [6.5, 0, 2.9]], '#78909c', 2)}
    </>),
    item('de assistente', "doctor's assistant", person(1.8, 0.4, '#26a69a')),
    item('de balie', 'reception desk', boxes([0.6, 1.4, 0, 3.4, 1.1, 1.6, '#8d6e63'], [0.5, 1.3, 1.6, 3.6, 1.3, 0.15, '#eceff1'])),
    item('de afspraak', 'appointment', <>
      {boxes([2.9, 1.6, 1.75, 0.8, 0.7, 0.1, '#ffffff'])}
      {line([[3, 1.8, 1.87], [3.6, 1.8, 1.87]], '#e53935', 3)}
    </>),
    item('de huisarts', 'family doctor', <>
      {person(7, 1.8, '#ffffff')}
      {line([[7.15, 2.45, 2.5], [7.3, 2.45, 1.8], [7.5, 2.45, 2.5]], '#37474f', 2)}
    </>),
    item('de weegschaal', 'scales', sprite(9, 4.2, 0, art.bathroomScales)),
    item('de wachtkamerstoel', 'waiting room chair', <>{chair(0.6, 4.6, '#fb8c00')}{chair(0.6, 6, '#fb8c00')}</>),
    item('de thermometer', 'thermometer', <>{boxes([4.6, 4.6, 0, 1.4, 1.4, 1.1, '#b0bec5'])}{sprite(5.3, 5.3, 1.3, art.thermometer)}</>),
    item('het recept', 'prescription', <>{boxes([6.6, 6.2, 0, 1.2, 1.2, 1, '#a1887f'])}{sprite(7.2, 6.8, 1, art.paper('#43a047'))}</>),
    item('de pleister', 'plaster', <>{boxes([3.6, 7.4, 0, 1.2, 1.2, 0.9, '#cfd8dc'])}{sprite(4.2, 8, 0.9, art.plaster)}</>),
  ]),

  single('school', 'School', 'de school', '#ffecb3', [
    item('het schoolbord', 'blackboard', <>
      <Face points={onRightWall(1, 6, 2, 4.6)} fill="#2e7d32" />
      {line([[1.6, 0, 3.8], [3.6, 0, 3.8]], '#ffffff', 2)}
      {line([[1.6, 0, 3.1], [4.8, 0, 3.1]], '#ffffff', 2)}
    </>),
    item('de wereldkaart', 'world map', <>
      <Face points={onLeftWall(5.6, 9, 2.2, 4.6)} fill="#81d4fa" />
      {dot(0, 6.6, 3.8, 10, '#66bb6a')}
      {dot(0, 8, 3.1, 12, '#66bb6a')}
    </>),
    item('de leraar', 'teacher', person(6.8, 0.8, '#6a1b9a')),
    item('de boekenkast', 'bookcase', <>
      {boxes([0.2, 1.4, 0, 0.9, 2.4, 3, '#bc8f5f'])}
      {[1.8, 2.2, 2.6, 3, 3.4].map(y => <React.Fragment key={y}>{line([[1.1, y, 1.8], [1.1, y, 2.6]], '#1e88e5', 5)}</React.Fragment>)}
    </>),
    item('de prullenbak', 'bin', boxes([8.6, 1, 0, 0.8, 0.8, 1.1, '#78909c'])),
    item('het bureau', 'desk', boxes([3.6, 3.4, 0, 0.2, 1.2, 1.4, '#8d6e63'], [5.8, 3.4, 0, 0.2, 1.2, 1.4, '#8d6e63'], [3.5, 3.3, 1.4, 2.6, 1.5, 0.2, '#d7a86e'])),
    item('het schrift', 'exercise book', sprite(4.4, 4.1, 1.6, art.exerciseBook, 0.9)),
    item('de liniaal', 'ruler', sprite(5.5, 4, 1.6, art.ruler, 0.85)),
    item('de stoel', 'chair', chair(4.4, 5.4, '#00897b')),
    item('de leerling', 'pupil', person(7.4, 5, '#ef6c00')),
    item('de rugzak', 'backpack', sprite(2.7, 7.4, 0, art.backpack('#d81b60'), 1.2)),
    item('het potlood', 'pencil', <>{boxes([5.8, 7.6, 0, 1.4, 1.4, 0.9, '#a1887f'])}{sprite(6.5, 8.3, 0.9, art.pencil)}</>),
  ]),

  single('restaurant', 'Restaurant', 'het restaurant', '#d7ccc8', [
    item('het raam', 'window', windowOnLeft(6, 9.2, 2, 4.6)),
    item('de menukaart', 'menu', <>
      <Face points={onRightWall(5.4, 7.2, 2.2, 4.4)} fill="#263238" />
      {[3.9, 3.4, 2.9].map(z => <React.Fragment key={z}>{line([[5.7, 0, z], [6.9, 0, z]], '#ffffff', 2)}</React.Fragment>)}
    </>),
    item('de kok', 'cook', person(1.6, 0.3, '#ffffff', 'chef')),
    item('de bar', 'bar', boxes([0.4, 1.4, 0, 3.8, 1, 1.7, '#5d4037'], [0.3, 1.3, 1.7, 4, 1.2, 0.15, '#bc8f5f'])),
    item('de ober', 'waiter', <>{person(6.8, 2.4, '#212121')}{boxes([7.5, 2.9, 2, 0.8, 0.8, 0.1, '#b0bec5'])}</>),
    item('de stoel', 'chair', chair(2.4, 5, '#8d6e63')),
    item('de tafel', 'table', boxes([4.8, 5.2, 0, 0.5, 0.5, 1.3, '#5d4037'], [3.6, 4.2, 1.3, 2.9, 2.5, 0.2, '#ffffff'])),
    item('het bord', 'plate', plate(4.7, 5.4, 1.5)),
    item('de vork', 'fork', fork(4, 6.1, 1.5)),
    item('het mes', 'knife', knife(5.4, 4.6, 1.5)),
    item('het wijnglas', 'wine glass', wineGlass(5.9, 5.8, 1.5)),
    item('de rekening', 'bill', <>{boxes([7.4, 7, 0, 1.1, 1.1, 1, '#a1887f'])}{sprite(7.95, 7.55, 1, art.paper('#e53935'))}</>),
  ]),

  single('street', 'Street', 'de straat', '#bdbdbd', [
    item('het huis', 'house', <>
      <Face points={onRightWall(0.6, 4.4, 0, 4)} fill="#a1503a" />
      <Face points={onRightWall(1, 2, 1.8, 3.2)} fill="#b3e5fc" />
      <Face points={onRightWall(2.8, 3.8, 0, 2.4)} fill="#1b5e20" />
      <Face points={[[0.4, 0, 4], [4.6, 0, 4], [2.5, 0, 5.4]]} fill="#37474f" />
    </>),
    item('de boom', 'tree', sprite(8, 1, 0, art.tree)),
    item('het fietspad', 'bike path', <>
      <Face points={[[0, 2.6, 0.02], [10, 2.6, 0.02], [10, 4.4, 0.02], [0, 4.4, 0.02]]} fill="#b5523b" />
    </>),
    item('de lantaarnpaal', 'street lamp', <>
      {line([[0.8, 2, 0], [0.8, 2, 4.4]], '#37474f', 4)}
      {dot(0.8, 2, 4.6, 8, '#ffe082')}
    </>),
    item('de brievenbus', 'letterbox', boxes([5.6, 1.2, 0, 0.8, 0.8, 1.8, '#ff6d00'])),
    item('de fiets', 'bicycle', sprite(4.2, 3.5, 0, art.bicycle('#1565c0'), 1.15)),
    item('het zebrapad', 'zebra crossing', <>
      {[5, 6, 7, 8, 9].map(y => <Face key={y} points={[[5, y, 0.02], [8, y, 0.02], [8, y + 0.5, 0.02], [5, y + 0.5, 0.02]]} fill="#ffffff" />)}
    </>),
    item('het stoplicht', 'traffic light', <>
      {line([[9, 4.8, 0], [9, 4.8, 2.6]], '#37474f', 4)}
      {boxes([8.75, 4.6, 2.6, 0.5, 0.5, 1.5, '#263238'])}
      {dot(9, 5.1, 3.8, 3.5, '#e53935')}
      {dot(9, 5.1, 3.35, 3.5, '#ffb300')}
      {dot(9, 5.1, 2.9, 3.5, '#43a047')}
    </>),
    item('de auto', 'car', sprite(2.6, 7.2, 0, art.car)),
    item('de bushalte', 'bus stop', <>
      {line([[2.4, 9.2, 0], [2.4, 9.2, 2.6]], '#546e7a', 4)}
      {boxes([2.1, 9, 2.6, 0.7, 0.3, 0.8, '#fdd835'])}
    </>),
  ]),
];

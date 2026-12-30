// How your car looks. Everyone's cars are the same shape in different colours. The Premium car has its own shape,
// and its owner picks the paint, the light under it and the colour of its flames.
import { CARS } from './unlocks.js';

export const PAINTS = Object.freeze([
  { id: 'black', name: 'Matte black', color: '#1b1d24', matte: true },
  { id: 'white', name: 'Pearl white', color: '#e9ecf5' },
  { id: 'red', name: 'Racing red', color: '#e3121f' },
  { id: 'orange', name: 'Burnt orange', color: '#ff5a12' },
  { id: 'yellow', name: 'Yellow', color: '#ffc400' },
  { id: 'green', name: 'Acid green', color: '#7bd80a' },
  { id: 'blue', name: 'Electric blue', color: '#1257ff' },
  { id: 'purple', name: 'Purple', color: '#6a1fd0' },
]);
export const GLOWS = Object.freeze([
  { id: 'purple', name: 'Purple', color: '#7a3dff' },
  { id: 'blue', name: 'Ice blue', color: '#1ea7ff' },
  { id: 'green', name: 'Green', color: '#1fe07a' },
  { id: 'red', name: 'Red', color: '#ff1f3a' },
  { id: 'gold', name: 'Gold', color: '#ffae1a' },
  { id: 'white', name: 'White', color: '#cfd8ff' },
  { id: 'none', name: 'Off', color: null },
]);
export const FLAMES = Object.freeze([
  { id: 'orange', name: 'Orange', color: '#ff6a1a' },
  { id: 'blue', name: 'Blue', color: '#2a7dff' },
  { id: 'purple', name: 'Purple', color: '#b03dff' },
  { id: 'green', name: 'Green', color: '#2dff6a' },
  { id: 'red', name: 'Red', color: '#ff2038' },
]);
export const CHOICES = Object.freeze({ paint: PAINTS, glow: GLOWS, flame: FLAMES });
export const GARAGE = Object.freeze({ paint: 'black', glow: 'purple', flame: 'orange', engine: true });

/** A saved garage with anything unknown put back to how it started. */
export function readGarage(raw) {
  const g = { ...GARAGE };
  for (const k of Object.keys(CHOICES)) if (CHOICES[k].some((c) => c.id === raw?.[k])) g[k] = raw[k];
  if (typeof raw?.engine === 'boolean') g.engine = raw.engine;
  return g;
}

/** What the 3D road needs to draw a car: { shape, paint, matte, glow, flame }. */
export function lookOf(car, garage) {
  if (car !== 'supporter') return { shape: 'hatch', paint: (CARS.find((c) => c.id === car) || CARS[0]).color, matte: false, glow: null, flame: null };
  const g = readGarage(garage); const of = (k) => CHOICES[k].find((c) => c.id === g[k]);
  return { shape: 'super', paint: of('paint').color, matte: !!of('paint').matte, glow: of('glow').color, flame: of('flame').color };
}

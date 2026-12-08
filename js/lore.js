// What everything is supposed to do, and how strongly. The words are in js/lang/.
// Effects are written as compact strings: "V7 A4" = volatility 0.7, anger 0.4.

import { L } from './i18n.js';

// Drawn clockwise on the radar from the top.
export const MOODS = [...'MDPUELSFCXAV'].map((key, i) => ({ key, name: L.moods[key], group: i < 5 ? 'fate' : 'people' }));

// The side panel. An id that is a mood key is the same thing as that spike on the radar;
// the others are mixtures, spelled out in want.
const mixes = { sleep: 'F6 V5 X5 C3', said: 'C7 V4 A3', ignored: 'S7 L6 C4', work: 'D7 M6 X5' };
export const TROUBLES = ['X S F C sleep said', 'V A L ignored', 'M D P U E work'].map((ids, i) => ({ title: L.troubleGroups[i], items: ids.split(' ').map((id) => ({ id, label: L.troubles[id], want: mixes[id] })) }));

export function effects(str) {
  const v = new Array(MOODS.length).fill(0);
  for (const part of str.split(' ')) if (part) { const i = MOODS.findIndex((m) => m.key === part[0]); v[i] = Math.max(v[i], +part.slice(1) / 10); }
  return v;
}

export const BODY = {
  Sun: { color: '#ffd23f' },
  Moon: { color: '#fff3cf' },
  Mercury: { color: '#f7a8b8' },
  Venus: { color: '#8fd3c1' },
  Mars: { color: '#f0563f' },
  Jupiter: { color: '#f59a3c' },
  Saturn: { color: '#b9a27c' },
  Uranus: { color: '#7ccbe0' },
  Neptune: { color: '#7fa6e8' },
  Pluto: { color: '#c58ad1' },
  Chiron: { color: '#c9d46a' },
  'North Node': { color: '#e9e0cf' },
  Lilith: { color: '#d98aa0' },
};
for (const [b, x] of Object.entries(BODY)) x.name = L.bodies[b].name;

export const SIGN = [
  { el: 'fire', mode: 'cardinal', ruler: 'Mars', fx: 'A6 V5' },
  { el: 'earth', mode: 'fixed', ruler: 'Venus', fx: 'F4' },
  { el: 'air', mode: 'mutable', ruler: 'Mercury', fx: 'C5 X4 M2' },
  { el: 'water', mode: 'cardinal', ruler: 'Moon', fx: 'S5 L5 V3' },
  { el: 'fire', mode: 'fixed', ruler: 'Sun', fx: 'V4 A3 L2' },
  { el: 'earth', mode: 'mutable', ruler: 'Mercury', fx: 'X6 F3' },
  { el: 'air', mode: 'cardinal', ruler: 'Venus', fx: 'C4 L4' },
  { el: 'water', mode: 'fixed', ruler: 'Mars', fx: 'V5 X5 L5 S4' },
  { el: 'fire', mode: 'mutable', ruler: 'Jupiter', fx: 'V4 M4' },
  { el: 'earth', mode: 'cardinal', ruler: 'Saturn', fx: 'S6 F5' },
  { el: 'air', mode: 'fixed', ruler: 'Saturn', fx: 'V3 S4 C2' },
  { el: 'water', mode: 'mutable', ruler: 'Jupiter', fx: 'C6 F5 S4 L3' },
];

// Someone's own sign makes the sky personal. Count from it to where a thing is happening (their sign is 1) to get a house:
// the part of life it lands on. weight: tense angles hit harder, easy ones pass by. fx: the trouble it causes there.
export const HOUSES = [
  [1.35, 'V7 X6'], [0.95, 'P9'], [0.78, 'C7 D4'], [1.2, 'S7 L5'], [0.76, 'L8 V2'], [1.02, 'F7 M6'],
  [1.25, 'A8 L4'], [1.08, 'E8 P5'], [0.76, 'U7 C3'], [1.2, 'D8 X6'], [0.78, 'U4 S4 V3'], [1.08, 'F6 S5 C5'],
].map(([weight, f]) => ({ weight, fx: effects(f) }));
export const houseOf = (sign, me) => ((sign - me + 12) % 12) + 1;
// The first day of each sign, as month and day. It can be a day either side, depending on the year.
export const STARTS = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];

// Traditional dignities, by sign index.
export const DIGNITY = {
  Sun: { home: [4], exalt: 0, detriment: [10], fall: 6 },
  Moon: { home: [3], exalt: 1, detriment: [9], fall: 7 },
  Mercury: { home: [2, 5], exalt: 5, detriment: [8, 11], fall: 11 },
  Venus: { home: [1, 6], exalt: 11, detriment: [0, 7], fall: 5 },
  Mars: { home: [0, 7], exalt: 9, detriment: [1, 6], fall: 3 },
  Jupiter: { home: [8, 11], exalt: 3, detriment: [2, 5], fall: 9 },
  Saturn: { home: [9, 10], exalt: 6, detriment: [3, 4], fall: 0 },
};
export function dignity(body, s) {
  const d = DIGNITY[body];
  if (!d) return null;
  if (d.home.includes(s)) return 'domicile';
  if (d.exalt === s) return 'exaltation';
  if (d.detriment.includes(s)) return 'detriment';
  if (d.fall === s) return 'fall';
  return null;
}

// Retrogrades. w = weight mid-retrograde, station = weight on the day it turns.
export const RETRO = {
  Mercury: { w: 0.78, station: 0.94, days: 3, fx: 'D8 C9 M9 L4 X4' },
  Venus: { w: 0.66, station: 0.86, days: 5, fx: 'P8 E3 L9 S6 V4 C2' },
  Mars: { w: 0.64, station: 0.88, days: 6, fx: 'D6 A8 F8 V3 M3' },
  Jupiter: { w: 0.22, station: 0.5, days: 6, fx: 'P7 S3 C3 X2 F2' },
  Saturn: { w: 0.27, station: 0.63, days: 7, fx: 'D8 E4 S7 F6 X6' },
  Uranus: { w: 0.2, station: 0.56, days: 6, fx: 'U9 V8 M6 X4' },
  Neptune: { w: 0.21, station: 0.55, days: 7, fx: 'P5 D3 C8 F6 S4 L3' },
  Pluto: { w: 0.2, station: 0.54, days: 7, fx: 'E9 P3 X6 A4 V4 L3' },
  Chiron: { w: 0.17, station: 0.42, days: 6, fx: 'S7 X3 L4' },
};

// Hard aspects between each pair: weight, effects.
export const PAIRS = {
  'Sun Mercury': [0.2, 'C3 X2'],
  'Sun Venus': [0.14, 'L3'],
  'Sun Mars': [0.5, 'A8 V4 M2'],
  'Sun Jupiter': [0.22, 'V3 M2'],
  'Sun Saturn': [0.48, 'S7 F7 X4'],
  'Sun Uranus': [0.44, 'V8 X4 M4'],
  'Sun Neptune': [0.42, 'C7 F6 S4'],
  'Sun Pluto': [0.46, 'X6 A5 V4'],
  'Mercury Venus': [0.14, 'L3'],
  'Mercury Mars': [0.44, 'A7 C4 M4 X2'],
  'Mercury Jupiter': [0.22, 'C4 M2'],
  'Mercury Saturn': [0.4, 'S5 X5 C3 F3'],
  'Mercury Uranus': [0.43, 'X7 V6 M6 C3'],
  'Mercury Neptune': [0.42, 'C9 M4 F3'],
  'Mercury Pluto': [0.38, 'X6 C2 A3'],
  'Venus Mars': [0.38, 'L7 A4 V3'],
  'Venus Jupiter': [0.2, 'L3 F2'],
  'Venus Saturn': [0.46, 'S8 L6'],
  'Venus Uranus': [0.42, 'L6 V7'],
  'Venus Neptune': [0.4, 'L8 C5 S4'],
  'Venus Pluto': [0.45, 'L8 X5 A3 V3'],
  'Mars Jupiter': [0.36, 'A5 V4 M3'],
  'Mars Saturn': [0.55, 'A7 F7 S4 X2'],
  'Mars Uranus': [0.57, 'A7 V9 M8 X4'],
  'Mars Neptune': [0.46, 'F8 C6 A3 S2'],
  'Mars Pluto': [0.56, 'A9 X5 V5'],
  'Jupiter Saturn': [0.36, 'X4 S3 F3'],
  'Jupiter Uranus': [0.3, 'V6 M2'],
  'Jupiter Neptune': [0.3, 'C6 L2'],
  'Jupiter Pluto': [0.3, 'A3 X3 V3'],
  'Saturn Uranus': [0.4, 'X6 V6 M3'],
  'Saturn Neptune': [0.4, 'S6 C6 F5'],
  'Saturn Pluto': [0.42, 'X7 F5 S5'],
  'Uranus Neptune': [0.24, 'C4 V4'],
  'Uranus Pluto': [0.28, 'V6 A4 X3'],
  'Neptune Pluto': [0.2, 'C3 X3'],
};
export const MOON_PAIRS = {
  Sun: [0, ''], // this is the phase itself, scored separately
  Mercury: [0.24, 'C4 X3'],
  Venus: [0.2, 'L6'],
  Mars: [0.36, 'A8 V4'],
  Jupiter: [0.17, 'V3'],
  Saturn: [0.36, 'S8 F5'],
  Uranus: [0.35, 'V8 X5'],
  Neptune: [0.33, 'C7 F5 S4'],
  Pluto: [0.36, 'X6 L4 A3 V3'],
};

export const PHASES = [
  { w: 0.8, fx: 'E4 F8 S5 X4 C3' },
  { w: 0.44, fx: 'D5 A5 X5 V3' },
  { w: 0.95, fx: 'U5 E3 V10 X6 L5 F4 A4 S3' },
  { w: 0.42, fx: 'E8 F5 S4 A3' },
];

// What each planet does to events, as opposed to people. Aspects pick this up from both planets.
const FATE = { Mercury: 'D5', Venus: 'P6', Jupiter: 'P5', Saturn: 'D8 E3', Uranus: 'U9', Neptune: 'P4 D3', Pluto: 'E8 P3' };
for (const [pair, p] of Object.entries(PAIRS)) p[1] = [p[1], ...pair.split(' ').map((b) => FATE[b] || '')].join(' ');
for (const [b, p] of Object.entries(MOON_PAIRS)) p[1] = `${p[1]} ${FATE[b] || ''}`;

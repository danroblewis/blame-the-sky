// Zodiac and planet glyphs, drawn as strokes on a 24x24 grid. Unicode ones turn into emoji on phones.
const O = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
export const GLYPH = {
  Aries: 'M4.5 9.5C4 6 6 4 8 4s4 3 4 8v9M19.5 9.5C20 6 18 4 16 4s-4 3-4 8',
  Taurus: O(12, 15, 5.8) + 'M4.5 3c1 4 3.5 6.2 7.5 6.2S18.5 7 19.5 3',
  Gemini: 'M4.5 3.5c4.5 2.6 10.5 2.6 15 0M4.5 20.5c4.5-2.6 10.5-2.6 15 0M9 5.2v13.6M15 5.2v13.6',
  Cancer: O(7, 9.6, 2.6) + O(17, 14.4, 2.6) + 'M4.5 8.8C6 4.5 14 3.5 20 7M19.5 15.2C18 19.5 10 20.5 4 17',
  Leo: O(7, 14.5, 2.8) + 'M9.2 12.8C5.5 7 8 3 12.3 3s6.5 3.5 4.5 8.5-2.5 9.5 1 9.5c1.5 0 2.2-1 2.2-2.2',
  Virgo: 'M3 5c1.5 0 2.3 1 2.3 2.5V17M5.3 8c.7-2.8 4.5-3.5 4.5 0v9M9.8 8c.7-2.8 4.5-3.5 4.5 0v8.5c0 2.5 2 4 4.7 4.5M14.3 10c1.8-2.8 5.7-1.5 5.2 2-.5 3.3-3.5 6.5-7.5 8.8',
  Libra: 'M4 20h16M4 15.5h5.2C5.5 12 7 5.5 12 5.5s6.5 6.5 2.8 10H20',
  Scorpio: 'M3 5c1.5 0 2.3 1 2.3 2.5V17M5.3 8c.7-2.8 4.5-3.5 4.5 0v9M9.8 8c.7-2.8 4.5-3.5 4.5 0v8.5c0 2.2 2 3 5.7 2.5M17.5 16l3 3-3 2.8',
  Sagittarius: 'M4.5 19.5l15-15M11 4.5h8.5V13M7 10.5l6.5 6.5',
  Capricorn: 'M3 5c2.3 0 3.5 2 3.5 5v6M6.5 10c0-3.2 1.8-5 3.7-5s3.3 1.8 3.3 5v6c0 3.2-1.5 5-4 5' + O(16.8, 15, 3.3),
  Aquarius: 'M3 10.5l4-3.5 3 3.5L14 7l3 3.5L21 7M3 17l4-3.5 3 3.5 4-3.5 3 3.5 4-3.5',
  Pisces: 'M5.5 3c4.5 5 4.5 13 0 18M18.5 3c-4.5 5-4.5 13 0 18M4.5 12h15',
  Sun: O(12, 12, 8.5) + O(12, 12, 0.9),
  Moon: 'M16 3.5a8.8 8.8 0 1 0 0 17c-4-1.6-6-4.8-6-8.5s2-6.9 6-8.5z',
  Mercury: O(12, 10.8, 4.3) + 'M12 15.1V22.5M8.5 19h7M7.2 2.5c.4 2.5 2 4 4.8 4s4.4-1.5 4.8-4',
  Venus: O(12, 8.3, 5.3) + 'M12 13.6V22M8 18h8',
  Mars: O(10, 14, 5.8) + 'M14.2 9.8L20 4M14.5 4H20v5.5',
  Jupiter: 'M5 7.5C5.5 4.5 7.5 3 9.5 3c2.3 0 3.7 1.8 3.7 4 0 4-4 7.5-8.2 9.5h14.5M16 5v16',
  Saturn: 'M9 2v14.5M5.5 5.5h7.5M9 11.5c2-3.5 7.5-3 7.5 1 0 3-3 4.2-3 6.7 0 1.8 1.7 2.3 3.2 1.2',
  Uranus: O(12, 19.3, 2.2) + 'M12 3v14M6 3v10M18 3v10M6 8h12',
  Neptune: 'M12 3v18.5M5 4c0 7 2 10.2 7 10.2S19 11 19 4M8.5 18h7M3.3 5.5L5 3.5l1.7 2M17.3 5.5l1.7-2 1.7 2M10.3 4.5L12 2.5l1.7 2',
  Pluto: O(12, 5.8, 3) + 'M5.5 5c0 5 2.5 7.8 6.5 7.8S18.5 10 18.5 5M12 12.8V22M8.5 17.5h7',
  Chiron: O(12, 18, 3.6) + 'M12 14.4V2M17 3l-5 5.2 5 5',
  'North Node': O(6.2, 18, 2.5) + O(17.8, 18, 2.5) + 'M7.8 16C2.5 10.5 5 4 12 4s9.5 6.5 4.2 12',
  Lilith: 'M15 2.5a6.3 6.3 0 1 0 0 11.6c-2.7-1-4-3.3-4-5.8s1.3-4.8 4-5.8zM11.5 14.5v8M8 19h7',
  Earth: O(12, 12, 8.5) + 'M3.5 12h17M12 3.5v17',
};
export const glyph = (name, cls = '') => `<svg class="glyph ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${GLYPH[name]}"/></svg>`;

// The shaded part of a Moon disc of radius R centred on 0,0. angle: 0 new, 90 first quarter, 180 full.
export function moonShade(angle, R) {
  const waning = angle > 180, a = waning ? 360 - angle : angle, rx = Math.abs(Math.cos((a * Math.PI) / 180)) * R;
  const d = `M0 ${-R}A${R} ${R} 0 0 0 0 ${R}A${rx.toFixed(3)} ${R} 0 0 ${a < 90 ? 0 : 1} 0 ${-R}Z`;
  return { d, flip: waning ? 'scale(-1 1)' : '' };
}

// The face at the top of the ladder: one for each culprit.
import { GLYPH, moonShade } from './glyphs.js';
import { BODY } from './lore.js';

const INK = '#3b0a1e', TAU = Math.PI * 2;
const ring = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * 360, i)).join('');
const both = (d, attr = '') => `<path d="${d}" ${attr}/><path d="${d}" transform="scale(-1 1)" ${attr}/>`;
const beads = (a, b) => ring(24, (deg, i) => `<circle cy="${i % 2 ? -92 : -95}" r="${i % 2 ? 5 : 8.5}" fill="${i % 2 ? b : a}" transform="rotate(${deg})"/>`);

// Right-hand features; both() mirrors them.
const BROW = { calm: 'M58 -27C48 -41 26 -41 14 -29', angry: 'M60 -40C44 -38 26 -30 11 -17', sad: 'M58 -22C48 -34 30 -42 14 -40', high: 'M56 -46C46 -58 26 -58 16 -48', stern: 'M60 -28L12 -26' };
const LID = 'M55 -7C46 -21 25 -21 16 -6C28 -9 43 -9 55 -7Z';
const EYE = {
  sleepy: (c, lid) => both('M55 -7C46 -21 25 -21 16 -6C26 4 45 4 55 -7Z', 'fill="#fff"') + both('M27 -5a8 8 0 0 0 16 0z', `fill="${c}"`) + both(LID, `fill="${lid}"`),
  glare: (c) => both('M57 -12L16 -4C24 8 48 8 57 -12Z', 'fill="#fff"') + both('M28 -6a8 8 0 0 0 16 -3z', `fill="${c}"`),
  wide: (c) => both('M20 -10a16 16 0 1 0 32 0a16 16 0 1 0 -32 0', 'fill="#fff"') + both('M30 -10a6 6 0 1 0 12 0a6 6 0 1 0 -12 0', `fill="${c}"`),
  closed: () => both('M16 -8C26 4 45 4 56 -8M24 -1l-4 6M36 2v7M48 -1l4 6'),
  side: (c, lid) => `<g id="s"><path d="M55 -9C46 -24 25 -24 16 -7C26 5 45 5 55 -9Z" fill="#fff"/><circle cx="43" cy="-8" r="7.500" fill="${c}"/></g><path d="M-55 -9C-46 -24 -25 -24 -16 -7C-26 5 -45 5 -55 -9Z" fill="#fff"/><circle cx="-28" cy="-8" r="7.500" fill="${c}"/>`.replace(' id="s"', '').replaceAll('7.500', '7.5'),
  spiral: () => { const s = 'M36 -8' + Array.from({ length: 40 }, (_, i) => { const a = i * 0.42, r = i * 0.43; return `L${(36 + r * Math.cos(a)).toFixed(1)} ${(-8 + r * Math.sin(a)).toFixed(1)}`; }).join(''); return `<path d="${s}"/><path d="${s}" transform="translate(-72 0)"/>`; },
};
const MOUTH = {
  full: (c) => `<path d="M-22 44C-14 37 -6 35 0 39C6 35 14 37 22 44C13 56 -13 56 -22 44Z" fill="${c}"/><path d="M-22 44C-10 46 10 46 22 44M-6 63C-2 65 2 65 6 63"/>`,
  heart: (c) => `<path d="M-15 41C-13 33 -4 33 0 39C4 33 13 33 15 41C12 50 5 54 0 57C-5 54 -12 50 -15 41Z" fill="${c}"/><path d="M-15 42C-6 46 6 46 15 42"/>`,
  snarl: () => '<path d="M-26 52C-18 36 18 36 26 52Z" fill="#fff"/><path d="M-13 43V52M0 40V52M13 43V52"/>',
  grin: (c) => `<path d="M-32 36C-16 42 16 42 32 36C26 62 -26 62 -32 36Z" fill="${c}"/><path d="M-28 43C-14 49 14 49 28 43L32 36C16 42 -16 42 -32 36Z" fill="#fff"/>`,
  frown: () => '<path d="M-24 51C-12 42 12 42 24 51M-9 60H9"/>',
  oh: (c) => `<ellipse cy="46" rx="9" ry="12" fill="${c}"/>`,
  wry: () => '<path d="M-20 46C-8 50 10 50 24 38M22 33l5 6"/>',
  wobble: () => '<path d="M-26 46q6.500 -9 13 0t13 0 13 0 13 0"/>'.replace('6.500', '6.5'),
};

const FACES = {
  Moon: { disc: '#fff0c2', rim: '#f27397', around: beads('#c4144f', '#4f97a3'), brow: 'calm', eye: 'sleepy', mouth: 'full', cheek: '#f27397' },
  Sun: { disc: '#ffd23f', rim: '#ff9d4d', cheek: '#ff8a3c', brow: 'calm', eye: 'sleepy', mouth: 'grin',
    around: ring(16, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#c4144f' : '#ff7a2f'}" d="${i % 2 ? 'M-11 -84C-18 -93 2 -97 -3 -106C12 -100 2 -92 11 -84Z' : 'M-13 -84L0 -112L13 -84Z'}"/>`) },
  Mercury: { disc: '#f7a8b8', rim: '#ffd83d', cheek: '#f0668c', brow: 'high', eye: 'side', mouth: 'wry',
    around: both('M70 -50C92 -60 112 -82 116 -108C100 -98 84 -92 64 -84C74 -80 80 -80 88 -82C80 -74 70 -70 56 -68Z', 'fill="#fff"') + both('M78 -64C90 -70 100 -80 106 -92') + ring(20, (d, i) => (i > 1 && i < 19 ? `<rect x="-3.500" y="-100" width="7" height="${i % 2 ? 9 : 15}" fill="${i % 2 ? '#0a5c5f' : '#c4144f'}" transform="rotate(${d + (i % 3) * 3})"/>` : '')).replaceAll('3.500', '3.5') },
  Venus: { disc: '#ffd9cf', rim: '#7fcdb8', cheek: '#f27397', brow: 'calm', eye: 'sleepy', lid: '#7fcdb8', mouth: 'heart',
    around: ring(12, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#7fcdb8' : '#f0668c'}" d="M-21 -78C-30 -108 -8 -112 0 -102C8 -112 30 -108 21 -78Z"/>`), extra: both('M56 -8l9 -5M53 -13l7 -8') },
  Mars: { disc: '#e8452c', rim: '#ffb347', cheek: '#b81c14', brow: 'angry', eye: 'glare', mouth: 'snarl',
    around: ring(20, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#ffb347' : '#8c1010'}" d="M-14 -82L${i % 2 ? '0 -100' : '3 -114'}L14 -82Z"/>`), extra: '<path d="M-4 -44V-30M4 -44V-30"/>' },
  Jupiter: { disc: '#f7b267', rim: '#fbe0b4', cheek: '#e8743b', brow: 'high', eye: 'sleepy', lid: '#e8743b', mouth: 'grin', around: beads('#8a3b1c', '#f9cd92'),
    under: '<g stroke="none" fill="#e58a4a"><path d="M-70 -39Q0 -52 70 -39L62 -51Q0 -64 -62 -51Z"/><path d="M-78 12Q0 24 78 12L75 27Q0 38 -75 27Z"/><path d="M-57 56Q0 68 57 56L46 65Q0 76 -46 65Z"/></g>' },
  Saturn: { disc: '#d9bd86', rim: '#8a6234', cheek: '#b98a4a', brow: 'stern', eye: 'sleepy', lid: '#8a6234', mouth: 'frown', around: '<g transform="translate(0 20) rotate(-14)"><path d="M-106 0A106 34 0 0 1 106 0" stroke-width="19"/><path d="M-106 0A106 34 0 0 1 106 0" stroke="#8a6234" stroke-width="14"/><path d="M-106 0A106 34 0 0 1 106 0" stroke="#f3dca8" stroke-width="3"/></g>', scale: 0.76,
    extra: both('M14 14C22 24 28 34 29 42') + '<path d="M-34 -50H34M-26 -59H26"/>',
    over: '<g transform="translate(0 20) rotate(-14)"><path d="M-106 0A106 34 0 0 0 106 0" stroke-width="19"/><path d="M-106 0A106 34 0 0 0 106 0" stroke="#8a6234" stroke-width="14"/><path d="M-106 0A106 34 0 0 0 106 0" stroke="#f3dca8" stroke-width="3"/></g>' },
  Uranus: { disc: '#a2e8e6', rim: '#fff27a', cheek: '#62b8d8', brow: 'high', eye: 'wide', mouth: 'oh',
    around: ring(12, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#c4144f' : '#fff27a'}" d="M-9 -80L-13 -98L-2 -95L-5 -114L13 -90L3 -92L9 -80Z"/>`) },
  Neptune: { disc: '#a9cff4', rim: '#d8f1ee', cheek: '#7fa6e8', brow: 'sad', eye: 'closed', mouth: 'wobble',
    around: ring(14, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#1c4587' : '#d8f1ee'}" d="M-19 -82C-19 -104 6 -112 14 -98C6 -101 2 -94 19 -82Z"/>`), extra: both('M62 18C68 24 68 32 62 34C56 32 56 24 62 18Z', 'fill="#fff" stroke-width="2"') },
  Pluto: { disc: '#b57ac2', rim: '#4a1640', cheek: '#8d3f8f', brow: 'angry', eye: 'sleepy', lid: '#4a1640', mouth: 'wry',
    around: ring(16, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#8d3f8f' : '#e9a6d8'}" d="M0 -82L-12 -94L0 -${i % 2 ? 102 : 112}L12 -94Z"/>`), under: '<path d="M0 -80A80 80 0 0 1 0 80C-22 40 22 -30 0 -80Z" fill="#7a3a86" stroke="none"/>' },
  Chiron: { disc: '#dbe391', rim: '#a98c3a', cheek: '#b7c653', brow: 'sad', eye: 'sleepy', lid: '#a98c3a', mouth: 'frown', around: beads('#5d4a1c', '#f3dca8'),
    extra: '<path d="M-30 -74L-20 -54L-32 -42M-20 -54L-8 -46M-76 24L-60 30L-54 46L-40 52" stroke="#a8780c" stroke-width="5"/><path d="M42 8C49 17 48 25 42 26C36 25 35 17 42 8Z" fill="#fff" stroke-width="2"/>' },
  Earth: { disc: '#8cc5c9', rim: '#f4f2c8', cheek: '#f27397', brow: 'sad', eye: 'side', mouth: 'wry', around: beads('#6b4423', '#7fb582'),
    under: '<g stroke="none" fill="#8fc48f"><path d="M-74 -30C-60 -58 -36 -72 -12 -74C-4 -60 -30 -56 -28 -42C-40 -30 -54 -38 -74 -30Z"/><path d="M78 10C60 4 48 20 54 34C50 50 40 58 44 66C64 54 76 34 78 10Z"/><path d="M-72 34C-56 30 -44 44 -46 64C-58 58 -68 46 -72 34Z"/></g>' },
  Retro: { disc: '#ffe9a8', rim: '#f27397', cheek: '#f27397', brow: 'high', eye: 'spiral', mouth: 'wobble',
    around: ring(12, (d, i) => `<path transform="rotate(${d})" fill="${i % 2 ? '#0a5c5f' : '#c4144f'}" d="M18 -90L-4 -90L-4 -82L-24 -96L-4 -110L-4 -101L18 -101Z"/>`) },
};

// theme comes from themeFor(). angle is the real Moon phase, which every version of the picture shows somewhere.
export function face(theme, cause, angle, label) {
  const eclipse = theme.name === 'Eclipse', f = FACES[eclipse ? 'Moon' : theme.name], shade = (r, fill, op) => { const s = moonShade(angle, r); return `<path d="${s.d}" transform="${s.flip}" fill="${fill}" fill-opacity="${op}" stroke="none"/>`; };
  const features = `${f.under || ''}<g stroke="none" fill="${f.cheek}"><circle cx="-43" cy="20" r="13"/><circle cx="43" cy="20" r="13"/></g>
    ${both(BROW[f.brow], 'stroke-width="4.5"')}${EYE[f.eye](theme.name === 'Mars' ? INK : '#0a5c5f', f.lid || '#f6b62c')}
    <path d="M-9 -27C-6 -10 -8 6 -13 18C-12 26 -4 25 0 27C4 25 12 26 13 18"/>${MOUTH[f.mouth]('#c4144f')}${f.extra || ''}`;
  let art;
  if (eclipse) { // a black disc for the Sun, a copper one for the Moon, both with a burning edge
    const lunar = cause.body === 'Moon';
    const flame = (n, r, c) => `<path fill="${c}" stroke="none" d="M${Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * TAU, q = i % 2 ? 84 : r + 9 * Math.sin(i * 2.3); return `${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; }).join('L')}Z"/>`;
    art = `${flame(26, 112, lunar ? '#8c2a1c' : '#f5a03c')}${flame(20, 98, lunar ? '#d9572e' : '#ffe9a8')}<circle r="84" fill="${lunar ? '#f5a03c' : '#fffbe9'}" stroke="none"/><circle r="80" fill="${lunar ? '#6e1d16' : '#12060b'}" stroke="none"/>
      <g stroke="${lunar ? '#e08050' : '#8a5a3a'}">${both(BROW.calm, 'stroke-width="4"')}${EYE.closed()}<path d="M-9 -27C-6 -10 -8 6 -13 18C-12 26 -4 25 0 27C4 25 12 26 13 18"/>${MOUTH.full('none')}</g>`;
  } else {
    const disc = `<circle r="86" fill="${theme.second ? BODY[theme.second].color : f.rim}" stroke-width="2"/><circle r="80" fill="${f.disc}"/>${features}${theme.name === 'Moon' ? shade(80, '#031015', 0.8) : ''}`;
    art = `<g stroke-width="2">${f.around}</g>${f.scale ? `<g transform="scale(${f.scale})">${disc}</g>` : disc}${f.over || ''}`;
  }
  // small companions: the accomplice on the left, the real Moon on the right
  const coin = (x, b) => `<g transform="translate(${x} 88)"><circle r="23" fill="${BODY[b].color}"/><path d="${GLYPH[b]}" transform="translate(-14 -14) scale(1.17)"/></g>`;
  const tiny = theme.name === 'Moon' || eclipse ? '' : `<g transform="translate(96 88)"><circle r="18" fill="#fff0c2"/>${shade(18, '#06353b', 0.92)}</g>`;
  return `<svg viewBox="-120 -116 240 232" role="img" aria-label="${label}"><g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${art}${theme.second ? coin(-94, theme.second) : ''}${tiny}</g></svg>`;
}

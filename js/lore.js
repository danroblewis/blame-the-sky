// What it all supposedly means. Pure content: no astronomy and no scoring in here.
// Effects are written as compact strings: "V7 A4" = volatility 0.7, anger 0.4.

// Drawn clockwise on the radar from the top. claim finishes "People are ..., and ...".
export const MOODS = [
  { key: 'M', name: 'Mishaps', group: 'fate', claim: 'things keep breaking' },
  { key: 'D', name: 'Delays', group: 'fate', claim: 'everything is running late' },
  { key: 'P', name: 'Money woes', group: 'fate', claim: 'money is slippery' },
  { key: 'U', name: 'Surprises', group: 'fate', claim: 'nothing is going to plan' },
  { key: 'E', name: 'Endings', group: 'fate', claim: 'something is ending' },
  { key: 'L', name: 'Longing', group: 'people', claim: 'pining for someone' },
  { key: 'S', name: 'Sadness', group: 'people', claim: 'heavy-hearted' },
  { key: 'F', name: 'Fatigue', group: 'people', claim: 'worn out' },
  { key: 'C', name: 'Confusion', group: 'people', claim: 'not making sense' },
  { key: 'X', name: 'Anxiety', group: 'people', claim: 'on edge' },
  { key: 'A', name: 'Anger', group: 'people', claim: 'short-tempered' },
  { key: 'V', name: 'Mood swings', group: 'people', claim: 'all over the place' },
];

// The side panel. An id that is a mood key is the same thing as that spike on the radar;
// the others are mixtures, spelled out in want.
export const TROUBLES = [
  { title: 'Me', items: [{ id: 'X', label: 'I’m on edge' }, { id: 'S', label: 'Sad for no reason' }, { id: 'F', label: 'So tired' }, { id: 'C', label: 'Can’t think straight' }, { id: 'sleep', label: 'Bad sleep, odd dreams', want: 'F6 V5 X5 C3' }, { id: 'said', label: 'I said the wrong thing', want: 'C7 V4 A3' }] },
  { title: 'Other people', items: [{ id: 'V', label: 'People are being weird' }, { id: 'A', label: 'Everyone’s angry' }, { id: 'L', label: 'My ex texted' }, { id: 'ignored', label: 'I feel ignored', want: 'S7 L6 C4' }] },
  { title: 'Life', items: [{ id: 'M', label: 'Everything’s breaking' }, { id: 'D', label: 'Nothing is moving' }, { id: 'P', label: 'Money trouble' }, { id: 'U', label: 'My plans fell apart' }, { id: 'E', label: 'Something ended' }, { id: 'work', label: 'Work is a mess', want: 'D7 M6 X5' }] },
];

export function effects(str) {
  const v = new Array(MOODS.length).fill(0);
  for (const part of str.split(' ')) if (part) { const i = MOODS.findIndex((m) => m.key === part[0]); v[i] = Math.max(v[i], +part.slice(1) / 10); }
  return v;
}

export const BODY = {
  Sun: { feel: 'Pride is', rules: 'identity and vitality', noun: 'ego', gift: 'confidence', color: '#ffd23f' },
  Moon: { feel: 'Moods are', rules: 'moods, sleep and instinct', noun: 'feelings', gift: 'emotional ease', color: '#fff3cf' },
  Mercury: { feel: 'Conversations are', rules: 'talk, devices, travel and paperwork', noun: 'communication', gift: 'clear conversation', color: '#f7a8b8' },
  Venus: { feel: 'Affection is', rules: 'love, money and taste', noun: 'affection', gift: 'sweetness', color: '#8fd3c1' },
  Mars: { feel: 'Tempers are', rules: 'drive, anger and sex', noun: 'temper', gift: 'follow-through', color: '#f0563f' },
  Jupiter: { feel: 'Big hopes are', rules: 'luck, faith and excess', noun: 'appetite', gift: 'good luck', color: '#f59a3c' },
  Saturn: { feel: 'Bosses, parents and deadlines are', rules: 'limits, duty and time', noun: 'responsibility', gift: 'steadiness', color: '#b9a27c' },
  Uranus: { feel: 'Surprises are', rules: 'shocks, freedom and technology', noun: 'the unexpected', gift: 'pleasant surprises', color: '#7ccbe0' },
  Neptune: { feel: 'Daydreams are', rules: 'dreams, fog and escape', noun: 'illusion', gift: 'imagination', color: '#7fa6e8' },
  Pluto: { feel: 'Power games are', rules: 'power, obsession and endings', noun: 'control', gift: 'depth', color: '#c58ad1' },
  Chiron: { feel: 'Sore spots are', rules: 'old wounds and how they heal', noun: 'old hurts', gift: 'healing', color: '#c9d46a' },
  'North Node': { feel: 'The pull of the future is', rules: 'where life is pulling you', noun: 'direction', gift: 'purpose', color: '#e9e0cf' },
  Lilith: { feel: 'Defiance is', rules: 'what you refuse to be polite about', noun: 'defiance', gift: 'nerve', color: '#d98aa0' },
};

export const SIGN = [
  { el: 'fire', mode: 'cardinal', ruler: 'Mars', way: 'fast, blunt and first in line', moon: 'Feelings arrive at full speed and leave just as fast. People snap, then wonder why you’re upset.', fx: 'A6 V5' },
  { el: 'earth', mode: 'fixed', ruler: 'Venus', way: 'slow, sensual and impossible to rush', moon: 'Everyone wants comfort and nobody wants to move. Stubbornness passes for calm.', fx: 'F4' },
  { el: 'air', mode: 'mutable', ruler: 'Mercury', way: 'curious, chatty and in two minds', moon: 'Minds race and plans change mid-sentence. People talk about feelings instead of having them.', fx: 'C5 X4 M2' },
  { el: 'water', mode: 'cardinal', ruler: 'Moon', way: 'protective, sentimental and easily hurt', moon: 'The Moon is at home here, so moods run deep. People get clingy, nostalgic or quietly wounded.', fx: 'S5 L5 V3' },
  { el: 'fire', mode: 'fixed', ruler: 'Sun', way: 'warm, proud and hungry for applause', moon: 'People need to be noticed. Anyone who feels overlooked will find a way to fix that.', fx: 'V4 A3 L2' },
  { el: 'earth', mode: 'mutable', ruler: 'Mercury', way: 'exacting, useful and critical', moon: 'Everyone can see what’s wrong with everything, including you. Worry disguises itself as helpfulness.', fx: 'X6 F3' },
  { el: 'air', mode: 'cardinal', ruler: 'Venus', way: 'diplomatic, charming and undecided', moon: 'People keep the peace on the surface and keep score underneath. Nobody will pick a restaurant.', fx: 'C4 L4' },
  { el: 'water', mode: 'fixed', ruler: 'Mars', way: 'intense, private and all or nothing', moon: 'The Moon is in its fall here. Suspicion is high, jealousy is close by, and nobody says what they mean.', fx: 'V5 X5 L5 S4' },
  { el: 'fire', mode: 'mutable', ruler: 'Jupiter', way: 'restless, honest and prone to overdoing it', moon: 'People are restless and honest past the point of tact. Promises get made that nobody will keep.', fx: 'V4 M4' },
  { el: 'earth', mode: 'cardinal', ruler: 'Saturn', way: 'disciplined, dry and ambitious', moon: 'The Moon is in detriment here. Feelings get treated as an inconvenience, and people seem cold.', fx: 'S6 F5' },
  { el: 'air', mode: 'fixed', ruler: 'Saturn', way: 'detached, principled and contrary', moon: 'People go distant and analytical. Someone close to you may act like a colleague.', fx: 'V3 S4 C2' },
  { el: 'water', mode: 'mutable', ruler: 'Jupiter', way: 'dreamy, porous and hard to pin down', moon: 'Boundaries dissolve. People soak up each other’s moods, cry at adverts and lose their keys.', fx: 'C6 F5 S4 L3' },
];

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
  if (d.home.includes(s)) return ['domicile', 'at home and at full strength'];
  if (d.exalt === s) return ['exalted', 'an honoured guest, on its best behaviour'];
  if (d.detriment.includes(s)) return ['detriment', 'far from home and working badly'];
  if (d.fall === s) return ['fall', 'ignored and resentful about it'];
  return null;
}

// Retrogrades. w = weight mid-retrograde, station = weight on the day it turns.
export const RETRO = {
  Mercury: { w: 0.78, station: 0.94, days: 3, fx: 'D8 C9 M9 L4 X4', excuse: 'Messages go astray, devices sulk, and people from your past find your number.', people: 'People misread tone, forget what they agreed to and reply to the wrong thread. Exes and old friends resurface. Contracts, bookings and software updates are where it bites.', advice: 'Reread before sending. Back things up. Don’t treat a strange message as someone’s final position.' },
  Venus: { w: 0.66, station: 0.86, days: 5, fx: 'P8 E3 L9 S6 V4 C2', excuse: 'Love and money are both under review, whether or not anyone asked for one.', people: 'People question relationships that were fine last month. Affection cools or returns from an unexpected direction. Purchases and haircuts get regretted.', advice: 'Let people be odd about love for a while. Postpone the drastic haircut.' },
  Mars: { w: 0.64, station: 0.88, days: 6, fx: 'D6 A8 F8 V3 M3', excuse: 'Drive is running in reverse, so anger leaks out sideways.', people: 'People simmer instead of saying what’s wrong, then blow up over a dish. Motivation disappears. Old arguments restart from where they stopped.', advice: 'Don’t start a fight you want to win. Finish something old instead.' },
  Jupiter: { w: 0.22, station: 0.5, days: 6, fx: 'P7 S3 C3 X2 F2', excuse: 'Luck has stepped out, and growth has turned inward.', people: 'People lose faith in plans they were evangelical about. Optimism takes more effort than usual.', advice: 'Doubt is allowed this week. Wait before you abandon the plan.' },
  Saturn: { w: 0.27, station: 0.63, days: 7, fx: 'D8 E4 S7 F6 X6', excuse: 'Every obligation weighs double while Saturn stands still.', people: 'People feel judged, behind and responsible for everything. Authority figures are colder. Old duties come back asking to be finished properly.', advice: 'Do one overdue thing. The guilt belongs to Saturn, and so does the deadline.' },
  Uranus: { w: 0.2, station: 0.56, days: 6, fx: 'U9 V8 M6 X4', excuse: 'The planet of sudden changes is standing still, and everyone can feel the static.', people: 'People make abrupt announcements. Technology behaves as if it has opinions. Restlessness has no target.', advice: 'Leave slack in the schedule. Don’t quit anything before lunch.' },
  Neptune: { w: 0.21, station: 0.55, days: 7, fx: 'P5 D3 C8 F6 S4 L3', excuse: 'The fog is thick, and some of it is coming from inside the house.', people: 'People are vague, tired and oddly tearful. Dreams are vivid. Someone may finally see through a story they were telling themselves.', advice: 'Don’t sign anything you only half understand. Go to bed early.' },
  Pluto: { w: 0.2, station: 0.54, days: 7, fx: 'E9 P3 X6 A4 V4 L3', excuse: 'Something buried is being dug up, probably by someone who won’t say so.', people: 'Control issues show. People go quiet and strategic, or obsess over one thing.', advice: 'Don’t get drawn into a power struggle about something small.' },
  Chiron: { w: 0.17, station: 0.42, days: 6, fx: 'S7 X3 L4', excuse: 'An old sore spot is tender again, yours or theirs.', people: 'People overreact to something small because it lands on something old.', advice: 'If the reaction is bigger than the cause, the cause is older.' },
};

// Hard aspects between each pair: weight, effects, the excuse, how people act.
export const PAIRS = {
  'Sun Mercury': [0.2, 'C3 X2', 'Everyone’s thoughts are about themselves today.', 'People talk over each other and mistake opinions for facts.'],
  'Sun Venus': [0.14, 'L3', 'Everyone wants to be liked, and it shows.', 'People fish for compliments and overspend on small comforts.'],
  'Sun Mars': [0.5, 'A8 V4 M2', 'Egos and tempers are sharing a small room.', 'People compete over things that aren’t competitions. Driving gets worse.'],
  'Sun Jupiter': [0.22, 'V3 M2', 'Everyone is overdoing it and feels great about it.', 'People overpromise, overeat and overshare.'],
  'Sun Saturn': [0.48, 'S7 F7 X4', 'The Sun has Saturn standing on its chest.', 'People feel criticised, blocked or old. Praise is scarce and bosses are strict.'],
  'Sun Uranus': [0.44, 'V8 X4 M4', 'Nobody can sit still or be told what to do.', 'People rebel against arrangements they made themselves. Plans break.'],
  'Sun Neptune': [0.42, 'C7 F6 S4', 'The Sun is shining through fog, and so is everyone’s judgement.', 'People are low on energy, easily misled and unsure what they want.'],
  'Sun Pluto': [0.46, 'X6 A5 V4', 'Somebody wants control and won’t admit it.', 'Power struggles break out over trivial things. People dig for motives.'],
  'Mercury Venus': [0.14, 'L3', 'Sweet talk is cheap today.', 'People say the nice thing instead of the true one.'],
  'Mercury Mars': [0.44, 'A7 C4 M4 X2', 'Words are coming out sharper than anyone intended.', 'Arguments start in text messages. People interrupt, rush and send too soon.'],
  'Mercury Jupiter': [0.22, 'C4 M2', 'Big talk, small print.', 'People exaggerate and skip the details that matter.'],
  'Mercury Saturn': [0.4, 'S5 X5 C3 F3', 'Minds are stuck on the worst version of events.', 'People are curt and pessimistic, and replies are slow. Bad news is delivered badly.'],
  'Mercury Uranus': [0.43, 'X7 V6 M6 C3', 'Nerves are live wires and so is the wifi.', 'People blurt things out, change topic and can’t sleep. Gadgets misbehave.'],
  'Mercury Neptune': [0.42, 'C9 M4 F3', 'Nobody is hearing what anyone is saying.', 'Details dissolve, directions are wrong, and someone is being less than truthful.'],
  'Mercury Pluto': [0.38, 'X6 C2 A3', 'Everyone is reading between lines that aren’t there.', 'Conversations turn into interrogations. Thoughts loop.'],
  'Venus Mars': [0.38, 'L7 A4 V3', 'Attraction and irritation are hard to tell apart.', 'Flirting turns to bickering and back. Couples push each other’s buttons.'],
  'Venus Jupiter': [0.2, 'L3 F2', 'Everyone wants dessert and no one wants the bill.', 'People are generous, lazy and extravagant.'],
  'Venus Saturn': [0.46, 'S8 L6', 'Affection is being rationed.', 'People feel unloved or act unloving. Warmth comes with conditions.'],
  'Venus Uranus': [0.42, 'L6 V7', 'Hearts are changing their minds without notice.', 'Sudden crushes, sudden coldness and impulse purchases.'],
  'Venus Neptune': [0.4, 'L8 C5 S4', 'Everyone is in love with someone who doesn’t exist.', 'People idealise, pine and ignore red flags.'],
  'Venus Pluto': [0.45, 'L8 X5 A3 V3', 'Love has gone a bit feral.', 'Jealousy, fixation and tests of loyalty. Someone checks someone’s phone.'],
  'Mars Jupiter': [0.36, 'A5 V4 M3', 'Everyone is certain they’re right and has energy to prove it.', 'People overreach, pick big fights and take silly risks.'],
  'Mars Saturn': [0.55, 'A7 F7 S4 X2', 'One foot on the gas, one foot on the brake.', 'Effort goes nowhere. People are resentful, stiff and quietly furious.'],
  'Mars Uranus': [0.57, 'A7 V9 M8 X4', 'Somebody is going to snap, and something is going to break.', 'Sudden outbursts, accidents and reckless decisions.'],
  'Mars Neptune': [0.46, 'F8 C6 A3 S2', 'All the fight has drained out of everyone.', 'People are passive-aggressive, unmotivated or chasing the wrong target.'],
  'Mars Pluto': [0.56, 'A9 X5 V5', 'Nobody is prepared to lose this argument.', 'Rage, ultimatums and grudges. People push far past the point.'],
  'Jupiter Saturn': [0.36, 'X4 S3 F3', 'Hope and caution are in a stalemate.', 'People can’t decide whether to expand or hunker down.'],
  'Jupiter Uranus': [0.3, 'V6 M2', 'The whole world wants a fresh start by Friday.', 'Big leaps, sudden breaks and unlikely luck.'],
  'Jupiter Neptune': [0.3, 'C6 L2', 'Wishful thinking is at flood level.', 'People believe what they want to. Big promises, vague plans.'],
  'Jupiter Pluto': [0.3, 'A3 X3 V3', 'Ambition has lost its manners.', 'People push big agendas and won’t take no.'],
  'Saturn Uranus': [0.4, 'X6 V6 M3', 'The old rules and the new ones are fighting.', 'Tension between keeping things and blowing them up.'],
  'Saturn Neptune': [0.4, 'S6 C6 F5', 'What was solid isn’t, and that’s tiring.', 'Disillusionment. People question what they’ve been working towards.'],
  'Saturn Pluto': [0.42, 'X7 F5 S5', 'The pressure is structural. It isn’t just you.', 'Grim determination. People feel trapped by systems and obligations.'],
  'Uranus Neptune': [0.24, 'C4 V4', 'Collective weirdness is in the water.', 'A generation-wide sense that reality is shifting.'],
  'Uranus Pluto': [0.28, 'V6 A4 X3', 'Upheaval is the background noise.', 'Deep, impersonal pressure to change everything.'],
  'Neptune Pluto': [0.2, 'C3 X3', 'Something very slow is moving underneath it all.', 'A change so gradual nobody can name it.'],
};
export const MOON_PAIRS = {
  Sun: [0, '', '', ''], // this is the phase itself, scored separately
  Mercury: [0.24, 'C4 X3', 'Heads and hearts are talking over each other.', 'People say what they feel before they know what it is.'],
  Venus: [0.2, 'L6', 'Everyone needs a bit more tenderness than usual.', 'People are soft, needy and prone to snacks.'],
  Mars: [0.36, 'A8 V4', 'Short fuses, for a few hours only.', 'People take things personally and respond at once.'],
  Jupiter: [0.17, 'V3', 'Feelings are coming in extra large.', 'People overreact, mostly cheerfully.'],
  Saturn: [0.36, 'S8 F5', 'A cold little cloud is passing over.', 'People feel lonely, guilty or unsupported for a few hours.'],
  Uranus: [0.35, 'V8 X5', 'Moods are jumping like a scratched record.', 'People cancel, blurt and need space right now.'],
  Neptune: [0.33, 'C7 F5 S4', 'A few hours of emotional fog.', 'People are weepy, dreamy and not listening.'],
  Pluto: [0.36, 'X6 L4 A3 V3', 'Small feelings have large roots today.', 'People go intense over something minor.'],
};

export const PHASES = [
  { w: 0.8, fx: 'E4 F8 S5 X4 C3', title: 'New moon', excuse: 'The Moon has gone dark and taken everyone’s energy with it.', people: 'People are flat, inward and hard to reach. It’s the low tide of the month: tiredness and doubt are normal, and so is wanting to be alone.', advice: 'Rest. Start something small and tell no one.' },
  { w: 0.44, fx: 'D5 A5 X5 V3', title: 'First quarter moon', excuse: 'The half moon is picking fights with everyone’s plans.', people: 'What felt easy last week now meets resistance. People are impatient and force decisions.', advice: 'Fix the obstacle, not the person standing near it.' },
  { w: 0.95, fx: 'U5 E3 V10 X6 L5 F4 A4 S3', title: 'Full moon', excuse: 'It’s a full moon. Nobody is themselves.', people: 'Feelings peak and spill. People sleep badly, overshare, cry, propose and break up. Whatever was simmering is now visible to everyone.', advice: 'Believe about half of what you hear. Decide in three days.' },
  { w: 0.42, fx: 'E8 F5 S4 A3', title: 'Last quarter moon', excuse: 'The Moon is clearing out its cupboards, and so is everyone else.', people: 'People are done with things. Expect resignations, quiet resentment and late-night tidying.', advice: 'Let something go before it’s taken from you.' },
];

// What each house covers, first to twelfth.
export const HOUSES = ['self and first impressions', 'money and possessions', 'siblings, neighbours and messages', 'home and family', 'romance, play and children', 'work, health and routine', 'partners and open enemies', 'debts, intimacy and endings', 'travel, study and belief', 'career and reputation', 'friends and groups', 'secrets, sleep and solitude'];

// What each planet does to events, as opposed to people. Aspects pick this up from both planets.
const FATE = { Mercury: 'D5', Venus: 'P6', Jupiter: 'P5', Saturn: 'D8 E3', Uranus: 'U9', Neptune: 'P4 D3', Pluto: 'E8 P3' };
for (const [pair, p] of Object.entries(PAIRS)) p[1] = [p[1], ...pair.split(' ').map((b) => FATE[b] || '')].join(' ');
for (const [b, p] of Object.entries(MOON_PAIRS)) p[1] = `${p[1]} ${FATE[b] || ''}`;

// English. Every sentence the page can say lives in a file like this one, whole, so each language can put its words in its own order.
// The other files in this folder have exactly the same shape.
const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
// feel starts a sentence that ends with one of ways.
const bodies = {
  Sun: { name: 'Sun', feel: 'Pride is', rules: 'identity and vitality', noun: 'ego', gift: 'confidence' },
  Moon: { name: 'Moon', feel: 'Moods are', rules: 'moods, sleep and instinct', noun: 'feelings', gift: 'emotional ease' },
  Mercury: { name: 'Mercury', feel: 'Conversations are', rules: 'talk, devices, travel and paperwork', noun: 'communication', gift: 'clear conversation' },
  Venus: { name: 'Venus', feel: 'Affection is', rules: 'love, money and taste', noun: 'affection', gift: 'sweetness' },
  Mars: { name: 'Mars', feel: 'Tempers are', rules: 'drive, anger and sex', noun: 'temper', gift: 'follow-through' },
  Jupiter: { name: 'Jupiter', feel: 'Big hopes are', rules: 'luck, faith and excess', noun: 'appetite', gift: 'good luck' },
  Saturn: { name: 'Saturn', feel: 'Bosses, parents and deadlines are', rules: 'limits, duty and time', noun: 'responsibility', gift: 'steadiness' },
  Uranus: { name: 'Uranus', feel: 'Surprises are', rules: 'shocks, freedom and technology', noun: 'the unexpected', gift: 'pleasant surprises' },
  Neptune: { name: 'Neptune', feel: 'Daydreams are', rules: 'dreams, fog and escape', noun: 'illusion', gift: 'imagination' },
  Pluto: { name: 'Pluto', feel: 'Power games are', rules: 'power, obsession and endings', noun: 'control', gift: 'depth' },
  Chiron: { name: 'Chiron', feel: 'Sore spots are', rules: 'old wounds and how they heal', noun: 'old hurts', gift: 'healing' },
  'North Node': { name: 'North Node', feel: 'The pull of the future is', rules: 'where life is pulling you', noun: 'direction', gift: 'purpose' },
  Lilith: { name: 'Lilith', feel: 'Defiance is', rules: 'what you refuse to be polite about', noun: 'defiance', gift: 'nerve' },
};
// How each sign does things, Aries first.
const ways = [
  'fast, blunt and first in line',
  'slow, sensual and impossible to rush',
  'curious, chatty and in two minds',
  'protective, sentimental and easily hurt',
  'warm, proud and hungry for applause',
  'exacting, useful and critical',
  'diplomatic, charming and undecided',
  'intense, private and all or nothing',
  'restless, honest and prone to overdoing it',
  'disciplined, dry and ambitious',
  'detached, principled and contrary',
  'dreamy, porous and hard to pin down',
];
// How people are while the Moon is in each sign.
const moons = [
  'Feelings arrive at full speed and leave just as fast. People snap, then wonder why you’re upset.',
  'Everyone wants comfort and nobody wants to move. Stubbornness passes for calm.',
  'Minds race and plans change mid-sentence. People talk about feelings instead of having them.',
  'The Moon is at home here, so moods run deep. People get clingy, nostalgic or quietly wounded.',
  'People need to be noticed. Anyone who feels overlooked will find a way to fix that.',
  'Everyone can see what’s wrong with everything, including you. Worry disguises itself as helpfulness.',
  'People keep the peace on the surface and keep score underneath. Nobody will pick a restaurant.',
  'The Moon is in its fall here. Suspicion is high, jealousy is close by, and nobody says what they mean.',
  'People are restless and honest past the point of tact. Promises get made that nobody will keep.',
  'The Moon is in detriment here. Feelings get treated as an inconvenience, and people seem cold.',
  'People go distant and analytical. Someone close to you may act like a colleague.',
  'Boundaries dissolve. People soak up each other’s moods, cry at adverts and lose their keys.',
];
const retro = {
  Mercury: { excuse: 'Messages go astray, devices sulk, and people from your past find your number.', people: 'People misread tone, forget what they agreed to and reply to the wrong thread. Exes and old friends resurface. Contracts, bookings and software updates are where it bites.', advice: 'Reread before sending. Back things up. Don’t treat a strange message as someone’s final position.' },
  Venus: { excuse: 'Love and money are both under review, whether or not anyone asked for one.', people: 'People question relationships that were fine last month. Affection cools or returns from an unexpected direction. Purchases and haircuts get regretted.', advice: 'Let people be odd about love for a while. Postpone the drastic haircut.' },
  Mars: { excuse: 'Drive is running in reverse, so anger leaks out sideways.', people: 'People simmer instead of saying what’s wrong, then blow up over a dish. Motivation disappears. Old arguments restart from where they stopped.', advice: 'Don’t start a fight you want to win. Finish something old instead.' },
  Jupiter: { excuse: 'Luck has stepped out, and growth has turned inward.', people: 'People lose faith in plans they were evangelical about. Optimism takes more effort than usual.', advice: 'Doubt is allowed this week. Wait before you abandon the plan.' },
  Saturn: { excuse: 'Every obligation weighs double while Saturn stands still.', people: 'People feel judged, behind and responsible for everything. Authority figures are colder. Old duties come back asking to be finished properly.', advice: 'Do one overdue thing. The guilt belongs to Saturn, and so does the deadline.' },
  Uranus: { excuse: 'The planet of sudden changes is standing still, and everyone can feel the static.', people: 'People make abrupt announcements. Technology behaves as if it has opinions. Restlessness has no target.', advice: 'Leave slack in the schedule. Don’t quit anything before lunch.' },
  Neptune: { excuse: 'The fog is thick, and some of it is coming from inside the house.', people: 'People are vague, tired and oddly tearful. Dreams are vivid. Someone may finally see through a story they were telling themselves.', advice: 'Don’t sign anything you only half understand. Go to bed early.' },
  Pluto: { excuse: 'Something buried is being dug up, probably by someone who won’t say so.', people: 'Control issues show. People go quiet and strategic, or obsess over one thing.', advice: 'Don’t get drawn into a power struggle about something small.' },
  Chiron: { excuse: 'An old sore spot is tender again, yours or theirs.', people: 'People overreact to something small because it lands on something old.', advice: 'If the reaction is bigger than the cause, the cause is older.' },
};
// Hard aspects: the excuse, then how people act.
const pairs = {
  'Sun Mercury': ['Everyone’s thoughts are about themselves today.', 'People talk over each other and mistake opinions for facts.'],
  'Sun Venus': ['Everyone wants to be liked, and it shows.', 'People fish for compliments and overspend on small comforts.'],
  'Sun Mars': ['Egos and tempers are sharing a small room.', 'People compete over things that aren’t competitions. Driving gets worse.'],
  'Sun Jupiter': ['Everyone is overdoing it and feels great about it.', 'People overpromise, overeat and overshare.'],
  'Sun Saturn': ['The Sun has Saturn standing on its chest.', 'People feel criticised, blocked or old. Praise is scarce and bosses are strict.'],
  'Sun Uranus': ['Nobody can sit still or be told what to do.', 'People rebel against arrangements they made themselves. Plans break.'],
  'Sun Neptune': ['The Sun is shining through fog, and so is everyone’s judgement.', 'People are low on energy, easily misled and unsure what they want.'],
  'Sun Pluto': ['Somebody wants control and won’t admit it.', 'Power struggles break out over trivial things. People dig for motives.'],
  'Mercury Venus': ['Sweet talk is cheap today.', 'People say the nice thing instead of the true one.'],
  'Mercury Mars': ['Words are coming out sharper than anyone intended.', 'Arguments start in text messages. People interrupt, rush and send too soon.'],
  'Mercury Jupiter': ['Big talk, small print.', 'People exaggerate and skip the details that matter.'],
  'Mercury Saturn': ['Minds are stuck on the worst version of events.', 'People are curt and pessimistic, and replies are slow. Bad news is delivered badly.'],
  'Mercury Uranus': ['Nerves are live wires and so is the wifi.', 'People blurt things out, change topic and can’t sleep. Gadgets misbehave.'],
  'Mercury Neptune': ['Nobody is hearing what anyone is saying.', 'Details dissolve, directions are wrong, and someone is being less than truthful.'],
  'Mercury Pluto': ['Everyone is reading between lines that aren’t there.', 'Conversations turn into interrogations. Thoughts loop.'],
  'Venus Mars': ['Attraction and irritation are hard to tell apart.', 'Flirting turns to bickering and back. Couples push each other’s buttons.'],
  'Venus Jupiter': ['Everyone wants dessert and no one wants the bill.', 'People are generous, lazy and extravagant.'],
  'Venus Saturn': ['Affection is being rationed.', 'People feel unloved or act unloving. Warmth comes with conditions.'],
  'Venus Uranus': ['Hearts are changing their minds without notice.', 'Sudden crushes, sudden coldness and impulse purchases.'],
  'Venus Neptune': ['Everyone is in love with someone who doesn’t exist.', 'People idealise, pine and ignore red flags.'],
  'Venus Pluto': ['Love has gone a bit feral.', 'Jealousy, fixation and tests of loyalty. Someone checks someone’s phone.'],
  'Mars Jupiter': ['Everyone is certain they’re right and has energy to prove it.', 'People overreach, pick big fights and take silly risks.'],
  'Mars Saturn': ['One foot on the gas, one foot on the brake.', 'Effort goes nowhere. People are resentful, stiff and quietly furious.'],
  'Mars Uranus': ['Somebody is going to snap, and something is going to break.', 'Sudden outbursts, accidents and reckless decisions.'],
  'Mars Neptune': ['All the fight has drained out of everyone.', 'People are passive-aggressive, unmotivated or chasing the wrong target.'],
  'Mars Pluto': ['Nobody is prepared to lose this argument.', 'Rage, ultimatums and grudges. People push far past the point.'],
  'Jupiter Saturn': ['Hope and caution are in a stalemate.', 'People can’t decide whether to expand or hunker down.'],
  'Jupiter Uranus': ['The whole world wants a fresh start by Friday.', 'Big leaps, sudden breaks and unlikely luck.'],
  'Jupiter Neptune': ['Wishful thinking is at flood level.', 'People believe what they want to. Big promises, vague plans.'],
  'Jupiter Pluto': ['Ambition has lost its manners.', 'People push big agendas and won’t take no.'],
  'Saturn Uranus': ['The old rules and the new ones are fighting.', 'Tension between keeping things and blowing them up.'],
  'Saturn Neptune': ['What was solid isn’t, and that’s tiring.', 'Disillusionment. People question what they’ve been working towards.'],
  'Saturn Pluto': ['The pressure is structural. It isn’t just you.', 'Grim determination. People feel trapped by systems and obligations.'],
  'Uranus Neptune': ['Collective weirdness is in the water.', 'A generation-wide sense that reality is shifting.'],
  'Uranus Pluto': ['Upheaval is the background noise.', 'Deep, impersonal pressure to change everything.'],
  'Neptune Pluto': ['Something very slow is moving underneath it all.', 'A change so gradual nobody can name it.'],
};
const moonPairs = {
  Mercury: ['Heads and hearts are talking over each other.', 'People say what they feel before they know what it is.'],
  Venus: ['Everyone needs a bit more tenderness than usual.', 'People are soft, needy and prone to snacks.'],
  Mars: ['Short fuses, for a few hours only.', 'People take things personally and respond at once.'],
  Jupiter: ['Feelings are coming in extra large.', 'People overreact, mostly cheerfully.'],
  Saturn: ['A cold little cloud is passing over.', 'People feel lonely, guilty or unsupported for a few hours.'],
  Uranus: ['Moods are jumping like a scratched record.', 'People cancel, blurt and need space right now.'],
  Neptune: ['A few hours of emotional fog.', 'People are weepy, dreamy and not listening.'],
  Pluto: ['Small feelings have large roots today.', 'People go intense over something minor.'],
};
// New moon, first quarter, full moon, last quarter. before and after are for the days either side.
const quarters = [
  { title: 'New moon', excuse: 'The Moon has gone dark and taken everyone’s energy with it.', before: 'The Moon has nearly run out, and so has everyone’s battery.', after: 'The Moon has only just come back on. Give people a day or two.', people: 'People are flat, inward and hard to reach. It’s the low tide of the month: tiredness and doubt are normal, and so is wanting to be alone.', advice: 'Rest. Start something small and tell no one.' },
  { title: 'First quarter moon', excuse: 'The half moon is picking fights with everyone’s plans.', before: 'The half moon is close, and patience is thinning.', after: 'The half moon has just passed, and the friction is still in the air.', people: 'What felt easy last week now meets resistance. People are impatient and force decisions.', advice: 'Fix the obstacle, not the person standing near it.' },
  { title: 'Full moon', excuse: 'It’s a full moon. Nobody is themselves.', before: 'The full moon is nearly here. The spilling over has started early.', after: 'You’re in the hangover of the full moon.', people: 'Feelings peak and spill. People sleep badly, overshare, cry, propose and break up. Whatever was simmering is now visible to everyone.', advice: 'Believe about half of what you hear. Decide in three days.' },
  { title: 'Last quarter moon', excuse: 'The Moon is clearing out its cupboards, and so is everyone else.', before: 'The Moon is winding down, and so is everyone’s tolerance.', after: 'The half moon has just passed, and people are still shedding things.', people: 'People are done with things. Expect resignations, quiet resentment and late-night tidying.', advice: 'Let something go before it’s taken from you.' },
];
const houses = ['self and first impressions', 'money and possessions', 'siblings, neighbours and messages', 'home and family', 'romance, play and children', 'work, health and routine', 'partners and open enemies', 'debts, intimacy and endings', 'travel, study and belief', 'career and reputation', 'friends and groups', 'secrets, sleep and solitude'];
const phases = ['new moon', 'first quarter', 'full moon', 'last quarter', 'waxing crescent', 'waxing gibbous', 'waning gibbous', 'waning crescent'];
const verbs = { 0: 'conjunct', 60: 'sextile', 90: 'square', 120: 'trine', 180: 'opposite' };
const aspects = { 0: 'Conjunction', 60: 'Sextile', 90: 'Square', 120: 'Trine', 180: 'Opposition' };
const kinds = { total: 'total', partial: 'partial', annular: 'annular', penumbral: 'penumbral' }, types = { lunar: 'lunar', solar: 'solar' };
const numbers = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const elements = { fire: 'fire', earth: 'earth', air: 'air', water: 'water' }, modes = { cardinal: 'cardinal', fixed: 'fixed', mutable: 'mutable' };

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const name = (b) => bodies[b].name;
const the = (b) => (['Sun', 'Moon', 'North Node'].includes(b) ? `the ${name(b)}` : name(b));
const The = (b) => cap(the(b));
const aspect = (a, angle, b) => `${name(a)} ${verbs[angle]} ${name(b)}`;
const eclipse = (e) => `${kinds[e.kind]} ${types[e.type]} eclipse`;

// Who the headline blames. c.who is a body, or one of the names below.
const culprit = (c) => ({ eclipse: 'the eclipse', newmoon: 'the new moon', fullmoon: 'the full moon', retrogrades: 'all these retrogrades', sign: signs[c.sign] }[c.who] || (c.with ? `${the(c.who)} and ${the(c.with)}` : the(c.who)));

// What to do about a thing, by where it lands counted from the reader's own sign. The first is for days when nothing much is going on.
const yours = ['Nothing’s out to get you today.', 'Be nice to yourself today.', 'Let the big purchase wait.', 'Reread texts before you send them.', 'Give your family some slack.', 'Let romance be a bit weird today.', 'Slow down and eat a real meal.', 'Go easy on whoever’s closest.', 'Leave old business alone today.', 'Leave extra time to get places.', 'Keep work simple today.', 'Let your friends be flaky.', 'Go to bed early.'];
// And what's going well, counted the same way. Anything personal says what to do, then what's good.
const ups = ['', 'And you’ve got charm to spare.', 'Money is being kind to you.', 'A good conversation is coming.', 'Home is your safe spot.', 'Fun is looking for you.', 'Small routines will feel great.', 'Someone’s on your side.', 'It’s a good day to let things go.', 'Something new will cheer you up.', 'Your work is getting noticed.', 'Friends are your bright spot.', 'Rest will really work tonight.'];
const a = (s) => `${/^[AEIOU]/.test(signs[s]) ? 'an' : 'a'} ${signs[s]}`;

export default {
  locale: 'en',
  ui: null, // the English is already in index.html
  signs, bodies, houses, cap, list,
  labels: { Eclipse: 'Eclipse', Retro: 'Retrogrades', Earth: 'You' },

  // ---- dates, as they read inside a sentence ----
  todayAt: (time) => `today at ${time}`,
  onDay: (date) => date,

  // ---- moods and troubles ----
  moods: { M: 'Mishaps', D: 'Delays', P: 'Money woes', U: 'Surprises', E: 'Endings', L: 'Longing', S: 'Sadness', F: 'Fatigue', C: 'Confusion', X: 'Anxiety', A: 'Anger', V: 'Mood swings' },
  // p and f are the strongest mood and event, or null when there's nothing much.
  claim: (p, f) => `People are ${{ L: 'pining for someone', S: 'heavy-hearted', F: 'worn out', C: 'not making sense', X: 'on edge', A: 'short-tempered', V: 'all over the place' }[p] || 'mostly fine'}, and ${{ M: 'things keep breaking', D: 'everything is running late', P: 'money is slippery', U: 'nothing is going to plan', E: 'something is ending' }[f] || 'fate is minding its own business'}.`,
  score: (mood, v, usual) => `${mood}, ${v} out of 100${usual === null ? '' : `, usually ${usual}`}`,
  // Tap a mood or a trouble and this says what to do about it. Two short lines on a phone.
  remedies: { M: 'Things are breaking? Slow down, use the old mug and save your work.', D: 'Nothing’s moving? Bring a snack and a book. It’s not you.', P: 'Money’s slippery? Sleep on it. The cart will still be there.', U: 'Plans fell apart? Keep one small thing the same today.', E: 'Something’s ending? Keep the good part. Write it down.', L: 'Missing someone? Text a friend who always texts back.', S: 'Feeling low? Go outside for ten minutes. Count that as a win.', F: 'Worn out? Do one thing, then stop. Rest counts.', C: 'Foggy? Write it down and decide tomorrow.', X: 'On edge? Breathe out slowly, then do something with your hands.', A: 'Tempers up? Take a walk before you reply.', V: 'All over the place? Eat something. Then see how you feel.', sleep: 'Slept badly? Easy tasks today, and an early night.', said: 'Said the wrong thing? A short sorry fixes most of it.', ignored: 'Feeling ignored? They’re foggy, not cold. Ask them something small.', work: 'Work’s a mess? Pick the one thing that matters. Leave the rest.' },
  troubleGroups: ['Me', 'Other people', 'Life'],
  troubles: { X: 'I’m on edge', S: 'Sad for no reason', F: 'So tired', C: 'Can’t think straight', sleep: 'Bad sleep, odd dreams', said: 'I said the wrong thing', V: 'People are being weird', A: 'Everyone’s angry', L: 'My ex texted', ignored: 'I feel ignored', M: 'Everything’s breaking', D: 'Nothing is moving', P: 'Money trouble', U: 'My plans fell apart', E: 'Something ended', work: 'Work is a mess' },

  // ---- the things you can blame. Each gives a title, an excuse, how people act, advice and the technical version ----
  causes: {
    eclipse: ({ e, when }) => ({
      title: `${cap(eclipse(e))} in ${signs[e.sign]}`,
      excuse: when < 0 ? 'An eclipse is coming, and everyone is bracing without knowing why.' : when > 0 ? 'You’re still in the wash of an eclipse. Things are settling where they landed.' : 'It’s an eclipse. All bets are off.',
      people: 'Eclipses are astrology’s plot twists. People leave, arrive, confess and collapse. Events feel fated, sleep is poor, and nobody behaves to pattern for about two weeks either side.',
      advice: 'Watch what gets revealed. Don’t force anything.',
      term: `A ${eclipse(e)} at ${signs[e.sign]}, close to the lunar nodes.`,
    }),
    // when: exact, before, after or far
    phase: ({ quarter, sign, when, phase, isSuper, angle, lit, km }) => {
      const q = quarters[quarter];
      return {
        title: when === 'exact' ? `${isSuper ? `Super ${q.title.toLowerCase()}` : q.title} in ${signs[sign]}` : when === 'far' ? cap(phases[phase]) : `${q.title} ${when === 'before' ? 'approaching' : 'just passed'}`,
        excuse: when === 'far' ? 'The Moon is between its big moments, so it can only take partial credit.' : when === 'exact' ? q.excuse : q[when],
        people: q.people, advice: q.advice,
        term: `The Moon is ${angle}° ahead of the Sun and ${lit}% lit.${isSuper ? ` At ${km} km away at the exact phase, it counts as a supermoon.` : ''}`,
      };
    },
    // state: toRetro, inRetro, toDirect, inDirect (about to turn or just turned), shadowBefore, shadowAfter, retrograde, slowing
    retro: ({ body, state, startsLater, endsLater, from, to }) => {
      const n = name(body), turning = /^(to|in)(Retro|Direct)$/.test(state);
      return {
        title: `${n} ${{ toRetro: 'is about to turn retrograde', inRetro: 'has just turned retrograde', toDirect: 'is about to turn direct', inDirect: 'has just turned direct', shadowBefore: 'is in its retrograde shadow', shadowAfter: 'is in its retrograde shadow', retrograde: 'is retrograde', slowing: 'is slowing down' }[state]}`,
        excuse: state === 'shadowBefore' ? `${n} hasn’t turned yet, but it’s already walking over the ground it will trip on.` : state === 'shadowAfter' ? `${n} is direct again, but it’s still cleaning up its own mess.` : retro[body].excuse,
        people: retro[body].people, advice: retro[body].advice,
        term: `${turning ? 'A planet is said to be strongest when it stations, meaning it appears to stand still before changing direction. ' : ''}${n} ${startsLater ? 'stations' : 'stationed'} retrograde at ${from.deg}° ${signs[from.sign]} and ${endsLater ? 'stations' : 'stationed'} direct at ${to.deg}° ${signs[to.sign]}. It rules ${bodies[body].rules}.`,
      };
    },
    pileup: ({ planets }) => ({
      title: `${cap(numbers[planets.length])} planets are retrograde at once`,
      excuse: 'When this much of the sky runs backwards, forward motion is a lot to ask.',
      people: `${list(planets.map(name))} are all in reverse. Life feels like admin: everything returns for a second look and progress stalls.`,
      advice: 'Redo, repair and revisit. Launch later.',
      term: 'Outer planets spend about five months of every year retrograde, so three at once is common. Five or more is rarer.',
    }),
    // pair is the key into pairs, or null for the Moon (a) with b
    aspect: ({ a, b, pair, angle, hard, orb, applying }) => {
      const p = pair ? pairs[pair] : moonPairs[b];
      return {
        title: aspect(a, angle, b),
        excuse: hard ? p[0] : `${The(a)} and ${the(b)} are getting along, which lends everyone some ${bodies[b].gift}.`,
        people: hard ? p[1] : `An easy angle between ${bodies[a].noun} and ${bodies[b].noun}. It takes the edge off.`,
        advice: !hard ? 'Use it while it lasts.' : pair ? 'Name the tension out loud before it picks its own way out.' : 'Wait a few hours. It moves on quickly.',
        term: `${aspects[angle]} (${angle}°), ${orb}° from exact and ${applying ? 'applying, so it’s still building' : 'separating, so it’s fading'}.`,
      };
    },
    moonSign: ({ sign, mode, element, ruler }) => ({
      title: `Moon in ${signs[sign]}`, excuse: `The mood of the day is ${ways[sign]}.`, people: moons[sign],
      advice: 'The Moon changes sign every two and a half days, so this passes soon.',
      term: `A ${modes[mode]} ${elements[element]} sign ruled by ${the(ruler)}.`,
    }),
    outOfBounds: ({ dec, north, max }) => ({
      title: 'Moon out of bounds', excuse: 'The Moon has strayed past the Sun’s limits, and moods have followed it.',
      people: 'People do things they’d normally talk themselves out of. Emotional rules feel optional.',
      advice: 'Enjoy the odd behaviour. Don’t set policy by it.',
      term: `The Moon’s declination is ${dec}° ${north ? 'north' : 'south'}, beyond the Sun’s maximum of ${max}°.`,
    }),
    firstDegree: ({ body, sign, deg, speed }) => ({
      title: `${name(body)} at the first degree of ${signs[sign]}`, excuse: `${The(body)} has changed its clothes, and everyone is getting used to the outfit.`,
      people: `${cap(bodies[body].rules)} now come across as ${ways[sign]}.`, advice: 'Give it a few days before you decide you hate it.',
      term: `An ingress, at ${deg}° ${signs[sign]}, moving ${speed}° a day.`,
    }),
    lastDegree: ({ body, sign, deg }) => ({
      title: `${name(body)} on the last degree of ${signs[sign]}`, excuse: 'This is the anaretic degree, where everything feels like the final hour before a deadline.',
      people: `${cap(bodies[body].rules)} feel urgent and unfinished.`, advice: 'The urgency is borrowed. Finish one thing.',
      term: `The 29th, or anaretic, degree: ${deg}° ${signs[sign]}.`,
    }),
    stellium: ({ planets, sign }) => ({
      title: `${cap(numbers[planets.length])} planets crowded into ${signs[sign]}`, excuse: `The whole sky is being ${ways[sign]}.`,
      people: `${list(planets.map(name))} are all in ${signs[sign]}. Everyone is leaning the same way, and it’s too much.`,
      advice: 'Do the opposite of the room for an hour.', term: 'This is a stellium: four or more bodies in one sign.',
    }),
    voidMoon: ({ sign, next, by }) => ({
      title: 'Moon void of course', excuse: 'The Moon is between appointments, so nothing anyone does right now will stick.',
      people: 'People drift, forget why they came in and start things that go nowhere. Meetings held now get held again.',
      advice: `Wait until the Moon enters ${signs[next]}.`,
      term: `The Moon has made its last major aspect in ${signs[sign]}${by ? `, to ${the(by)}` : ''}, and hasn’t yet reached ${signs[next]}.`,
    }),
  },

  // ---- the first screen and the evidence ----
  page: {
    brand: 'Blame the Sky',
    blame: (c) => `Blame ${culprit(c)}`,
    ownIt: ['You may have to own this one.', 'The sky has almost nothing on it today.'],
    trim: /^(.*?)\. It’s a full moon\. /, // the title has just said so
    onEarth: 'Probably something on Earth.',
    guilt: ['Seen in the area', 'Likely accomplice', 'Very suspicious', 'Prime suspect', 'Caught red-handed'],
    eases: (when) => `Eases ${when}.`, easesTomorrow: 'Eases tomorrow.',
    clear: 'I checked. The sky is clear. This one might be on me.',
    excuse: (day, title, excuse, eases) => `I can’t be held responsible for ${day || 'today'}. ${title}. ${excuse} ${eases}`.trim(),
    yourSign: 'Your sign',
    yours, ups, goodDay: (a) => `Good day for ${list(a)}.`, planAhead: 'Plan ahead',
    iAm: (me) => `Also, I’m ${a(me)}.`,
    guessHint: 'Pick two or more and I’ll guess your sign.', guess: (s) => `You sound like ${a(s)}.`,
    guessRight: (s) => `${signs[s]}. Knew it.`, guessWrong: (s) => `${signs[s]}? You hide it well.`, guessKnown: (s) => `Read for ${a(s)}.`,
    copy: 'Copy this excuse', copied: 'Copied', copyPrompt: 'Copy your excuse:',
    act: 'How people act:', advice: 'What to do:', when: 'When:', fromTo: (a, b) => `${a} to ${b}.`, terms: 'In astrology terms:',
    showMore: (n) => `Show ${n} more`,
    earth: ['Something on Earth', 'Sleep, lunch, or a thing somebody actually said.', 'This is what’s left over if none of the top three suspects did it. Astrology rates it low. Astrology would.'],
    fullMoon: 'Full moon?',
    fullNow: (when) => `Yes. It’s exact ${when}.`,
    fullSoon: (n) => `Nearly. It’s ${n === 1 ? 'tomorrow' : 'in two days'}.`,
    fullPast: (n) => `Just missed it. It was ${['earlier today', 'yesterday', 'two days ago'][n]}.`,
    fullNo: (phase, n, date) => `No, it’s a ${phases[phase]}. The next full moon is in ${n} days, on ${date}.`,
    mercury: 'Mercury retrograde?', mercuryYes: (when) => `Yes, until ${when}.`, mercuryNo: (when) => `No, Mercury has an alibi. It next turns on ${when}.`,
    others: 'Other retrogrades?', othersYes: (rs) => `Yes: ${list(rs.map((r) => `${name(r.body)} (until ${r.until})`))}.`, othersNo: 'None. Everything else is moving forwards.',
    eclipse: 'Eclipse?', eclipseYes: (e, when) => `Yes, it’s eclipse season. ${cap(eclipse(e))}, ${when}.`, eclipseNo: (when) => `Not until ${when}.`,
  },

  // ---- the weather ahead ----
  weather: {
    levels: ['Calm', 'Mild', 'Bumpy', 'Rough', 'Brutal'],
    bands: { AV: 'Tempers', XC: 'Nerves', PE: 'Losses', LS: 'Heartache', FD: 'Drag', MU: 'Chaos' },
    span: (a, b) => `${a} to ${b}`,
    nothing: 'Nothing much to blame',
    mostly: (title, band) => `${title}. Mostly ${band.toLowerCase()}.`,
    calmest: (date) => `Calmest: ${date}`, calmAdvice: 'Schedule the difficult conversation for then.',
    phase: (q, e) => `${cap(phases[q])}${e ? `, with a ${eclipse(e)}` : ''}`,
    phaseOn: (q, sign, date, e) => `${cap(phases[q])} in ${signs[sign]}, ${date}${e ? `, with a ${eclipse(e)}` : ''}`,
    retrograde: (b) => `${name(b)} retrograde`,
    day: 'Forecast day', read: 'Read this day', open: (month) => `Open ${month}`,
    stacked: 'Taller means rougher. Tap a band to see it alone.', alone: (band) => `Just ${band.toLowerCase()}, 0 to 100. Tap again for all.`, smoothed: 'Smoothed over a week.',
  },

  // ---- the moving map ----
  // ---- the planner. tips go fire, earth, air, water: the kind of sign the Moon is in ----
  plan: {
    title: 'Plan my month', done: 'Done', again: 'Tap again to add another.', intro: 'Tap what you’ve got coming up. Tap again to add another.',
    kinds: { meeting: 'Important meeting', talk: 'Hard conversation', start: 'Start something', fix: 'Repairs, updates', solo: 'Solo work', creative: 'Make something', chores: 'Laundry, chores', shop: 'Big shopping', cook: 'Cook a lot', friends: 'See friends', party: 'Host a party', date: 'Date night' },
    nouns: { meeting: 'meetings', talk: 'hard conversations', start: 'starting things', fix: 'repairs', solo: 'solo work', creative: 'making things', chores: 'chores', shop: 'shopping', cook: 'cooking', friends: 'seeing friends', party: 'a party', date: 'a date' },
    fits: ['Rough', 'Meh', 'Fine', 'Good', 'Best'], shade: (k) => `Greener days are better for ${k}.`, shadeAll: 'Greener days are gentler.',
    hint: 'Each thing goes on the best day left. Tap any day to see what it’s good for.',
    count: (n) => `${n} planned`, full: (k) => `No days left for ${k}. Free one up and try again.`,
    why: (moon, low) => `${moon === null ? '' : `The Moon is in ${signs[moon]}, which helps. `}${low.length ? `${cap(list(low))}.` : moon === null ? 'It’s the best day left.' : ''}`,
    low: { M: 'things aren’t breaking', D: 'things are moving', P: 'money is steady', U: 'plans are holding', E: 'nothing’s falling apart', L: 'hearts are settled', S: 'spirits are up', F: 'people have energy', C: 'heads are clear', X: 'nerves are calm', A: 'tempers are calm', V: 'moods are steady' },
    idle: (from, to) => `The Moon is idle ${from && to ? `from ${from} to ${to}` : from ? `from ${from} on` : to ? `until ${to}` : 'all day'}. ${from || to ? 'Start outside that if you can.' : 'Keep it low-key.'}`,
    expect: 'What to expect:', tip: 'Tip:', whyLabel: 'Why:', good: 'Good for:', easy: 'Go easy on:',
    cant: 'Can’t that day', can: 'That day works after all', remove: 'Remove', here: 'Move it here',
    list: 'Your plan', empty: 'Nothing yet.', typical: 'Fill in a typical month', clear: 'Start over',
    week: 'The next seven days', moods: 'Your week in moods', moodsNote: 'Darker is stronger. Plan around the dark squares.', today: 'Today',
    steps: ['very low', 'low', 'medium', 'high', 'very high'],
    tips: {
      meeting: ['Keep it short and go first. They’ll decide fast.', 'Bring numbers and snacks. Nobody will be rushed.', 'Have an agenda, or you’ll get nine good tangents.', 'Ask how people are before you ask for anything.'],
      talk: ['Say it in one sentence, then stop. Walk while you talk.', 'Be specific about what you want to change.', 'Talk it through in person. Texts will multiply.', 'Start with what you like about them. Bring tissues.'],
      start: ['Press go before you’ve finished worrying.', 'Start with the boring foundation. It’ll last.', 'Tell three people. One of them can help.', 'Begin quietly. Let it be bad for a week.'],
      fix: ['Back up first. You’ll want to rush.', 'Great for the tedious fix you keep putting off.', 'Read the manual. Today it makes sense.', 'Check for leaks, in pipes and in software.'],
      solo: ['Set a timer and race it.', 'Phone in a drawer. One long stretch.', 'Write, outline, clear your inbox. Skip the deep stuff.', 'Headphones, a blanket and one hard problem.'],
      creative: ['Make it big and fast. Fix it later.', 'Use your hands: clay, wood, bread.', 'Write, or make it with a friend.', 'Music on, lights low, no plan.'],
      chores: ['Loud music, twenty minutes, done.', 'Do the big wash and the cupboard of shame.', 'Call someone and fold while you talk.', 'Wash the sheets. Mop. Water wants to help.'],
      shop: ['Bring a list. You’ll want the red one.', 'Good day for things that last: shoes, pans, a mattress.', 'Compare three, then ask a friend.', 'Eat first. Don’t buy anything because it looked lonely.'],
      cook: ['Chilli, curry, anything on a grill.', 'Roast roots, bake bread, fill the freezer.', 'Lots of small things: salads, wraps, dips.', 'Soup. A big one. Make extra for someone.'],
      friends: ['Do something: bowling, a hike, a silly bet.', 'Good food, comfy chairs. Nobody will want to leave.', 'A café or a board game. They’re here to talk.', 'Somewhere near water, or somebody’s sofa.'],
      party: ['Somewhere with room to dance. Spicy food. Someone will make a speech.', 'At home, with far too much food. They’ll arrive late and stay later.', 'Mix your friend groups. Finger food, no seating plan.', 'Low lights, a good playlist, a pot of something warm. Expect hugs in the kitchen.'],
      date: ['Try something neither of you is good at.', 'A proper dinner. Order dessert.', 'A bookshop, then a drink. Ask odd questions.', 'Cook together, or walk by the water.'],
    },
    expects: moons,
  },

  sky: {
    play: 'Play', pause: 'Pause', retrograde: 'retrograde',
    back: (b, sign, from, to) => `${name(b)} is retrograde in ${signs[sign]} from ${from} to ${to}.`,
    forward: (b, sign, next) => `${name(b)} is moving forwards through ${signs[sign]}. It next turns retrograde on ${next || 'a later date'}.`,
    earth: 'This is the view astrology uses, with Earth standing still. The pink part of each loop is where the planet slides backwards against the signs.',
    sun: (b, inner) => `From the Sun, nothing ever reverses. ${inner ? `${name(b)} laps Earth on the inside track` : `Earth laps ${name(b)} on the inside track`}, and the line of sight between them swings backwards as it passes.`,
  },

  // ---- the full chart ----
  chart: {
    aspect,
    wheel: 'Zodiac wheel. Every position is listed below.',
    angles: ['ASC', 'DSC', 'MC', 'IC'],
    intro: (date) => `${date}. Tropical zodiac, seen from the centre of the Earth.`,
    hard: 'Hard aspects', easy: 'Easy aspects',
    rising: (sign, asc, mc) => `<strong>${signs[sign]} is rising</strong> at ${asc}, with the Midheaven at ${mc}. Houses are whole sign. First impressions right now are ${ways[sign]}.`,
    locate: 'Use my location for rising sign and houses', stays: 'Your location stays in this browser.', asking: 'Asking your browser for a location…',
    noLocation: 'This browser can’t share a location, so there are no houses.', refused: 'No location was shared. Allow location for this site in your browser settings, then try again.',
    reading: 'The reading',
    sunMoon: (sun, moon, phase, lit) => `The Sun is in ${signs[sun]}, so the season as a whole is ${ways[sun]}. The Moon is in ${signs[moon]}, a ${phases[phase]}, ${lit}% lit. ${moons[moon]}`,
    balance: (el, n, missing, mode) => `${cap(elements[el])} leads with ${n} of the ten planets, which makes people ${{ fire: 'impulsive and loud', earth: 'practical and slow to budge', air: 'talkative and hard to pin down', water: 'emotional and easily soaked' }[el]}. ${missing.length ? `There’s no ${list(missing.map((m) => elements[m]))} at all, so ${list(missing.map((m) => ({ fire: 'motivation', earth: 'common sense', air: 'perspective', water: 'sympathy' }[m])))} may be in short supply. ` : ''}The dominant mode is ${modes[mode]}, so people are ${{ cardinal: 'starting things', fixed: 'refusing to move', mutable: 'changing their minds' }[mode]}.`,
    retro: (bs) => (!bs.length ? 'Nothing is retrograde. That excuse isn’t available.' : `${list(bs.map(name))} ${bs.length > 1 ? 'are' : 'is'} retrograde, which turns ${bs.length > 1 ? 'their' : 'its'} business inward and backward: ${list(bs.slice(0, 3).map((b) => bodies[b].noun))} ${bs.length > 1 ? 'are' : 'is'} up for review.`),
    voidNow: (end) => `The Moon is void of course until ${end}.`,
    voidNext: (start, startTime, endDay, endTime) => `The Moon next goes void of course ${start}, ${startTime} to ${endDay}, ${endTime}.`,
    helping: 'What’s helping:',
    yours: (me) => `For ${signs[me]}`, yoursIntro: (me) => `Count from ${signs[me]} to each planet, and you get the part of your life it’s in.`,
    placements: 'Placements', retrograde: 'retrograde', inSign: (b, sign) => `${name(b)} in ${signs[sign]}`, house: (n) => `, house ${n}`,
    // dignity: domicile, exaltation, detriment, fall or null
    placement: (b, sign, house, dignity) => `${bodies[b].feel} ${ways[sign]}. ${The(b)} rules ${bodies[b].rules}${house ? `, and it’s in the house of ${houses[house - 1]}` : ''}.${dignity ? ` ${The(b)} is in ${dignity} here: ${{ domicile: 'at home and at full strength', exaltation: 'an honoured guest, on its best behaviour', detriment: 'far from home and working badly', fall: 'ignored and resentful about it' }[dignity]}.` : ''}`,
    aspects: 'Aspects', orb: (orb, applying) => `, orb ${orb}, ${applying ? 'applying' : 'separating'}`,
    chiron: (b, hard) => `${cap(bodies[b].rules)} ${hard ? 'press on old wounds' : 'help old wounds close'}.`,
    isPhase: (phase) => `This is the Moon’s phase: ${phases[phase]}.`, background: 'A background influence.',
    positions: 'Exact positions', columns: ['Body', 'Longitude', 'Latitude', 'Declination', 'Daily motion'], mean: 'North Node and Lilith are the mean points.',
  },
};

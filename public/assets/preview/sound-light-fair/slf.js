(() => {
'use strict';
/* Drawn gear, 200x200 each. --c main colour, --d dark. */
const GEAR={
keys:()=>{let k='';for(let i=0;i<14;i++)k+=`<path d="M${17+i*12} 92h11v38h-11z" fill="#fff"/>`;for(let i=0;i<13;i++)if(![2,6,9,13].includes(i))k+=`<path d="M${25+i*12} 92h7v23h-7z" fill="#17151f"/>`;return `<path d="M52 136l96 54M148 136l-96 54" stroke="#17151f" stroke-width="8" stroke-linecap="round"/><rect x="8" y="62" width="184" height="76" rx="9" fill="var(--c)"/><rect x="8" y="62" width="184" height="24" rx="9" fill="var(--d)"/><rect x="78" y="67" width="42" height="13" rx="3" fill="#ffc933"/><g fill="#fff"><circle cx="24" cy="74" r="5"/><circle cx="40" cy="74" r="5"/><circle cx="56" cy="74" r="5"/><circle cx="140" cy="74" r="4"/><circle cx="154" cy="74" r="4"/><circle cx="168" cy="74" r="4"/></g>${k}`},
guitar:()=>`<g transform="rotate(24 100 100)"><path d="M92 4h20l5 8-3 22H90l-4-22z" fill="var(--d)"/><g fill="#ffc933"><circle cx="86" cy="12" r="4"/><circle cx="86" cy="22" r="4"/><circle cx="118" cy="12" r="4"/><circle cx="118" cy="22" r="4"/></g><path d="M93 32h16v92H93z" fill="#5a3517"/><path d="M93 46h16M93 58h16M93 70h16M93 81h16M93 91h16M93 100h16" stroke="#e8dcc0" stroke-width="2"/><path d="M70 98c4 0 6 12 16 13l28-1c8-2 4-16 13-20 10-4 13 6 8 18-5 11-3 17 3 27 10 18 4 49-17 58-18 7-37 5-49-3-20-13-20-38-10-54 6-10 4-15-1-23-4-9 1-15 9-15z" fill="var(--c)"/><path d="M80 118h46c3 10 1 40-12 44-16 4-36-4-36-20 0-9 5-14 2-24z" fill="#fff"/><path d="M87 124h28v7H87zM87 138h28v7H87zM87 153h28v8H87z" fill="#17151f"/><g fill="var(--d)"><circle cx="122" cy="166" r="5"/><circle cx="112" cy="174" r="5"/></g><path d="M97 14v143M101 14v143M105 14v143" stroke="#f6f0e0" stroke-width="1"/></g>`,
drums:()=>`<g stroke="#17151f" stroke-width="4" stroke-linecap="round"><path d="M28 54v134M172 44v144M28 178l-14 14M28 178l14 14M172 178l-14 14M172 178l14 14"/></g><ellipse cx="28" cy="52" rx="27" ry="6" fill="#ffc933" transform="rotate(-9 28 52)"/><ellipse cx="172" cy="42" rx="27" ry="6" fill="#ffc933" transform="rotate(9 172 42)"/><g><path d="M48 62h44v32H48zM108 62h44v32h-44z" fill="var(--c)"/><ellipse cx="70" cy="62" rx="22" ry="7" fill="#fff"/><ellipse cx="130" cy="62" rx="22" ry="7" fill="#fff"/><path d="M48 90h44v5H48zM108 90h44v5h-44z" fill="var(--d)"/></g><circle cx="100" cy="142" r="50" fill="var(--d)"/><circle cx="100" cy="142" r="44" fill="var(--c)"/><circle cx="100" cy="142" r="38" fill="#fff"/><circle cx="100" cy="142" r="14" fill="#ffc933"/><path d="M12 122h40v26H12z" fill="var(--c)"/><ellipse cx="32" cy="122" rx="20" ry="6" fill="#fff"/><path d="M12 144h40v5H12zM20 149h4v42h-4zM40 149h4v42h-4z" fill="var(--d)"/><path d="M148 116h42v44h-42z" fill="var(--c)"/><ellipse cx="169" cy="116" rx="21" ry="6" fill="#fff"/><path d="M148 156h42v5h-42zM153 161h4v30h-4zM182 161h4v30h-4z" fill="var(--d)"/>`,
mic:()=>`<path d="M104 70L66 188" stroke="#17151f" stroke-width="7"/><ellipse cx="66" cy="190" rx="40" ry="8" fill="#17151f"/><g transform="rotate(38 118 60)"><path d="M104 62h28l-6 92h-16z" fill="var(--c)"/><path d="M103 56h30v10h-30z" fill="#ffc933"/><circle cx="118" cy="34" r="25" fill="var(--d)"/><path d="M96 24h44M93 35h50M97 46h42M106 12v44M118 9v50M130 12v44" stroke="#fff" stroke-width="2" opacity=".55"/><path d="M113 78h10v18h-10z" fill="#fff"/></g>`,
speaker:()=>`<rect x="48" y="4" width="104" height="188" rx="8" fill="var(--d)"/><rect x="55" y="11" width="90" height="174" rx="5" fill="var(--c)"/><circle cx="100" cy="48" r="25" fill="#17151f"/><circle cx="100" cy="48" r="12" fill="#ffc933"/><circle cx="100" cy="128" r="41" fill="#17151f"/><circle cx="100" cy="128" r="30" fill="#3a3648"/><circle cx="100" cy="128" r="13" fill="#ffc933"/><g fill="#fff"><circle cx="63" cy="19" r="3"/><circle cx="137" cy="19" r="3"/><circle cx="63" cy="177" r="3"/><circle cx="137" cy="177" r="3"/></g>`,
light:()=>`<path d="M20 14h160v10H20z" fill="#17151f"/><path d="M34 24l16 16M66 24L50 40M134 24l16 16M166 24l-16 16" stroke="#17151f" stroke-width="5"/><path d="M58 112L18 196h110z" fill="#ffc933" opacity=".85"/><path d="M72 40h56v12H72z" fill="#17151f"/><g transform="rotate(20 100 78)"><rect x="66" y="50" width="68" height="60" rx="10" fill="var(--c)"/><path d="M62 106h76v13H62z" fill="var(--d)"/><path d="M78 60h44v6H78zM78 72h44v6H78z" fill="#fff"/></g>`,
mixer:()=>{let f='';for(let i=0;i<7;i++){const y=[120,136,112,128,144,118,130][i];f+=`<path d="M${33+i*21} 106h4v58h-4z" fill="var(--d)"/><rect x="${28+i*21}" y="${y}" width="14" height="10" rx="2" fill="#fff"/><circle cx="${35+i*21}" cy="66" r="6" fill="#ffc933"/><circle cx="${35+i*21}" cy="86" r="6" fill="#fff"/>`}return `<path d="M16 34h168l10 146H6z" fill="var(--c)"/><path d="M16 34h168l1 16H15z" fill="var(--d)"/>${f}`},
phones:()=>`<path d="M36 118c-6-120 134-120 128 0" fill="none" stroke="var(--d)" stroke-width="16"/><path d="M44 86c10-62 102-62 112 0" fill="none" stroke="#ffc933" stroke-width="6"/><rect x="20" y="98" width="42" height="72" rx="19" fill="var(--c)"/><rect x="138" y="98" width="42" height="72" rx="19" fill="var(--c)"/><rect x="52" y="104" width="16" height="60" rx="8" fill="#17151f"/><rect x="132" y="104" width="16" height="60" rx="8" fill="#17151f"/>`};
const gear=(k,c,d,w='100%',h=w)=>`<svg aria-hidden="true" viewBox="0 0 200 200" width="${w}" height="${h}" style="--c:${c};--d:${d}">${GEAR[k]()}</svg>`;
/* What the concept starts with. "Reset to samples" in the dashboard brings all of this back.
   People and past fairs come from the fair's own public posts. Stores, sponsor, times and rooms are samples. */
const TYPES = {
  sound:   { n: 'Sound',    g: 'mixer',   store: 'Sound systems' },
  drums:   { n: 'Drums',    g: 'drums',   store: 'Drums' },
  guitar:  { n: 'Guitar',   g: 'guitar',  store: 'Guitars' },
  bass:    { n: 'Bass',     g: 'guitar',  store: 'Bass' },
  keys:    { n: 'Keyboard', g: 'keys',    store: 'Keyboards' },
  vocals:  { n: 'Vocals',   g: 'mic',     store: 'Microphones' },
  lights:  { n: 'Lights',   g: 'light',   store: 'Stage lights' },
  talk:    { n: 'Talk',     g: 'phones',  store: 'Headphones' },
  worship: { n: 'Worship',  g: 'mic',     store: 'Worship' },
};
const TEACH = ['sound', 'drums', 'guitar', 'bass', 'keys', 'vocals', 'lights'];
const DAYS = ['Friday', 'Saturday', 'Sunday'];

const SAMPLE = {
  v: 1,
  fair: {
    name: 'Sound & Light Fair', year: '2027', when: 'July 2027', where: 'Venue to be confirmed',
    motto: 'Network. Learn. Discover.', host: 'Throne Room Production', logo: '', open: true, seats: 30,
    about: 'Sound & Light Fair brings the music shops to one place, so churches and musicians can see the gear, try it and learn how to use it. The weekend ends in worship.',
  },
  people: [
    ['p1', 'Sami Helwani', 'Facilitator', 'sound', 'Taught the sound class at the July 2026 fair, a practical session in the room.'],
    ['p2', 'Ps. Helen Yawson', 'Facilitator', 'vocals', 'Taught the vocal class at the July 2026 fair.'],
    ['p3', 'Dave Jazzy', 'Facilitator', 'drums', 'Taught the drum class at the July 2026 fair.'],
    ['p4', 'Unyime Jackson', 'Facilitator', 'bass', 'Came from Nigeria to teach the bass class at the July 2026 fair.'],
    ['p5', 'Emmanuel Tetteh', 'Facilitator', 'guitar', 'Taught the guitar class at the July 2026 fair.'],
    ['p6', 'Rado', 'Facilitator', 'lights', 'Taught the LED screen and light class at the July 2026 fair.'],
    ['p7', 'George Mhassey', 'Performer', 'drums', 'Played the Drum Jam at the July 2026 fair.'],
    ['p8', 'Prince Adom', 'Performer', 'drums', 'Played the Drum Jam at the July 2026 fair.'],
    ['p9', 'Daniel Sagoe', 'Performer', 'drums', 'Played the Drum Jam at the July 2026 fair.'],
  ].map(([id, name, role, type, bio]) => ({ id, name, role, type, bio, year: '2026', photo: '', state: 'live' })),
  stores: [
    ['s1', 'Sample Keys', 'keys', 'A1', 'Keyboards for church, stage and home.', ['Stage keyboard', 'Keyboard stand', 'Sustain pedal']],
    ['s2', 'Sample Drums', 'drums', 'A2', 'Drum kits, cymbals and sticks to try on the floor.', ['Five-piece kit', 'Cymbal set', 'Practice pad']],
    ['s3', 'Sample Sound', 'sound', 'B1', 'Mixers and speakers for halls of any size.', ['Digital mixer', 'Pair of speakers', 'Stage monitor']],
    ['s4', 'Sample Lights', 'lights', 'B2', 'Stage lights and LED screens.', ['Moving light', 'LED wall panel', 'Light controller']],
    ['s5', 'Sample Guitars', 'guitar', 'C1', 'Electric and acoustic guitars, with amps to plug into.', ['Electric guitar', 'Guitar amp', 'Pedal board']],
    ['s6', 'Sample Mics', 'vocals', 'C2', 'Microphones for singers, preachers and choirs.', ['Wireless microphone', 'Choir microphone', 'Microphone stand']],
    ['s7', 'Sample Bass', 'bass', '', 'Waiting for this store to confirm.', ['Five-string bass']],
  ].map(([id, name, type, stand, about, pr]) => ({ id, name, type, stand, about, photo: '', state: id === 's7' ? 'pending' : 'live', products: pr.map(n => ({ n, photo: '' })) })),
  programme: [
    ['g1', 'Friday', '11:00', 'Music Matters', 'Talk', 'talk', 'Main stage', false],
    ['g2', 'Friday', '14:00', 'Live gear demo', 'Demo', 'sound', 'Shop floor', false],
    ['g3', 'Friday', '18:00', 'Friday night jam', 'Jam', 'keys', 'Main stage', false],
    ['g4', 'Saturday', '10:00', 'Sound class', 'Class', 'sound', 'Class room', true],
    ['g5', 'Saturday', '11:00', 'Drum class', 'Class', 'drums', 'Class room', true],
    ['g6', 'Saturday', '12:00', 'Guitar class', 'Class', 'guitar', 'Class room', false],
    ['g7', 'Saturday', '13:00', 'Bass class', 'Class', 'bass', 'Class room', false],
    ['g8', 'Saturday', '14:00', 'LED screen and light class', 'Class', 'lights', 'Class room', false],
    ['g9', 'Saturday', '15:00', 'Vocal class', 'Class', 'vocals', 'Class room', true],
    ['g10', 'Saturday', '18:00', 'Drum Jam', 'Jam', 'drums', 'Main stage', false],
    ['g11', 'Sunday', '18:00', 'Worship Experience', 'Worship', 'worship', 'Main stage', false],
  ].map(([id, day, time, title, kind, type, place, online]) => ({ id, day, time, title, kind, type, place, online, cls: kind === 'Class', who: '', state: 'live' })),
  sponsors: [
    { id: 'a1', name: 'Your sponsor here', line: 'Their message goes on this line.', link: '', from: '', to: '', photo: '', state: 'live' },
  ],
  videos: [
    ['v1', 'Day 2 of the July 2026 stream', 'Wide', '2026', 'keys', 'https://www.youtube.com/watch?v=4q0ui-qhvHc'],
    ['v2', 'Drum Jam', 'Tall', '2026', 'drums', ''],
    ['v3', 'Vocal class', 'Tall', '2026', 'vocals', ''],
    ['v4', 'Bass class', 'Tall', '2026', 'bass', ''],
    ['v5', 'Setting up the stage', 'Tall', '2026', 'lights', ''],
    ['v6', 'Guitar class', 'Tall', '2026', 'guitar', ''],
    ['v7', 'Sound class with Sami Helwani', 'Wide', '2025', 'sound', 'https://www.youtube.com/watch?v=qHPjRih9d08'],
    ['v8', 'Music Matters', 'Wide', '2025', 'talk', 'https://www.youtube.com/watch?v=lNq8RZgMJAA'],
  ].map(([id, title, shape, year, type, link]) => ({ id, title, shape, year, type, link, photo: '', state: 'live' })),
  rooms: [
    ['r1', 'Main stage', 'Live music hour', 'keys'],
    ['r2', 'Class room', 'Sound class', 'sound'],
    ['r3', 'Talk room', 'Music Matters', 'talk'],
    ['r4', 'Shop floor', 'Live gear demo', 'drums'],
  ].map(([id, name, now, type]) => ({ id, name, now, type, link: '', live: false, state: 'live' })),
  mine: {}, ticket: '', seen: false,
  regs: [
    ['e1', 1, ['Saturday'], ['g5']],
    ['e2', 2, ['Friday', 'Saturday', 'Sunday'], ['g4', 'g8']],
    ['e3', 3, ['Saturday', 'Sunday'], ['g9']],
    ['e4', 4, ['Sunday'], []],
  ].map(([id, n, days, classes]) => ({ id, no: n, name: 'Sample guest ' + n, contact: 'guest' + n + '@example.com', days, classes, sample: true })),
  requests: [
    { id: 'q1', kind: 'seat', ref: 'g4', who: 'Sample visitor', text: '', state: 'waiting' },
    { id: 'q2', kind: 'ask', ref: 's3', who: 'Sample visitor', text: 'What suits a small church?', state: 'waiting' },
  ],
};

const PAST = [
  { y: '2026', d: 'July 10 to 12', v: 'Accra Digital Centre', h: ['Classes by instrument', 'Drum Jam', 'LED screen and light class for the first time'], p: [['Sami Helwani', 'Sound'], ['Dave Jazzy', 'Drums'], ['Emmanuel Tetteh', 'Guitar'], ['Unyime Jackson', 'Bass'], ['Rado', 'LED screen and light'], ['Ps. Helen Yawson', 'Vocals']] },
  { y: '2025', d: 'July 18 to 20', v: 'Accra Digital Centre', h: ['Five years of the fair', 'Music Matters, a talk on song writing', 'Drum Jam and Worship Xperience'], p: [['Cwesi Oteng', 'Speaker'], ['Ps. Joseph Gyebi', 'Speaker'], ['Rev. Edwin Dadson', 'Speaker'], ['Sami Helwani', 'Sound'], ['Emmanuel Bludo Jnr', 'Drums'], ['Philip Acquah', 'Bass'], ['Freeman Daniel Ame', 'Vocals'], ['Aaron Orleans Thompson', 'Bass']] },
  { y: '2024', d: 'July 12 to 14', v: 'Accra Digital Centre', h: ['360 Music Chat with Prince Hakeem', 'Gospel Jazz Night', 'Drum Jam and Worship Experience'], p: [['Aaron Orleans Thompson', 'Bass'], ['Ps. Helen Yawson', 'Vocals'], ['Evans Kornor', 'Keyboard'], ['Sammy "DCA" Essiam', 'Sound'], ['Nana Yaw Boateng', 'Drums'], ['Elvis Bentil', 'Worship'], ['Naa Mercy Sinclear', 'Worship'], ['Ella Mensah', 'Worship'], ['Kofi Ennin', 'Worship']] },
  { y: '2023', d: 'June 23 to 25', v: 'National Theatre, Accra', h: ['Kwanpa on Friday night', 'A day of master classes', 'Worship Concert'], p: [['Emmanuel Bludo Jnr', 'Drums'], ['Alexandra Aboagye', 'Vocals'], ['Prince Hakeem Matthews', 'Guitar'], ['Sammy "DCA" Essiam', 'Sound'], ['Senku Papa', 'Keyboard'], ['Rev. Martin Bandim', 'Worship'], ['Naa Mercy Sinclear', 'Worship']] },
  { y: '2022', d: 'April 29 to May 1', v: 'Forecourt, National Theatre, Accra', h: ['Industry Seminar on copyright and royalties', 'Workshops by instrument', 'Free musical concert'], p: [['Emmanuel Bludo Jnr', 'Drums'], ['Miyilor David', 'Voice and drums'], ['Alexandra Aboagye', 'Vocals'], ['Prince Hakeem Matthews', 'Guitar'], ['Enoch Owuraku', 'Guitar'], ['Philip Acquah', 'Bass'], ['Bright Osei Boadu', 'Bass']] },
  { y: '2021', d: 'March 26 to 28', v: 'The Page, Sakaman, Accra', h: ['The first fair', 'Seminars for musicians and sound engineers', 'Jam session with Victor Dey'], p: [['Philip Acquah', 'Bass'], ['Rev. Edwin Dadson', 'Music directors'], ['Joseph Okyere', 'Sound engineers'], ['Enoch Owuraku Kissi', 'Guitar'], ['Alexandra Aboagye', 'Vocals'], ['Emmanuel Bludo Jnr', 'Drums']] },
];
/* One set of content, three views: website (w-), phone app (a-), dashboard (d-). */
const KEY = 'sound-light-fair-1';
const copy = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const okImg = s => /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s || '') ? s : '';
const okLink = s => /^https:\/\/[^\s"'<>]+$/i.test(s || '') ? s : '';
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];

let saved = true;
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === SAMPLE.v) { // keep what was already posted, add anything newer
      const d = copy(SAMPLE); for (const k in d) if (s[k] === undefined) s[k] = d[k];
      for (const k in d.fair) if (s.fair[k] === undefined) s.fair[k] = d.fair[k];
      s.programme.forEach(g => { if (g.cls === undefined) g.cls = g.kind === 'Class'; }); return s; } } catch (e) { saved = false; }
  return copy(SAMPLE);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saved = true; } catch (e) { saved = false; } return saved; }
let S = load();
const ui = { store: 'all', person: 'all', day: 'Friday', q: '', story: null, pv: 'a-home', paused: matchMedia('(prefers-reduced-motion: reduce)').matches, last: '' };
let undo = null;

const live = k => S[k].filter(x => x.state === 'live');
const get = (k, id) => S[k].find(x => x.id === id);
const T = t => TYPES[t] || TYPES.sound;
const time = t => { const [h, m] = String(t || '').split(':').map(Number); return isNaN(h) ? '' : `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`; };
const byTime = (a, b) => (a.time || '').localeCompare(b.time || '');
const programme = day => live('programme').filter(x => x.day === day).sort(byTime);
const isNew = p => String(p.year) === String(S.fair.year);
const people = () => [...live('people')].sort((a, b) => isNew(b) - isNew(a));
const roomsOn = () => live('rooms').filter(r => r.live);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const sponsorsOn = () => live('sponsors').filter(x => (!x.from || x.from <= today()) && (!x.to || x.to >= today()));
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

/* ---------- drawings ---------- */
const FIELDS = [['#C9D3EA', '#16284C', '#8FA2CE'], ['#FFD48A', '#16284C', '#E8481C'], ['#F2C1D3', '#16284C', '#D9337F'], ['#DDCDEC', '#16284C', '#FFB547'], ['#F6B79C', '#16284C', '#FFD48A']];
const pick = id => FIELDS[[...String(id)].reduce((n, c) => n * 7 + c.charCodeAt(0), 3) % FIELDS.length];
const gearArt = (type, id, note = '', plain) => { const [f, c, d] = pick(id); return `<span class="art${plain ? ' plain' : ''}" style="--f:${f}">${gear(T(type).g, c, d)}${note ? `<i>${esc(note)}</i>` : ''}</span>`; };
const RINGS = (x, y, r, c = ['#E8481C', '#F58A2B', '#FFC94F']) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}"/><circle cx="${x}" cy="${y}" r="${r * .74}" fill="${c[1]}"/><circle cx="${x}" cy="${y}" r="${r * .48}" fill="${c[2]}"/>`;
/* a plain stand-in until the real photo is added: rings from their logo, a figure with no features, and what they play */
const LOOK = [
  { f: '#C9D3EA', r: [66, 84, 92], c: ['#E8481C', '#F58A2B', '#FFC94F'], x: 14, g: 96, b: '#16284C' },
  { f: '#FFC765', r: [150, 70, 96], c: ['#D9337F', '#F2A0C2', '#FBF4E4'], x: -14, g: 4, b: '#16284C' },
  { f: '#EFA9C3', r: [44, 120, 100], c: ['#6B2C86', '#D9337F', '#FFC94F'], x: 10, g: 92, b: '#16284C' },
  { f: '#DDCDEC', r: [140, 96, 98], c: ['#3A5796', '#8FA2CE', '#C9D3EA'], x: -10, g: 2, b: '#16284C' },
  { f: '#F39A73', r: [90, 60, 88], c: ['#FBF4E4', '#FFC94F', '#E8481C'], x: 0, g: 88, b: '#16284C' },
];
function personArt(p, note) {
  const n = [...String(p.id)].reduce((a, c) => a + c.charCodeAt(0), 0) % LOOK.length, l = LOOK[n];
  return `<span class="art plain" style="--f:${l.f}"><svg aria-hidden="true" viewBox="0 0 200 250" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;position:absolute;inset:0">${RINGS(...l.r, l.c)}
  <g transform="translate(${l.x} 0)" fill="${l.b}"><path d="M20 250c0-48 32-70 80-70s80 22 80 70z"/><rect x="85" y="146" width="30" height="46" rx="14"/><ellipse cx="100" cy="118" rx="33" ry="39"/></g>
  <g transform="translate(${l.g} 138) scale(.53)" style="--c:#FFB547;--d:#FBF4E4">${GEAR[T(p.type).g]()}</g></svg>${note ? `<i>${esc(note)}</i>` : ''}</span>`;
}
const photo = (x, alt = '') => `<img class="ph" src="${okImg(x.photo)}" alt="${esc(alt)}">`;
const personPic = (p, note = 'Photo to come') => okImg(p.photo) ? photo(p, p.name) : personArt(p, note);
const storePic = (s, note) => okImg(s.photo) ? photo(s, s.name) : gearArt(s.type, s.id, note);
const stage = (type, on) => `<svg class="stage" aria-hidden="true" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#0E1A33"/>
  <path d="M40 0h26l70 134H-30zM254 0h26l70 134H184z" fill="${on ? '#FFB547' : '#3A5796'}" opacity="${on ? .82 : .5}"/><path d="M146 0h28l54 134H92z" fill="${on ? '#E8481C' : '#3A5796'}" opacity="${on ? .9 : .55}"/>
  <rect y="132" width="320" height="48" fill="#1d3566"/><g transform="translate(102 28) scale(.58)" style="--c:${on ? '#FBF4E4' : '#8FA2CE'};--d:${on ? '#FFB547' : '#C9D3EA'}">${GEAR[T(type).g]()}</g>
  ${Array.from({ length: 13 }, (_, i) => `<circle cx="${8 + i * 26}" cy="${176 + (i % 3) * 5}" r="15" fill="#08101f"/>`).join('')}</svg>`;
const I = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const PREV = I('M15 5l-7 7 7 7'), NEXT = I('M9 5l7 7-7 7'), PAUSE = I('M8 5v14M16 5v14'), PLAY = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>`, PLUS = I('M12 4v16M4 12h16');
const ring = `<svg aria-hidden="true" viewBox="0 0 100 100" style="width:.74em;height:.74em;margin:0 .02em;vertical-align:-.075em">${RINGS(50, 50, 50)}<circle cx="50" cy="50" r="12" fill="var(--hole,#16284C)"/></svg>`;
const withRing = s => { const i = s.search(/o/i); return i < 0 ? esc(s) : esc(s.slice(0, i)) + ring + esc(s.slice(i + 1)); };
const logo = () => okImg(S.fair.logo) ? `<img src="${okImg(S.fair.logo)}" alt="${esc(S.fair.name)}">` : `<span aria-label="${esc(S.fair.name)}" style="--hole:#FBF4E4"><span aria-hidden="true">${withRing(S.fair.name)}</span></span>`;

/* ---------- shared pieces ---------- */
const yearNote = p => isNew(p) ? `<span class="tag new">${esc(p.year)}</span>` : `<span class="tag">July ${esc(p.year)}</span>`;
const teaches = p => p.role === 'Facilitator' ? T(p.type).n : p.role === 'Performer' ? `${T(p.type).n}, on stage` : `${p.role}, ${T(p.type).n.toLowerCase()}`;
function sponsorStrip(where) {
  const l = sponsorsOn(); if (!l.length) return '';
  return `<div class="spon${l.length > 1 ? ' two' : ''}" data-keep="spon${where}" ${l.length > 1 ? 'tabindex="0" role="region" aria-label="Sponsors"' : ''}>${l.map(s => `<article><div class="lg">${okImg(s.photo) ? photo(s, s.name) : 'Logo'}</div><div><span class="sm soft">Sponsor</span><h3>${esc(s.name)}</h3><p>${esc(s.line)}</p></div>${okLink(s.link) ? `<a class="b s" href="${esc(s.link)}" target="_blank" rel="noopener">Visit</a>` : where === 'w' ? '<a class="b o s" href="#w-sponsors">Become a sponsor</a>' : ''}</article>`).join('')}</div>`;
}
const vid = (v, cls) => { const inner = `${okImg(v.photo) ? photo(v) : v.shape === 'Wide' ? stage(v.type, true) : gearArt(v.type, v.id, '', true)}<span class="pb">${PLAY}</span>`, n = `Play ${v.title}`;
  return okLink(v.link) ? `<a class="vid ${cls}" href="${esc(v.link)}" target="_blank" rel="noopener" aria-label="${esc(n)}, opens outside this page">${inner}</a>` : `<button class="vid ${cls}" data-a="clip" data-v="${v.id}" aria-label="${esc(n)}">${inner}</button>`; };
const seat = g => { const m = S.mine[g.id];
  if (!m) return `<button class="b a s" data-a="register" data-v="${g.id}" data-key="reg${g.id}">Join online</button>`;
  return `<button class="b s o" data-a="unregister" data-v="${g.id}" data-key="reg${g.id}">${m === 'in' ? 'You are in' : m === 'no' ? 'Class is full' : 'Registered'}</button>`; };
const session = (g, p) => { const w = g.who && get('people', g.who), n = w && w.state === 'live' ? w : null;
  return `<li><div class="it"><time>${time(g.time)}</time><div><b>${esc(g.title)}</b><span class="soft sm">${esc([g.place, n && n.name].filter(Boolean).join(', '))}</span></div>${g.online ? seat(g) : '<span></span>'}</div></li>`; };
const dayCard = (d, p, h = 'h3') => { const l = programme(d); return `<div class="day"><${h}>${d}</${h}><p class="soft">${{ Friday: 'Talk, demos and a jam', Saturday: 'Classes by instrument, then the Drum Jam', Sunday: 'Worship Experience' }[d]}</p><ul class="pl">${l.map(g => session(g, p)).join('') || '<li><div class="it"><span></span><span class="soft">Nothing posted yet.</span></div></li>'}</ul></div>`; };
const chips = (name, list, on) => `<div class="ch" role="group" aria-label="Filter" data-keep="ch${name}">${list.map(([k, n]) => `<button data-a="filter" data-v="${name}:${k}" data-key="f${name}${k}" aria-pressed="${on === k}">${esc(n)}</button>`).join('')}</div>`;
const usedTypes = l => Object.keys(TYPES).filter(t => l.some(x => x.type === t));
const storeCard = (s, p) => `<a class="card" href="#${p}-store-${s.id}"><span class="pic">${storePic(s)}</span><b>${esc(s.name)}</b><span class="soft sm">${esc([T(s.type).store, s.stand && 'Stand ' + s.stand].filter(Boolean).join(', '))}</span></a>`;
const personCard = (x, p) => `<a class="card pp" href="#${p}-person-${x.id}"><span class="pic">${personPic(x, '')}</span><b>${esc(x.name)}</b><span class="soft sm">${esc(teaches(x))}</span><br>${yearNote(x)}</a>`;
const storesNow = () => live('stores').filter(s => (ui.store === 'all' || s.type === ui.store) && (!ui.q || [s.name, s.about, T(s.type).store, ...s.products.map(x => x.n)].join(' ').toLowerCase().includes(ui.q.toLowerCase())));
const storeGrid = p => { const l = storesNow(); return l.length ? `<div class="${p === 'a' ? 'g2' : 'grid'}">${l.map(s => storeCard(s, p)).join('')}</div>` : `<div class="empty"><p>No store here matches that yet.</p><button class="b s" data-a="clear" style="margin-top:12px">Show all stores</button></div>`; };
const peopleNow = () => people().filter(x => ui.person === 'all' || x.type === ui.person);
const notFound = p => `<div class="empty"><p>This one has been hidden or removed.</p><a class="b s" style="margin-top:12px" href="#${p}-home">Back to home</a></div>`;
const storeBody = (s, p) => `<div class="stack"><h1>${esc(s.name)}</h1><p><span class="tag">${esc(T(s.type).store)}</span> ${s.stand ? `<span class="tag">Stand ${esc(s.stand)}</span>` : ''}</p><p>${esc(s.about)}</p><button class="b" data-a="ask" data-v="${s.id}">Contact this store</button>
  <h2 style="margin-top:26px">What they are bringing</h2>${s.products.length ? `<div class="${p === 'a' ? 'g2' : 'grid'}">${s.products.map((x, i) => `<div class="card"><span class="pic">${okImg(x.photo) ? photo(x, x.n) : gearArt(s.type, s.id + i, '', true)}</span><b>${esc(x.n)}</b></div>`).join('')}</div><p class="soft sm">To look at only. Nothing is sold here.</p>` : '<p class="soft">Gear to be added.</p>'}</div>`;
const personBody = (x, p) => { const l = live('programme').filter(g => g.who === x.id); return `<div class="stack">${yearNote(x)}<h1>${esc(x.name)}</h1><p><b>${esc(teaches(x))}</b></p><p>${esc(x.bio)}</p>${l.length ? `<h2 style="margin-top:22px">On the schedule</h2><div class="day"><ul class="pl">${l.map(g => `<li><a href="#${p}-programme"><time>${g.day.slice(0, 3)} ${time(g.time)}</time><b>${esc(g.title)}</b><span></span></a></li>`).join('')}</ul></div>` : ''}</div>`; };
const roomLink = r => okLink(r.link) ? `<a class="b r" href="${esc(r.link)}" target="_blank" rel="noopener">Watch now</a>` : `<button class="b r" data-a="room" data-v="${r.id}">Watch now</button>`;

/* ---------- register to attend ---------- */
const mine = () => S.regs.find(x => x.id === S.ticket);
const classes = () => live('programme').filter(g => g.cls).sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || byTime(a, b));
const taken = id => S.regs.filter(x => x.classes.includes(id)).length;
const left = id => Math.max(0, S.fair.seats - taken(id));
const regBtn = (p, c = 'b a', st = '') => mine() ? `<a class="${c}" ${st} href="#${p}-register">Your ticket</a>` : S.fair.open ? `<a class="${c}" ${st} href="#${p}-register">Register to attend</a>` : '';
const classNames = x => x.classes.map(id => get('programme', id)).filter(Boolean).map(g => g.title);
const ticketNo = x => 'Sample ' + String(x.no).padStart(4, '0');
const ticket = x => `<div class="tick"><div class="tt navy"><span class="tag new">Sample ticket</span><p class="big nm">${esc(x.name)}</p><p>${esc(S.fair.name)}, ${esc(S.fair.when)}</p><p class="soft">${esc(S.fair.where)}</p></div><div class="trim"></div><div class="tb"><div><p class="sm soft">Days</p><p><b>${x.days.map(esc).join(', ')}</b></p><p class="sm soft" style="margin-top:10px">Classes</p><p><b>${classNames(x).map(esc).join(', ') || 'None picked'}</b></p></div><div class="code"><svg aria-hidden="true" viewBox="0 0 100 100">${RINGS(50, 50, 48)}<circle cx="50" cy="50" r="11" fill="#16284C"/></svg><span>${ticketNo(x)}</span></div></div></div>`;
function registerBody(p) {
  const x = mine(), H = `<h1${p === 'w' ? ' class="big" style="font-size:clamp(38px,6vw,72px)"' : ''}>`;
  if (x) return `${H}You are registered</h1><p style="margin:8px 0 18px">This is a sample ticket. On the real app the entry code goes where the rings are.</p>${ticket(x)}<div class="btns"><a class="b" href="#${p}-programme">See the schedule</a><button class="b o" data-a="another">Register someone else</button></div><p style="margin-top:16px"><a class="t" href="#d-regs">See this sign-up in the dashboard</a></p>`;
  if (!S.fair.open) return `${H}Registration is closed</h1><p style="margin:8px 0 18px">It is not open right now. You can still look around or join online.</p><a class="b" href="#${p}-live">Join online</a>`;
  const cl = classes();
  return `${H}Register to attend</h1><p style="margin:8px 0 4px">${esc(S.fair.when)}. ${esc(S.fair.where)}.</p><p class="note" style="margin:12px 0 18px"><b>This form is a sample.</b> Nothing is sent, and what you type stays in this browser. A made-up name works.</p>
  <form class="reg" novalidate autocomplete="off"><label>Name<input name="name" type="text" maxlength="60" autocomplete="off"></label><label>Phone or email<input name="contact" type="text" maxlength="80" autocomplete="off" autocapitalize="off"></label>
  <fieldset><legend>Which days?</legend><div class="opts">${DAYS.map(d => `<label class="ck"><input type="checkbox" name="day" value="${d}">${d}</label>`).join('')}</div></fieldset>
  ${cl.length ? `<fieldset><legend>Which classes? <small>Pick any, or none</small></legend><div class="opts">${cl.map(g => { const n = left(g.id); return `<label class="ck"><input type="checkbox" name="cls" value="${g.id}" data-day="${g.day}" ${n ? '' : 'disabled'}><span>${esc(g.title)}<small>${g.day} ${time(g.time)}${n ? n <= 5 ? `, ${plural(n, 'seat', 'seats')} left` : '' : ', full'}</small></span></label>`; }).join('')}</div></fieldset>` : ''}
  <p class="err" role="alert" hidden></p><button class="b a" type="submit">Register</button></form>`;
}
function submitReg(f) {
  const e = $('.err', f), err = (m, el) => { e.textContent = m; e.hidden = false; el.focus(); }, v = n => f.elements[n].value.trim(), on = n => $$(`[name=${n}]:checked`, f);
  if (!v('name')) return err('Add a name first.', f.elements.name);
  if (!v('contact')) return err('Add a phone number or an email.', f.elements.contact);
  if (/@/.test(v('contact')) ? !/^\S+@\S+\.\S+$/.test(v('contact')) : v('contact').replace(/\D/g, '').length < 7) return err('That phone number or email looks unfinished.', f.elements.contact);
  if (!on('day').length) return err('Pick at least one day.', $('[name=day]', f));
  const x = { id: 'e' + Date.now().toString(36), no: Math.max(0, ...S.regs.map(r => r.no)) + 1, name: v('name'), contact: v('contact'), days: on('day').map(i => i.value), classes: on('cls').map(i => i.value).filter(left), sample: false };
  S.regs.unshift(x); S.ticket = x.id; const ok = save(), pv = f.closest('#pv'); render();
  if (!pv) { if (route().v === 'a') $('.scr').scrollTop = 0; else scrollTo(0, 0); }
  toast(ok ? 'Registered. It is in the dashboard too.' : 'Registered, but this browser could not save it, so it will go after a reload.');
}

/* ---------- website ---------- */
const NAV = [['people', 'Facilitators'], ['stores', 'Stores'], ['programme', 'Schedule'], ['live', 'Join online'], ['past', 'Past fairs'], ['sponsors', 'Sponsors'], ['about', 'About']];
const welcome = () => S.seen ? '' : `<section class="wel">${wrap(`<div><h2>Welcome. This is a working concept.</h2><p>Click through the website, the phone app and the dashboard. Most details are placeholders and will be shaped to your taste.</p></div><div class="btns"><a class="b s" href="#a-home">See the phone app</a><a class="b s" href="#d-home">Try the dashboard</a><button class="b s o" data-a="seen">Close this</button></div>`)}</section>`;
const wrap = (s, c = '') => `<div class="wrap ${c}">${s}</div>`;
const wtop = r => `<header class="wrap top"><a class="logo" href="#w-home">${logo()}</a><nav aria-label="Website" data-keep="wnav">${NAV.map(([k, n]) => `<a href="#w-${k}" ${r === k || (r === 'store' && k === 'stores') || (r === 'person' && k === 'people') ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav><a class="b o app" href="#a-home">Open the app</a>${regBtn('w')}</header>${liveBar()}`;
const liveBar = () => { const r = roomsOn(); return r.length ? `<div class="lv">${wrap(`<span class="livedot">Live</span><b>${esc(r[0].now)}</b><span>${esc(r[0].name)}${r.length > 1 ? `, and ${plural(r.length - 1, 'more room', 'more rooms')}` : ''}</span><a class="b a s" href="#w-live">Join online</a>`)}</div>` : ''; };
const wfoot = () => `<div class="trim"></div><footer class="foot">${wrap(`<div><p><b>${esc(S.fair.name)}</b>, by ${esc(S.fair.host)}</p><a href="https://www.instagram.com/throneroomproduction/" target="_blank" rel="noopener">@throneroomproduction</a></div><div class="by"><a href="/" aria-label="Custom Technology & Software Development, home"><img src="/assets/brand/logo-horizontal-reverse.svg" alt="" width="153" height="44"></a><p>Concept design by CTSD. Stores, times and the sponsor are samples. ${esc(S.fair.year)} facilitators have not been announced.</p></div>`)}</footer>`;
const beams = `<svg aria-hidden="true" viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMin slice"><path d="M900-20h70l330 760H760z" fill="#E8481C" opacity=".6"/><path d="M700-20h60l190 760H430z" fill="#3A5796" opacity=".6"/><path d="M1090-20h60l240 760h-420z" fill="#D9337F" opacity=".5"/></svg>`;
const W = {
  register() { return `<section class="band">${wrap(`<div class="regw">${registerBody('w')}</div>`)}</section>`; },
  home() {
    const p = people(), anyNew = p.some(isNew), st = live('stores'), types = usedTypes(st).slice(0, 6), v = live('videos'), w = v.find(x => x.shape === 'Wide'), tall = v.filter(x => x.shape === 'Tall');
    return `${welcome()}<section class="navy hero">${beams}${wrap(`<h1 aria-label="${esc(S.fair.motto)}">${S.fair.motto.split(/\s+/).map((m, i) => `<span aria-hidden="true">${i ? esc(m) : withRing(m)}</span>`).join('')}</h1><div><p><b>${esc(S.fair.when)}, Accra</b>${esc(S.fair.about)}</p><div class="btns">${regBtn('w')}<a class="b o" href="#w-programme">See the schedule</a><a class="b o" href="#w-live">Join online</a></div></div>`)}</section>
    <section class="navy" aria-label="Facilitators"><div class="row" id="prow" data-keep="prow" tabindex="0" role="region" aria-label="Facilitators, scroll sideways">${p.map(x => `<a href="#w-person-${x.id}"><span class="pic">${personPic(x, '')}</span><span class="cap"><b>${esc(x.name)}</b><span>${esc(teaches(x))}${anyNew && isNew(x) ? `, ${esc(x.year)}` : ''}</span></span></a>`).join('')}</div>
    ${wrap(`<button class="rb" data-a="step" data-v="prow:-1" aria-label="Back">${PREV}</button><button class="rb" data-a="pause" data-key="pause" aria-label="${ui.paused ? 'Play' : 'Pause'} the moving row">${ui.paused ? PLAY : PAUSE}</button><button class="rb" data-a="step" data-v="prow:1" aria-label="Forward">${NEXT}</button><a class="t" href="#w-people">Meet everyone</a><p class="n soft">${anyNew ? `${esc(S.fair.year)} facilitators first, then July 2026.` : `These are from July 2026. ${esc(S.fair.year)} names to come.`}</p>`, 'ctl')}</section><div class="trim"></div>
    ${sponsorsOn().length ? `<section class="band" style="padding-bottom:0">${wrap(sponsorStrip('w'))}</section>` : ''}
    <section class="band">${wrap(`<div class="hd"><h2>Stores and their gear</h2><a class="t" href="#w-stores">See all stores</a></div><div class="grid six">${types.map(t => { const n = st.filter(s => s.type === t).length; return `<a class="card" href="#w-stores" data-a="togear" data-v="${t}"><span class="pic">${gearArt(t, 'g' + t)}</span><b>${T(t).store}</b><span class="soft sm">${plural(n, 'store', 'stores')}</span></a>`; }).join('') || '<p>Stores will show here as they confirm.</p>'}</div>`)}</section>
    <section class="band" style="background:var(--sand)">${wrap(`<div class="hd"><h2>Three days in July</h2><p class="soft">Sample times</p></div><div class="days">${DAYS.map(d => dayCard(d, 'w')).join('')}</div>`)}</section>
    <section class="band">${wrap(`<div class="hd"><h2>Last year at the fair</h2><a class="t" href="#w-past">All past fairs</a></div><div class="last">${w ? `<div>${vid(w, 'w')}<h3>${esc(w.title)}</h3><p class="soft">On their YouTube channel</p></div>` : ''}<ul class="clips" data-keep="clips" tabindex="0" aria-label="Short clips">${tall.map(x => `<li>${vid(x, 'h')}<b>${esc(x.title)}</b></li>`).join('')}</ul></div>`)}</section>
    <section class="band navy">${wrap(`<h2>Every music shop in one place.</h2><div><p>The fair began in 2021 to help churches and musicians find the right equipment and learn to use it.</p><div class="btns"><a class="b a" href="#w-about">About the fair</a></div></div>`, 'about')}</section>`;
  },
  people() { const l = people(); return `<section class="band">${wrap(`<div class="hd"><h1 class="big" style="font-size:clamp(38px,6vw,72px)">Facilitators</h1><p class="soft">${esc(S.fair.year)} names go here as they are confirmed. The rest are from July 2026.</p></div>${chips('person', [['all', 'Everyone'], ...usedTypes(l).map(t => [t, T(t).n])], ui.person)}<div class="grid" style="margin-top:18px">${peopleNow().map(x => personCard(x, 'w')).join('')}</div>`)}</section>`; },
  person(id) { const x = get('people', id); return `<section class="band">${wrap(!x || x.state !== 'live' ? notFound('w') : `<a class="t back" href="#w-people">Back to facilitators</a><div class="detail"><div class="pic">${personPic(x)}</div>${personBody(x, 'w')}</div>`)}</section>`; },
  stores() { return `<section class="band">${wrap(`<div class="hd"><h1 class="big" style="font-size:clamp(38px,6vw,72px)">Stores and gear</h1><label><span class="sm">Find a store or gear</span><input class="search" id="q" type="search" value="${esc(ui.q)}" data-key="q"></label></div>${chips('store', [['all', 'All'], ...usedTypes(live('stores')).map(t => [t, T(t).store])], ui.store)}<div id="sg" style="margin-top:18px">${storeGrid('w')}</div>`)}</section>`; },
  store(id) { const s = get('stores', id); return `<section class="band">${wrap(!s || s.state !== 'live' ? notFound('w') : `<a class="t back" href="#w-stores">Back to stores</a><div class="detail"><div class="pic">${storePic(s, 'Photo to come')}</div>${storeBody(s, 'w')}</div>`)}</section>`; },
  programme() { return `<section class="band">${wrap(`<div class="hd"><h1 class="big" style="font-size:clamp(38px,6vw,72px)">Schedule</h1><p class="soft">${esc(S.fair.when)}. ${esc(S.fair.where)}. Sample times.</p></div><div class="days">${DAYS.map(d => dayCard(d, 'w', 'h2')).join('')}</div><p class="soft" style="margin-top:16px">Classes with a Join online button can also be joined from home.</p>`)}</section>`; },
  live() { const on = roomsOn(), rest = live('rooms').filter(r => !r.live), cl = live('programme').filter(g => g.online).sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || byTime(a, b)), wide = live('videos').filter(v => v.shape === 'Wide');
    return `<section class="band">${wrap(`<div class="hd"><h1 class="big" style="font-size:clamp(38px,6vw,72px)">Join online</h1></div>${on.length ? `<div class="detail" style="grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))">${on.map(r => `<div class="stack">${stage(r.type, true)}<p><span class="livedot">Live</span></p><h2>${esc(r.now)}</h2><p class="soft">${esc(r.name)}</p>${roomLink(r)}</div>`).join('')}</div>${rest.length ? `<p class="soft" style="margin-top:20px">Not live yet: ${rest.map(r => esc(r.name)).join(', ')}.</p>` : ''}` : `<p style="font-size:19px;max-width:60ch">No room is live right now. During the fair, up to ${live('rooms').length} rooms open here: ${live('rooms').map(r => esc(r.name)).join(', ')}.</p>`}`)}</section>
    <section class="band" style="background:var(--sand)">${wrap(`<div class="hd"><h2>Private classes online</h2></div>${cl.length ? `<div class="day"><ul class="pl">${cl.map(g => `<li><div class="it"><time>${g.day.slice(0, 3)} ${time(g.time)}</time><div><b>${esc(g.title)}</b></div>${seat(g)}</div></li>`).join('')}</ul></div>` : '<p>Classes will show here once they are posted.</p>'}`)}</section>
    ${wide.length ? `<section class="band">${wrap(`<div class="hd"><h2>Watch again</h2></div><div class="days">${wide.map(v => `<div>${vid(v, 'w')}<h3 style="margin-top:10px;font-size:21px">${esc(v.title)}</h3><p class="soft">${esc(v.year)}</p></div>`).join('')}</div>`)}</section>` : ''}`; },
  past() { const v = live('videos'); return `<section class="band">${wrap(`<h1 class="big" style="font-size:clamp(38px,6vw,72px)">Past fairs</h1><p style="font-size:19px;margin-top:10px">Six fairs since 2021, all in Accra.</p>`)}</section>${PAST.map((y, i) => `<section class="band"${i % 2 ? '' : ' style="background:var(--sand)"'}>${wrap(`<div class="past"><div><h2>${y.y}</h2><p style="margin:10px 0"><b>${esc(y.d)}</b><br>${esc(y.v)}</p><ul class="dots">${y.h.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div><ul class="names">${y.p.map(([n, k]) => `<li><b>${esc(n)}</b><span class="soft">${esc(k)}</span></li>`).join('')}</ul></div>${v.some(x => x.year === y.y) ? `<ul class="clips" style="margin-top:24px" tabindex="0" aria-label="Videos from ${y.y}">${v.filter(x => x.year === y.y).map(x => `<li${x.shape === 'Wide' ? ' style="flex-basis:min(360px,80%)"' : ''}>${vid(x, x.shape === 'Wide' ? 'w' : 'h')}<b>${esc(x.title)}</b></li>`).join('')}</ul>` : ''}`)}</section>`).join('')}`; },
  sponsors() { return `<section class="band">${wrap(`<div class="about"><div><h1 class="big" style="font-size:clamp(38px,6vw,72px)">Sponsors</h1></div><p>A sponsor's logo, message and link show on the website home page and on the home screen of the phone app.</p></div><div style="margin:28px 0">${sponsorStrip('p') || '<div class="empty">No sponsor is showing right now.</div>'}</div><h2>Become a sponsor</h2><p style="margin-top:8px">The fair team's email and phone number go here.</p>`)}</section>`; },
  about() { return `<section class="band navy">${wrap(`<h1 class="big" style="font-size:clamp(40px,6.4vw,80px)">Find it. Try it. Learn to use it.</h1><p>${esc(S.fair.about)}</p>`, 'about')}</section><div class="trim"></div><section class="band">${wrap(`<div class="past"><div><h2 style="font-size:clamp(30px,4vw,46px)">Who runs it</h2></div><div class="stack" style="font-size:18px"><p>${esc(S.fair.host)} is a Christian production company in Accra. It set up the fair so that churches and individuals can find the right equipment, learn how to use it, and meet the music shops of Ghana in one place.</p><p>Each fair runs for three days: a talk on Friday, classes by instrument and the Drum Jam on Saturday, and worship on Sunday.</p><p><b>${esc(S.fair.when)}.</b> ${esc(S.fair.where)}.</p><h3 style="font-size:26px;margin-top:26px">Contact</h3><p>The fair team's email and phone number go here.</p><p><a class="t" href="https://www.instagram.com/throneroomproduction/" target="_blank" rel="noopener">@throneroomproduction on Instagram</a></p></div></div>`)}</section>`; },
};

/* ---------- phone app ---------- */
const TABS = [['home', 'Home', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['stores', 'Stores', 'M4 11v9h16v-9M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z'], ['live', 'Live', 'M3 6h12v12H3zM15 10l6-3v10l-6-3'], ['programme', 'Schedule', 'M4 6h16v14H4zM4 11h16M8 3v4M16 3v4'], ['people', 'People', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6']];
const circles = () => { const on = roomsOn(); return `<div class="cir" data-keep="cir" tabindex="0" role="region" aria-label="By instrument">${on.map(r => `<a class="on" href="#a-live"><span>${gearArt(r.type, r.id, '', true)}</span>${esc(r.name)}</a>`).join('')}${TEACH.map(t => `<a href="#a-story-${t}"><span>${gearArt(t, 'c' + t, '', true)}</span>${T(t).n}</a>`).join('')}</div>`; };
const A = {
  register() { return `<a class="t back" href="#a-home">Back</a>${registerBody('a')}`; },
  home() { const on = roomsOn(), st = live('stores'), p = people(), tall = live('videos').filter(v => v.shape === 'Tall');
    return `<div class="ah"><b class="big" ${okImg(S.fair.logo) ? '' : 'role="heading" aria-level="1"'}>${logo()}</b></div><p class="soft">${esc(S.fair.when)}, Accra</p>${circles()}
    ${on.map(r => `<a class="lcard navy" href="#a-live">${stage(r.type, true)}<span><span class="livedot">Live</span><b>${esc(r.now)}</b><span class="soft">${esc(r.name)}</span></span></a>`).join('')}
    ${regBtn('a', 'b a', 'style="width:100%;margin-top:16px;min-height:52px;font-size:18px"')}
    <a class="acard navy" href="#a-about"><span class="gs">${gear('guitar', '#FFB547', '#E8481C')}${gear('keys', '#8FA2CE', '#FBF4E4')}${gear('light', '#FBF4E4', '#FFB547')}</span><span class="tx" style="display:block"><b class="big" style="font-size:25px;display:block">What the fair is about</b>See the gear, try it, learn to use it.</span></a>
    <div class="hd"><h2>${p.some(isNew) ? 'Facilitators' : 'July 2026 facilitators'}</h2><a class="t" href="#a-people">See all</a></div><div class="g3">${p.slice(0, 3).map(x => personCard(x, 'a')).join('')}</div>
    ${sponsorStrip('a')}
    <div class="hd"><h2>Stores and gear</h2><a class="t" href="#a-stores">See all</a></div><div class="g3">${usedTypes(st).slice(0, 6).map(t => `<a class="card" href="#a-stores" data-a="togear" data-v="${t}"><span class="pic">${gearArt(t, 'g' + t)}</span><b>${T(t).store}</b></a>`).join('')}</div>
    ${tall.length ? `<div class="hd"><h2>Last year at the fair</h2></div><ul class="clips" data-keep="aclips" tabindex="0" aria-label="Clips">${tall.map(v => `<li style="flex-basis:146px">${vid(v, 'h')}<b>${esc(v.title)}</b></li>`).join('')}</ul>` : ''}`; },
  about() { return `<a class="t back" href="#a-home">Back</a><h1>What the fair is about</h1><p style="margin:12px 0 18px">${esc(S.fair.about)}</p><p><b>${esc(S.fair.motto)}</b></p><p class="soft">${esc(S.fair.when)}. ${esc(S.fair.where)}.</p><div class="hd"><h2>Three days</h2></div><ul class="dots"><li><b>Friday:</b> a talk, gear demos and a jam</li><li><b>Saturday:</b> classes by instrument, then the Drum Jam</li><li><b>Sunday:</b> worship</li></ul><a class="b" style="width:100%;margin-top:20px" href="#a-programme">See the schedule</a>`; },
  stores() { return `<h1>Stores</h1><label style="margin:12px 0 8px"><span class="sm">Find a store or gear</span><input class="search" id="q" type="search" value="${esc(ui.q)}" data-key="q" style="max-width:none"></label>${chips('store', [['all', 'All'], ...usedTypes(live('stores')).map(t => [t, T(t).store])], ui.store)}<div id="sg" style="margin-top:12px">${storeGrid('a')}</div>`; },
  store(id) { const s = get('stores', id); return !s || s.state !== 'live' ? notFound('a') : `<div class="hero2">${storePic(s, 'Photo to come')}</div><a class="t back" href="#a-stores">Back to stores</a>${storeBody(s, 'a')}`; },
  live() { const on = roomsOn(), cl = live('programme').filter(g => g.online).sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || byTime(a, b)), wide = live('videos').filter(v => v.shape === 'Wide');
    return `<h1>Live</h1>${on.length ? on.map(r => `<div class="stack" style="margin:14px 0 24px">${stage(r.type, true)}<p><span class="livedot">Live</span> <span class="soft">${esc(r.name)}</span></p><h2>${esc(r.now)}</h2>${roomLink(r).replace('class="b r"', 'class="b r" style="width:100%"')}</div>`).join('') : `<p style="margin-top:8px">No room is live right now. They open here during the fair.</p>`}
    <div class="hd"><h2>Private classes online</h2></div><div class="day"><ul class="pl">${cl.map(g => `<li><div class="it"><time>${g.day.slice(0, 3)} ${time(g.time)}</time><div><b>${esc(g.title)}</b></div>${seat(g)}</div></li>`).join('') || '<li><div class="it"><span></span>None posted yet.</div></li>'}</ul></div>
    ${wide.length ? `<div class="hd"><h2>Watch again</h2></div><div class="stack">${wide.map(v => `<div>${vid(v, 'w')}<p style="margin-top:6px"><b>${esc(v.title)}</b> <span class="soft">${esc(v.year)}</span></p></div>`).join('')}</div>` : ''}`; },
  programme() { return `<h1>Schedule</h1><p class="soft">${esc(S.fair.when)}. Sample times.</p>${chips('day', DAYS.map(d => [d, d]), ui.day)}${dayCard(ui.day, 'a', 'h2')}`; },
  people() { return `<h1>People</h1>${chips('person', [['all', 'Everyone'], ...usedTypes(people()).map(t => [t, T(t).n])], ui.person)}<div class="g2" style="margin-top:12px">${peopleNow().map(x => personCard(x, 'a')).join('')}</div>`; },
  person(id) { const x = get('people', id); return !x || x.state !== 'live' ? notFound('a') : `<div class="hero2" style="height:330px">${personPic(x)}</div><a class="t back" href="#a-people">Back to people</a>${personBody(x, 'a')}`; },
};
const slides = t => [
  ...people().filter(p => p.type === t).map(p => ({ pic: personPic(p, ''), k: isNew(p) ? `Facilitator, ${p.year}` : `At the fair in July ${p.year}`, h: p.name, b: p.bio, go: `a-person-${p.id}`, n: 'See more' })),
  ...live('programme').filter(g => g.type === t).map(g => ({ pic: stage(t, true), k: `${g.day}, ${time(g.time)}`, h: g.title, b: g.place, go: 'a-programme', n: 'See the schedule' })),
  ...live('stores').filter(s => s.type === t).map(s => ({ pic: storePic(s), k: 'Store', h: s.name, b: s.about, go: `a-store-${s.id}`, n: 'Open the store' })),
];
function story(t) { const l = slides(t); if (!l.length) l.push({ pic: gearArt(t, 'c' + t), k: T(t).n, h: 'Coming soon', b: 'Nothing is posted here yet.', go: 'a-home', n: 'Back to home' });
  if (!ui.story || ui.story.t !== t) ui.story = { t, i: 0 }; const i = ui.story.i = Math.min(ui.story.i, l.length - 1), s = l[i];
  return `<div class="story"><div class="seg" aria-hidden="true">${l.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div><div class="sh"><b>${esc(T(t).n)} <span class="soft">${i + 1} of ${l.length}</span></b><a class="t" href="#a-home">Close</a></div><div class="sp">${s.pic.replace('class="stage"', 'class="stage" style="height:100%;border-radius:0;aspect-ratio:auto"')}</div><div class="sx"><span class="soft">${esc(s.k)}</span><h2>${esc(s.h)}</h2><p>${esc(s.b)}</p><a class="t" href="#${s.go}">${s.n}</a></div><div class="sn"><button class="b o" data-a="story" data-v="-1" data-key="sp" ${i ? '' : 'disabled'}>Back</button>${i < l.length - 1 ? '<button class="b a" data-a="story" data-v="1" data-key="sn">Next</button>' : '<a class="b a" href="#a-home">Done</a>'}</div></div>`; }
function phone(r, arg) {
  const tab = { store: 'stores', person: 'people', about: 'home', story: 'home', register: 'home' }[r] || r;
  return `<div class="phone"><div class="scr" data-keep="scr">${(A[r] || A.home)(arg)}</div><nav class="tabs" aria-label="App">${TABS.map(([k, n, d]) => `<a href="#a-${k}" ${tab === k ? 'aria-current="page"' : ''}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</a>`).join('')}</nav>${r === 'story' ? story(arg) : ''}</div>`;
}

/* ---------- dashboard ---------- */
const ST = { live: 'Live', pending: 'Pending', hidden: 'Hidden' };
const typeOpts = (n = 'n') => Object.keys(TYPES).map(t => [t, TYPES[t][n]]);
const KIND = {
  stores: { one: 'store', many: 'Stores', add: 'Add a store', name: 'name', view: x => `store-${x.id}`, sub: x => [T(x.type).store, x.stand && 'Stand ' + x.stand, plural(x.products.length, 'item', 'items')], pic: storePic,
    blank: () => ({ name: '', type: 'keys', stand: '', about: '', photo: '', products: [] }),
    f: [['name', 'Store name', 'text', 1], ['photo', 'Photo or logo', 'photo'], ['type', 'What they sell', 'sel', 0, typeOpts('store').filter(([k]) => k !== 'talk' && k !== 'worship')], ['stand', 'Stand number', 'text', 0, 0, 'Leave empty if not set yet'], ['about', 'About the store', 'area'], ['products', 'Gear they are bringing', 'prods']] },
  people: { one: 'speaker', many: 'Speakers', add: 'Post a speaker', name: 'name', view: x => `person-${x.id}`, sub: x => [teaches(x), isNew(x) ? x.year : 'July ' + x.year], pic: x => personPic(x, ''),
    blank: () => ({ name: '', role: 'Facilitator', type: 'sound', bio: '', year: S.fair.year, photo: '' }),
    f: [['name', 'Name', 'text', 1], ['photo', 'Photo', 'photo'], ['role', 'They are a', 'sel', 0, ['Facilitator', 'Speaker', 'Performer', 'Worship leader'].map(x => [x, x])], ['type', 'Area', 'sel', 0, typeOpts()], ['year', 'Fair year', 'text', 1], ['bio', 'About them', 'area']] },
  programme: { one: 'session', many: 'Schedule', add: 'Add to the schedule', name: 'title', view: () => 'programme', sub: x => [x.day, time(x.time), x.place, x.online && 'Online too'], pic: x => gearArt(x.type, x.id, '', true),
    blank: () => ({ title: '', day: 'Saturday', time: '10:00', type: 'sound', place: '', who: '', cls: false, online: false }),
    f: [['title', 'What is it?', 'text', 1], ['day', 'Day', 'sel', 0, DAYS.map(d => [d, d])], ['time', 'Start time', 'time', 1], ['type', 'Area', 'sel', 0, typeOpts()], ['place', 'Where', 'text', 0, 0, 'Main stage, class room'], ['who', 'Who leads it', 'who'], ['cls', 'This is a class people can pick when they register', 'check'], ['online', 'People can also join it online', 'check']] },
  sponsors: { one: 'sponsor', many: 'Sponsors', add: 'Add a sponsor', name: 'name', view: (x, p) => p === 'a' ? 'home' : 'sponsors', sub: x => [x.line, x.to && 'Until ' + x.to], pic: x => okImg(x.photo) ? photo(x) : gearArt('talk', x.id, '', true),
    blank: () => ({ name: '', line: '', link: '', from: '', to: '', photo: '' }),
    f: [['name', 'Sponsor name', 'text', 1], ['photo', 'Logo or advert', 'photo'], ['line', 'Their message', 'text'], ['link', 'Their website', 'link', 0, 0, 'Starts with https://'], ['from', 'Show from', 'date', 0, 0, 'Optional'], ['to', 'Show until', 'date', 0, 0, 'Optional']] },
  videos: { one: 'video', many: 'Videos', add: 'Add a video', name: 'title', view: (x, p) => p === 'a' ? (x.shape === 'Wide' ? 'live' : 'home') : 'home', sub: x => [x.shape === 'Wide' ? 'Wide, like YouTube' : 'Tall, like Instagram', x.year, x.link ? 'Has a link' : 'No link yet'], pic: x => okImg(x.photo) ? photo(x) : gearArt(x.type, x.id, '', true),
    blank: () => ({ title: '', shape: 'Tall', year: '2026', type: 'sound', link: '', photo: '' }),
    f: [['title', 'Title', 'text', 1], ['link', 'Link to the video', 'link', 0, 0, 'From YouTube or Instagram'], ['shape', 'Shape', 'sel', 0, [['Tall', 'Tall, like Instagram'], ['Wide', 'Wide, like YouTube']]], ['year', 'Fair year', 'text', 1], ['type', 'Area', 'sel', 0, typeOpts()], ['photo', 'Cover picture', 'photo']] },
  rooms: { one: 'room', many: 'Live rooms', add: 'Add a room', name: 'name', view: () => 'live', sub: x => [x.now, x.link ? 'Has a link' : 'No link yet'], pic: x => gearArt(x.type, x.id, '', true),
    blank: () => ({ name: '', now: '', type: 'sound', link: '', live: false }),
    f: [['name', 'Room name', 'text', 1], ['now', 'What is on now', 'text', 1], ['link', 'Livestream link', 'link', 0, 0, 'Paste the link from the stream'], ['type', 'Area', 'sel', 0, typeOpts()]] },
};
const waiting = () => S.requests.filter(q => q.state === 'waiting');
const DNAV = [['home', 'Today'], ['regs', 'Registrations'], ['stores', 'Stores'], ['people', 'Speakers'], ['programme', 'Schedule'], ['sponsors', 'Sponsors'], ['videos', 'Videos'], ['rooms', 'Live rooms'], ['requests', 'Requests'], ['fair', 'Fair details']];
function arow(k, x) { const K = KIND[k], on = x.state === 'live', n = esc(x[K.name]);
  return `<div class="ar ${on ? '' : 'off'}" data-row="${x.id}"><div class="pic">${K.pic(x)}</div><div><b>${n}</b><span class="soft sm">${esc(K.sub(x).filter(Boolean).join(', '))}</span><br><span class="st ${k === 'rooms' && on && !x.live ? '' : x.state}">${k === 'rooms' && on ? (x.live ? 'Live now' : 'Not live') : ST[x.state]}</span></div><div class="acts">${k === 'rooms' && on ? `<button class="${x.live ? '' : 'go'}" data-a="golive" data-v="${x.id}" data-key="gl${x.id}">${x.live ? 'End live' : 'Go live'}</button>` : ''}<button class="${on ? '' : 'go'}" data-a="toggle" data-v="${k}:${x.id}" data-key="tg${x.id}" aria-label="${on ? 'Hide' : 'Put live'}, ${n}">${on ? 'Hide' : 'Put live'}</button><button data-a="edit" data-v="${k}:${x.id}" data-key="ed${x.id}" aria-label="Edit ${n}">Edit</button><button data-a="remove" data-v="${k}:${x.id}" aria-label="Remove ${n}">Remove</button></div></div>`; }
function reqRow(q) { const g = q.kind === 'seat' ? get('programme', q.ref) : get('stores', q.ref);
  return `<div class="ar"><div class="pic">${gearArt(g ? g.type : 'talk', q.id, '', true)}</div><div><b>${esc(q.who)}</b><span>${q.kind === 'seat' ? `Wants to join ${esc(g ? g.title : 'a class')} online` : `To ${esc(g ? g.name : 'a store')}: ${esc(q.text)}`}</span><br><span class="st ${q.state === 'waiting' ? 'pending' : q.state === 'yes' ? 'live' : ''}">${{ waiting: 'Waiting', yes: q.kind === 'seat' ? 'Approved' : 'Passed on', no: 'Turned down' }[q.state]}</span></div><div class="acts">${q.state === 'waiting' ? (q.kind === 'seat' ? `<button class="go" data-a="answer" data-v="${q.id}:yes" data-key="y${q.id}">Approve</button><button data-a="answer" data-v="${q.id}:no">Class is full</button>` : `<button class="go" data-a="answer" data-v="${q.id}:yes" data-key="y${q.id}">Pass to the store</button>`) : ''}</div></div>`; }
const D = {
  home() { const pend = ['stores', 'people', 'programme', 'sponsors', 'videos'].flatMap(k => S[k].filter(x => x.state === 'pending').map(x => arow(k, x))), w = waiting();
    return `<h1>What do you want to post?</h1><div class="quick"><button data-a="add" data-v="stores">${PLUS}Add a store</button><button data-a="add" data-v="people">${PLUS}Post a speaker</button><button data-a="add" data-v="programme">${PLUS}Add to the schedule</button></div>
    <div class="nums">${[['regs', 'Registered', S.regs.length], ['stores', 'Stores live', live('stores').length], ['people', 'Speakers live', live('people').length]].map(([k, n, c]) => `<a href="#d-${k}"><b>${c}</b>${n}</a>`).join('')}<a href="#d-requests"><b>${w.length}</b>Requests waiting</a></div>
    <h2>Waiting for you</h2><div class="rows" style="margin:12px 0 26px">${pend.join('') + w.map(reqRow).join('') || '<div class="empty">Nothing is waiting.</div>'}</div>
    <h2>Live rooms</h2><div class="rows" style="margin-top:12px">${S.rooms.map(r => arow('rooms', r)).join('')}</div>${resetNote()}`; },
  regs() { const real = S.regs.filter(x => !x.sample).length;
    return `<div class="hd"><h1>Registrations</h1><button class="b ${S.fair.open ? 'o' : 'a'}" data-a="openreg" data-key="openreg">${S.fair.open ? 'Close registration' : 'Open registration'}</button></div><p><span class="st ${S.fair.open ? 'live' : ''}">Registration is ${S.fair.open ? 'open' : 'closed'}</span></p>
    <div class="nums"><div><b>${S.regs.length}</b>${real ? `Registered, ${S.regs.length - real} of them samples` : 'Registered, all samples'}</div>${DAYS.map(d => `<div><b>${S.regs.filter(x => x.days.includes(d)).length}</b>${d}</div>`).join('')}</div>
    <form id="seats" class="seats"><label>Seats in each class<input name="seats" type="number" min="1" max="999" inputmode="numeric" value="${esc(S.fair.seats)}"></label><button class="b" type="submit">Save</button></form>
    ${classes().length ? `<ul class="cls">${classes().map(g => `<li><b>${esc(g.title)}</b><span>${taken(g.id)} of ${esc(S.fair.seats)}${left(g.id) ? '' : ', full'}</span></li>`).join('')}</ul>` : ''}
    <h2 style="margin:26px 0 12px">Everyone registered</h2><div class="rows">${S.regs.map(x => `<div class="ar rg"><div><b>${esc(x.name)} <span class="tag ${x.sample ? '' : 'new'}">${x.sample ? 'Sample' : 'New'}</span></b><span>${esc(x.contact)}</span><br><span class="soft sm">${esc([x.days.join(', '), ...classNames(x)].join(', '))}</span></div><div class="acts"><button data-a="delreg" data-v="${x.id}" aria-label="Remove ${esc(x.name)}">Remove</button></div></div>`).join('') || '<div class="empty">Nobody has registered yet.</div>'}</div>`; },
  requests() { return `<h1>Requests</h1><p class="soft" style="margin:6px 0 16px">Sign-ups for online classes and messages to stores land here.</p><div class="rows">${S.requests.map(reqRow).join('') || '<div class="empty">No requests yet.</div>'}</div>`; },
  fair() { const f = S.fair; return `<h1>Fair details</h1><form id="fairform" class="stack" style="max-width:620px;margin-top:16px"><div class="fl">Logo<div class="up"><div class="pv1" data-pv="logo">${okImg(f.logo) ? `<img class="ph" style="object-fit:contain" src="${okImg(f.logo)}" alt="">` : ''}</div><div class="btns" style="margin:0"><span class="b s">Choose a logo<input type="file" accept="image/*" data-file="logo" aria-label="Choose a logo"></span></div></div></div>
    <div class="two"><label>Fair year<input name="year" value="${esc(f.year)}" required maxlength="4"></label><label>When<input name="when" value="${esc(f.when)}" required maxlength="40"></label></div><label>Where<input name="where" value="${esc(f.where)}" maxlength="80"></label><label>Motto<input name="motto" value="${esc(f.motto)}" required maxlength="60"></label><label>What the fair is about<textarea name="about" maxlength="400" rows="5">${esc(f.about)}</textarea></label><button class="b" type="submit">Save</button></form>${resetNote()}`; },
};
Object.keys(KIND).forEach(k => D[k] = () => { const K = KIND[k], o = { live: 0, pending: 1, hidden: 2 }, l = [...S[k]]; if (k === 'programme') l.sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || byTime(a, b));
  return `<div class="hd"><h1>${K.many}</h1><button class="b a" data-a="add" data-v="${k}" data-key="add">${K.add}</button></div>${k === 'rooms' ? '<p class="soft" style="margin-bottom:14px">Go live puts the room at the top of the website and the phone app.</p>' : ''}<div class="rows">${l.map(x => arow(k, x)).join('') || `<div class="empty">Nothing here yet.</div>`}</div>`; });
const resetNote = () => `<div class="note"><p>What you post here stays in this browser only. Other people and other phones still see the samples.</p><button class="b o s" data-a="reset" style="margin-top:10px">Reset to samples</button></div>`;
function dash(r) { const w = waiting().length;
  return `<div class="adm wp"><nav aria-label="Dashboard" data-keep="dnav">${DNAV.map(([k, n]) => `<a href="#d-${k}" ${r === k ? 'aria-current="page"' : ''}>${n}${k === 'requests' && w ? `<em aria-label="${w} waiting">${w}</em>` : ''}</a>`).join('')}</nav><main id="main">${(D[r] || D.home)()}</main><aside class="pv" aria-label="Phone app as it looks now"><p>The phone app right now</p><div class="dev" id="pv"></div></aside></div>`; }

/* ---------- forms ---------- */
let form = null;
const dlg = $('#dlg');
const selected = (l, v) => l.map(([k, n]) => `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(n)}</option>`).join('');
const prodRow = (x, i) => `<div><span class="b" data-ppv="${i}">${okImg(x.photo) ? photo(x) : 'Photo'}<input type="file" accept="image/*" data-file="prod${i}" aria-label="Photo for item ${i + 1}"></span><input data-prod="${i}" value="${esc(x.n)}" maxlength="50" placeholder="Name of the item" aria-label="Item ${i + 1}"><button type="button" class="t" data-a="delprod" data-v="${i}" aria-label="Remove item ${i + 1}">Remove</button></div>`;
const PV = v => okImg(v) ? `<img class="ph" src="${v}" alt="">` : '';
function field([k, label, type, req, opts, hint], x) {
  const v = x[k], h = hint ? `<small>${esc(hint)}</small>` : '', id = `f-${k}`;
  if (type === 'photo') return `<div class="fl">${esc(label)}<div class="up"><div class="pv1" data-pv="${k}">${PV(v)}</div><div class="btns" style="margin:0"><span class="b s">Choose a photo<input type="file" accept="image/*" data-file="${k}" id="${id}" aria-label="${esc(label)}"></span><button type="button" class="b s o" data-a="nophoto" data-v="${k}" ${okImg(v) ? '' : 'hidden'}>Take it off</button></div></div></div>`;
  if (type === 'sel') return `<label for="${id}">${esc(label)}<select name="${k}" id="${id}">${selected(opts, v)}</select></label>`;
  if (type === 'who') return `<label for="${id}">${esc(label)}<select name="${k}" id="${id}">${selected([['', 'Not set yet'], ...S.people.map(p => [p.id, p.name])], v)}</select></label>`;
  if (type === 'check') return `<label class="ck" for="${id}"><input type="checkbox" name="${k}" id="${id}" ${v ? 'checked' : ''}>${esc(label)}</label>`;
  if (type === 'area') return `<label for="${id}">${esc(label)}<textarea name="${k}" id="${id}" maxlength="400">${esc(v)}</textarea></label>`;
  if (type === 'prods') return `<div class="fl">${esc(label)}<div class="pr" id="prods">${x.products.map(prodRow).join('')}</div><button type="button" class="b o s" data-a="addprod">Add an item</button></div>`;
  return `<label for="${id}">${esc(label)}${h}<input name="${k}" id="${id}" type="${type === 'link' ? 'url' : type}" value="${esc(v)}" ${req ? 'required' : ''} maxlength="${type === 'link' ? 400 : 70}" ${type === 'link' ? 'placeholder="https://" inputmode="url" autocapitalize="off"' : ''}></label>`;
}
function openForm(k, id) {
  const K = KIND[k], x = id ? copy(get(k, id)) : K.blank(); form = { k, id, x };
  dlg.innerHTML = `<form novalidate id="edit"><div class="dh"><h2 id="dt">${id ? `Edit ${esc(x[K.name])}` : K.add}</h2><button type="button" class="t" data-a="close">Close</button></div><div class="db">${K.f.map(f => field(f, x)).join('')}<p class="err" role="alert" id="err" hidden></p></div><div class="df">${id && x.state === 'live' ? '<button class="b a" type="submit" value="live">Save</button>' : `<button class="b a" type="submit" value="live">${id ? 'Save and put live' : 'Post'}</button><button class="b o" type="submit" value="${id ? 'same' : 'pending'}">${id ? 'Save, keep off' : 'Save for later'}</button>`}</div></form>`;
  show();
}
const show = () => { dlg.setAttribute('aria-labelledby', 'dt'); if (!dlg.open) dlg.showModal(); const f = $('input:not([type=file]),textarea', dlg); if (f && innerWidth > 820) f.focus(); };
const close = () => { form = null; if (dlg.open) dlg.close(); dlg.innerHTML = ''; };
const readProds = () => $$('[data-prod]', dlg).forEach(i => { form.x.products[+i.dataset.prod].n = i.value; });
function submitForm(how) {
  const { k, id, x } = form, K = KIND[k], f = $('#edit'), err = (m, n) => { const e = $('#err'); e.textContent = m; e.hidden = false; const el = f.elements[n]; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } e.scrollIntoView?.({ block: 'nearest' }); };
  for (const [n, label, type, req] of K.f) { if (type === 'photo' || type === 'prods') continue; const el = f.elements[n]; x[n] = type === 'check' ? el.checked : el.value.trim();
    if (req && !x[n]) return err(`Fill in "${label}" first.`, n);
    if (type === 'link' && x[n]) { if (!/^[a-z]+:/i.test(x[n])) x[n] = 'https://' + x[n]; if (!okLink(x[n])) return err('That link does not look right. It should start with https://', n); } }
  if (k === 'sponsors' && x.from && x.to && x.to < x.from) return err('The last day comes before the first day.', 'to');
  if (x.products) { readProds(); x.products = x.products.filter(p => p.n.trim() || p.photo).map(p => ({ n: p.n.trim() || 'Item', photo: p.photo })); }
  if (how !== 'same') x.state = how;
  if (id) S[k][S[k].findIndex(o => o.id === id)] = x; else { x.id = k[0] + Date.now().toString(36); S[k].unshift(x); }
  close(); ui.store = ui.person = 'all'; ui.q = ''; if (k === 'programme') ui.day = x.day;
  const ok = save(); render();
  toast(!ok ? `${x[K.name]} is showing, but this browser could not save it, so it will go after a reload.` : x.state === 'live' ? `${x[K.name]} is on the website and the phone app.` : `${x[K.name]} is saved and not showing yet.`, x.state === 'live' ? { see: `w-${K.view(x, 'w')}` } : {});
  ui.pv = `a-${K.view(x, 'a')}`; if (x.state === 'live') drawPreview();
}
async function readPhoto(file, max = 720) {
  if (!file || !/^image\//.test(file.type)) throw 0;
  const url = URL.createObjectURL(file);
  try { const im = new Image(); im.src = url; await im.decode(); const r = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * r)); c.height = Math.max(1, Math.round(im.naturalHeight * r)); const g = c.getContext('2d'), png = file.type === 'image/png'; g.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL(png ? 'image/png' : 'image/jpeg', .8); }
  finally { URL.revokeObjectURL(url); }
}
async function onFile(el) {
  const k = el.dataset.file, own = form, f = el.files[0]; if (!f) return;
  try { const d = await readPhoto(f, k.startsWith('prod') || k === 'logo' ? 420 : 720);
    if (k === 'logo') { S.fair.logo = d; const ok = save(); const p = $('[data-pv=logo]'); if (p) p.innerHTML = `<img class="ph" style="object-fit:contain" src="${okImg(d)}" alt="">`; drawPreview(); return toast(ok ? 'The logo is on the website and the phone app.' : 'The logo is showing, but this browser could not save it, so it will go after a reload.', { see: 'w-home' }); }
    if (form !== own || !form) return;
    if (k.startsWith('prod')) { readProds(); form.x.products[+k.slice(4)].photo = d; $('#prods').innerHTML = form.x.products.map(prodRow).join(''); }
    else { form.x[k] = d; $(`[data-pv=${k}]`, dlg).innerHTML = PV(d); $(`[data-a=nophoto][data-v=${k}]`, dlg).hidden = false; }
  } catch (e) { toast('That file could not be read as a picture. Try a JPG or PNG.'); }
}
const box = (h, b, foot) => { dlg.innerHTML = `<div class="in"><div class="dh"><h2 id="dt">${h}</h2><button type="button" class="t" data-a="close">Close</button></div><div class="db">${b}</div>${foot ? `<div class="df">${foot}</div>` : ''}</div>`; show(); };

let tt;
function toast(msg, o = {}) { const t = $('#toast'); clearTimeout(tt); t.innerHTML = `<span>${esc(msg)}</span>${o.undo ? '<button data-a="undo">Undo</button>' : ''}${o.see ? `<a href="#${esc(o.see)}" data-a="see">See it</a>` : ''}`; t.hidden = false; tt = setTimeout(() => { t.hidden = true; }, o.undo ? 12000 : 7000); }

/* ---------- actions ---------- */
const act = {
  filter(v) { const [k, x] = v.split(':'); ui[k] = x; },
  clear() { ui.store = 'all'; ui.q = ''; },
  togear(v) { ui.store = v; ui.q = ''; return 'go'; },
  see() { $('#toast').hidden = true; return 'go'; },
  pause() { ui.paused = !ui.paused; },
  step(v) { const [id, d] = v.split(':'), e = $('#' + id); e.scrollBy({ left: +d * (e.firstElementChild?.offsetWidth || 260), behavior: 'smooth' }); hold = Date.now() + 6000; return 'stop'; },
  story(v) { ui.story.i += +v; },
  register(v) { S.mine[v] = 'waiting'; S.requests = S.requests.filter(q => q.id !== 'me' + v); S.requests.unshift({ id: 'me' + v, kind: 'seat', ref: v, who: 'You, from the app or website', text: '', state: 'waiting' }); save(); toast('Registered. The fair team sees it in the dashboard.'); },
  unregister(v) { const o = S.mine[v], q = S.requests.find(q => q.id === 'me' + v); delete S.mine[v]; S.requests = S.requests.filter(q => q.id !== 'me' + v); save(); undo = () => { S.mine[v] = o; if (q) S.requests.unshift(q); }; toast('Your registration is taken off.', { undo: 1 }); },
  answer(v) { const [id, a] = v.split(':'), q = S.requests.find(q => q.id === id); q.state = a; if (id.startsWith('me')) S.mine[q.ref] = a === 'yes' ? 'in' : 'no'; save(); toast(q.kind === 'seat' ? (a === 'yes' ? 'Approved. They can join the class online.' : 'They will see that the class is full.') : 'Marked as passed to the store.'); },
  ask(v) { const s = get('stores', v); box(`Contact ${esc(s.name)}`, `<label for="msg">Your message<textarea id="msg" maxlength="300" rows="4"></textarea></label><p class="soft sm">In this concept it goes to Requests in the dashboard. Nothing is sent to anyone.</p>`, `<button class="b a" data-a="sendask" data-v="${v}">Send</button>`); return 'stop'; },
  sendask(v) { const m = $('#msg').value.trim(); if (!m) { $('#msg').focus(); return 'stop'; } S.requests.unshift({ id: 'k' + Date.now().toString(36), kind: 'ask', ref: v, who: 'You, from the app or website', text: m, state: 'waiting' }); save(); close(); toast('Your message is in the dashboard, under Requests.'); },
  clip(v) { const x = get('videos', v); box(esc(x.title), `<div style="max-width:250px;margin:auto;width:100%"><div class="vid h">${gearArt(x.type, x.id, '', true)}</div></div><p style="text-align:center">The clip plays here once its link is added in the dashboard.</p>`); return 'stop'; },
  room(v) { const x = get('rooms', v); box(esc(x.now), `${stage(x.type, true)}<p>The stream plays here once its link is added in the dashboard, under Live rooms.</p>`); return 'stop'; },
  seen() { S.seen = true; save(); },
  another() { S.ticket = ''; save(); },
  openreg() { S.fair.open = !S.fair.open; save(); ui.pv = 'a-home'; toast(S.fair.open ? 'Registration is open on the website and the phone app.' : 'Registration is closed. The Register button is off the website and the phone app.'); },
  delreg(v) { const i = S.regs.findIndex(x => x.id === v), [x] = S.regs.splice(i, 1), t = S.ticket; if (t === v) S.ticket = ''; save(); undo = () => { S.regs.splice(i, 0, x); S.ticket = t; }; toast(`${x.name} is removed.`, { undo: 1 }); },
  add(v) { openForm(v); return 'stop'; },
  edit(v) { openForm(...v.split(':')); return 'stop'; },
  close() { close(); return 'stop'; },
  addprod() { readProds(); form.x.products.push({ n: '', photo: '' }); $('#prods').innerHTML = form.x.products.map(prodRow).join(''); $$('[data-prod]', dlg).pop().focus(); return 'stop'; },
  delprod(v) { readProds(); form.x.products.splice(+v, 1); $('#prods').innerHTML = form.x.products.map(prodRow).join(''); return 'stop'; },
  nophoto(v, el) { form.x[v] = ''; $(`[data-pv=${v}]`, dlg).innerHTML = ''; el.hidden = true; return 'stop'; },
  toggle(v) { const [k, id] = v.split(':'), x = get(k, id), n = x[KIND[k].name]; x.state = x.state === 'live' ? 'hidden' : 'live'; if (k === 'rooms') x.live = false; save(); toast(x.state === 'live' ? `${n} is on the website and the phone app.` : `${n} is hidden.`, x.state === 'live' ? { see: `w-${KIND[k].view(x, 'w')}` } : {}); },
  golive(v) { const x = get('rooms', v); x.live = !x.live; save(); ui.pv = 'a-home'; toast(x.live ? `${x.name} is live on the website and the phone app.` : `${x.name} is no longer live.`, x.live ? { see: 'w-home' } : {}); },
  remove(v) { const [k, id] = v.split(':'), i = S[k].findIndex(x => x.id === id), [x] = S[k].splice(i, 1); save(); undo = () => S[k].splice(i, 0, x); toast(`${x[KIND[k].name]} is removed.`, { undo: 1 }); },
  undo() { if (undo) undo(); undo = null; save(); toast('It is back.'); },
  reset() { const old = S; S = copy(SAMPLE); save(); undo = () => { S = old; }; ui.pv = 'a-home'; toast('Everything is back to the samples.', { undo: 1 }); },
};

/* ---------- drawing the page ---------- */
const route = () => { const [v, r = 'home', ...a] = (location.hash.slice(1) || 'w-home').split('-'); return /^[wad]$/.test(v) ? { v, r, a: a.join('-') } : { v: 'w', r: 'home', a: '' }; };
const SIDE = `<div class="side"><h1>The app, on a phone.</h1><p style="margin-top:14px;font-size:18px">Tap it like a real one. The circles at the top open each instrument.</p><p class="soft" style="margin-top:12px">Whatever is posted in the dashboard shows here.</p><div class="btns"><a class="b a" href="#d-home">Open the dashboard</a></div></div>`;
function drawPreview() { const e = $('#pv'); if (!e || !e.offsetParent && innerWidth < 1240) return; const keep = $('.scr', e)?.scrollTop || 0, same = e.dataset.at === ui.pv; const [, r, ...a] = ui.pv.split('-'); e.innerHTML = phone(r, a.join('-')); e.dataset.at = ui.pv; if (same) $('.scr', e).scrollTop = keep; }
const NAMES = { w: 'Website', a: 'Phone app', d: 'Dashboard' };
function render() {
  const { v, r, a } = route(), at = location.hash, same = ui.last === at, root = $('#app'), key = document.activeElement?.dataset?.key, sel = key === 'q' ? document.activeElement.selectionStart : null, y = scrollY;
  const keep = Object.fromEntries($$('[data-keep]', root).map(e => [e.dataset.keep, [e.scrollLeft, e.scrollTop]])), wasA = ui.view === v;
  if (r !== 'story' && v === 'a') ui.story = null;
  $$('.bar nav a').forEach(e => e.dataset.view === v ? e.setAttribute('aria-current', 'page') : e.removeAttribute('aria-current'));
  root.className = { w: 'site', a: 'navy', d: 'dash' }[v];
  root.innerHTML = v === 'a' ? `<div class="phonepage">${SIDE}<main id="main" class="dev">${phone(r, a)}</main><div class="end"></div></div>` : v === 'd' ? dash(r) : `${wtop(r)}<main id="main">${(W[r] || W.home)(a)}</main>${wfoot()}`;
  if (v === 'd') drawPreview();
  $$('[data-keep]', root).forEach(e => { const k = keep[e.dataset.keep]; if (k && (same || (wasA && /nav$|^cir$/.test(e.dataset.keep)))) { e.scrollLeft = k[0]; e.scrollTop = k[1]; } });
  $$('.top nav,.adm>nav', root).forEach(e => { const c = $('[aria-current]', e); if (c && !same) e.scrollLeft = c.offsetLeft - e.offsetLeft - 60; });
  if (!same) { if (!(v === 'a' && wasA)) scrollTo(0, 0); else scrollTo(0, y); } else scrollTo(0, y);
  if (key) { const e = $(`[data-key="${key}"]`, root); if (e) { e.focus({ preventScroll: true }); if (sel != null) e.setSelectionRange(sel, sel); } }
  ui.last = at; ui.view = v;
}
document.addEventListener('click', e => {
  const pv = e.target.closest('#pv a[href^="#a-"]'), el = e.target.closest('[data-a]');
  if (el && !el.disabled) { const out = act[el.dataset.a](el.dataset.v, el); if (out === 'stop') return; if (out !== 'go' || pv) { if (pv) { e.preventDefault(); ui.pv = pv.hash.slice(1); drawPreview(); } else if (el.closest('#pv')) { render(); } else render(); } if (out === 'go' && !pv && el.hash === location.hash) render(); return; }
  if (pv) { e.preventDefault(); ui.pv = pv.hash.slice(1); ui.story = null; drawPreview(); }
});
document.addEventListener('submit', e => { e.preventDefault();
  if (e.target.matches('.reg')) return submitReg(e.target);
  if (e.target.id === 'seats') { const n = Math.round(+e.target.elements.seats.value); if (!(n >= 1 && n <= 999)) { e.target.elements.seats.focus(); return toast('Seats should be a number from 1 to 999.'); } S.fair.seats = n; save(); render(); return toast(`Each class now takes ${plural(n, 'person', 'people')}.`); }
  if (e.target.id === 'edit') submitForm(e.submitter?.value || 'live');
  if (e.target.id === 'fairform') { const f = e.target; for (const n of ['year', 'when', 'motto']) if (!f.elements[n].value.trim()) { f.elements[n].focus(); return toast('That box cannot be empty.'); } for (const n of ['year', 'when', 'where', 'motto', 'about']) S.fair[n] = f.elements[n].value.trim(); save(); render(); toast('Fair details are saved.', { see: 'w-home' }); }
});
document.addEventListener('input', e => { if (e.target.id === 'q') { ui.q = e.target.value; const g = e.target.closest('#pv') ? $('#pv #sg') : $('#sg'); g.innerHTML = storeGrid(e.target.closest('.phone') ? 'a' : 'w'); } });
document.addEventListener('change', e => { const t = e.target; if (t.dataset?.file) return onFile(t); const f = t.closest?.('.reg'); if (!f) return;
  if (t.name === 'cls' && t.checked) $(`[name=day][value=${t.dataset.day}]`, f).checked = true;
  if (t.name === 'day' && !t.checked) $$(`[name=cls][data-day=${t.value}]`, f).forEach(c => { c.checked = false; }); });
dlg.addEventListener('click', e => { if (e.target === dlg && !$('#edit')) close(); });
dlg.addEventListener('close', () => { if (form || dlg.innerHTML) { form = null; dlg.innerHTML = ''; } });
addEventListener('hashchange', render);
addEventListener('storage', e => { if (e.key === KEY) { S = load(); render(); } });
let hold = 0; const wait = () => { hold = Date.now() + 5000; };
document.addEventListener('pointerover', e => { if (e.target.closest?.('#prow')) wait(); }); document.addEventListener('touchstart', e => { if (e.target.closest?.('#prow')) wait(); }, { passive: true });
setInterval(() => { const e = $('#prow'); if (!e || ui.paused || document.hidden || dlg.open || Date.now() < hold || e.matches(':hover,:focus-within')) return; const w = e.firstElementChild?.offsetWidth || 260; if (e.scrollLeft + e.clientWidth >= e.scrollWidth - 4) e.scrollTo({ left: 0, behavior: 'smooth' }); else e.scrollBy({ left: w, behavior: 'smooth' }); }, 3200);
const bar = $('.bar'), sizeBar = () => document.documentElement.style.setProperty('--barh', bar.offsetHeight + 'px');
sizeBar(); addEventListener('resize', () => { sizeBar(); drawPreview(); });
render();
})();

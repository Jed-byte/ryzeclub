// Reference data: cities, areas, pillars, activities, levels and milestones.
// Area centres are approximate. The curator sets exact meeting points per venue.

export const cities = [
  { id: 'dubai', name: 'Dubai', timezone: 'Asia/Dubai', isLive: true },
  { id: 'abu-dhabi', name: 'Abu Dhabi', timezone: 'Asia/Dubai', isLive: false }, // D41: Dubai-only pilot
];

export const areas: { id: string; city: string; name: string; lat: number; lng: number }[] = [
  { id: 'marina', city: 'dubai', name: 'Marina', lat: 25.0805, lng: 55.1403 },
  { id: 'jvc', city: 'dubai', name: 'JVC', lat: 25.0606, lng: 55.2094 },
  { id: 'dubai-hills', city: 'dubai', name: 'Dubai Hills', lat: 25.1036, lng: 55.244 },
  { id: 'downtown', city: 'dubai', name: 'Downtown', lat: 25.1972, lng: 55.2744 },
  { id: 'jumeirah', city: 'dubai', name: 'Jumeirah', lat: 25.21, lng: 55.25 },
  { id: 'palm', city: 'dubai', name: 'Palm', lat: 25.1124, lng: 55.139 },
  { id: 'mirdif', city: 'dubai', name: 'Mirdif', lat: 25.2236, lng: 55.421 },
  { id: 'corniche', city: 'abu-dhabi', name: 'Corniche', lat: 24.4766, lng: 54.344 },
  { id: 'saadiyat', city: 'abu-dhabi', name: 'Saadiyat', lat: 24.542, lng: 54.433 },
  { id: 'yas-island', city: 'abu-dhabi', name: 'Yas Island', lat: 24.488, lng: 54.608 },
  { id: 'al-reem-island', city: 'abu-dhabi', name: 'Al Reem Island', lat: 24.499, lng: 54.404 },
  { id: 'khalifa-city', city: 'abu-dhabi', name: 'Khalifa City', lat: 24.423, lng: 54.577 },
];

export const pillars = [
  { id: 'mind', name: 'Mind', line: 'Think, focus, unwind' },
  { id: 'body', name: 'Body', line: 'Move, play, sweat' },
  { id: 'soul', name: 'Soul', line: 'Make, create, express' },
];

export const activities: { id: string; pillar: string; name: string; noun: string; levelLabel?: string }[] = [
  { id: 'running', pillar: 'body', name: 'Running', noun: 'run', levelLabel: 'Pace' },
  { id: 'padel', pillar: 'body', name: 'Padel', noun: 'padel' },
  { id: 'tennis', pillar: 'body', name: 'Tennis', noun: 'session' },
  { id: 'football', pillar: 'body', name: 'Football', noun: 'game' },
  { id: 'futsal', pillar: 'body', name: 'Indoor football (5-a-side)', noun: '5-a-side' },
  { id: 'basketball', pillar: 'body', name: 'Basketball', noun: 'game' },
  { id: 'volleyball', pillar: 'body', name: 'Volleyball', noun: 'volleyball' },
  { id: 'cycling', pillar: 'body', name: 'Cycling', noun: 'ride', levelLabel: 'Pace' },
  { id: 'boxing', pillar: 'body', name: 'Boxing fitness', noun: 'class' },
  { id: 'yoga', pillar: 'body', name: 'Yoga & pilates', noun: 'session' },
  { id: 'chess', pillar: 'mind', name: 'Chess', noun: 'games night' },
  { id: 'books', pillar: 'mind', name: 'Book club', noun: 'book night' },
  { id: 'meditation', pillar: 'mind', name: 'Meditation', noun: 'sit' },
  { id: 'painting', pillar: 'soul', name: 'Painting & sketching', noun: 'studio' },
  { id: 'pottery', pillar: 'soul', name: 'Pottery', noun: 'class' },
];

/** Default level scale. Any activity can have its own (golf handicap bands, for example). */
export const defaultLevels = [
  { code: 'new', name: 'New to it' },
  { code: 'some', name: 'Some experience' },
  { code: 'regular', name: 'Regular' },
];

export const milestones = [
  { code: 'first', kind: 'first', threshold: 1, name: 'First session' },
  ...[4, 12, 26, 52, 104].map((n) => ({ code: `streak_${n}`, kind: 'streak', threshold: n, name: `${n}-week streak` })),
  ...[25, 100, 250, 500].map((n) => ({ code: `sessions_${n}`, kind: 'total', threshold: n, name: `${n} sessions` })),
];

// ─────────────────────────────────────────────────────────────────────────────
// /music content that isn't translatable text.
//
// INSTAGRAM — the "Recent shows" section shows the latest 3 posts automatically
// through a free Behold.so feed (https://behold.so):
//   1. Sign in to Behold and connect the Instagram account.
//   2. Create a feed of type "JSON" and copy its Feed ID.
//   3. Paste it below, commit and push.
// The feed ID is public (the browser requests it directly), so it's fine in code.
// While it's empty the page shows "follow on Instagram" buttons instead.
// ─────────────────────────────────────────────────────────────────────────────
export const BEHOLD_FEED_ID = 'VNRkLFnrNHGUqfLFwiOe';

// How many of the latest posts to show.
export const INSTAGRAM_POST_COUNT = 3;

// Photos live in public/images/music/ as <name>.webp plus a <name>.jpg fallback
// (max 1800px wide). Alt texts are translated in music.gallery.alts.<name>.
const PHOTO_DIR = '/images/music';
export const photoSrc = (name, ext) => `${PHOTO_DIR}/${name}.${ext}`;

// Hero photo, shown cropped to 4:5. `position` keeps Rafael and the guitar in frame.
// Set to null to show the styled placeholder instead.
export const heroPhoto = { name: 'estudio-01', width: 1800, height: 1200, position: '65% 50%' };

// Scrollable gallery under the hero. width/height are the real file sizes
// (they reserve space before each lazy image loads).
export const galleryPhotos = [
  { name: 'estudio-02', width: 1800, height: 2700 },
  { name: 'estudio-03', width: 1800, height: 1200 },
  { name: 'estudio-04', width: 1800, height: 1200 },
  { name: 'estudio-05', width: 1800, height: 2700 },
  { name: 'estudio-06', width: 1800, height: 1200 },
  { name: 'estudio-07', width: 1800, height: 1200 },
  { name: 'estudio-08', width: 1800, height: 1200 },
  { name: 'estudio-09', width: 1800, height: 1200 },
  { name: 'estudio-10', width: 1800, height: 2700 },
  // Previous hero, from the Instagram post https://www.instagram.com/p/Dfxe52glBMJ/
  { name: 'en-vivo-01', width: 1026, height: 1280 },
];

// Music projects (handles are proper nouns; descriptions are in music.projects.<id>).
export const musicProjects = [
  { id: 'solo', name: 'Rafael Quinteros', handle: 'rafaquinteros.music' },
  { id: 'nomads', name: 'Nomads Collective', handle: 'nomadscollective_' },
];

// Original songs (titles are proper names, not translated). Add new titles to the end.
export const originalSongs = [
  'Empezando el viaje',
  'Lo que siento en verdad',
  'Manteniendo a Chile en alto',
  'Pensando en ti',
];

export const instagramUrl =(handle) => `https://www.instagram.com/${handle}/`;

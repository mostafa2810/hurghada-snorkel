import * as dolphin from './by-slug/dolphin-diving-snorkeling.mjs';
import * as magawish from './by-slug/magawish-island.mjs';
import * as privateGlass from './by-slug/private-glass-boat.mjs';
import * as speedboat from './by-slug/speedboat.mjs';
import * as privateSpeedboat from './by-slug/private-speedboat.mjs';
import * as orangeBay from './by-slug/orange-bay.mjs';
import * as glassBoat from './by-slug/glass-boat.mjs';
import * as horseRiding from './by-slug/horse-riding.mjs';
import * as parasailing from './by-slug/parasailing.mjs';
import * as hulaHula from './by-slug/hula-hula-island.mjs';
import * as paradiseIsland from './by-slug/paradise-island.mjs';

const LOCS = ['de', 'ro', 'pl', 'ru', 'es'];

const bundles = [
  ['dolphin-diving-snorkeling', dolphin],
  ['magawish-island', magawish],
  ['private-glass-boat', privateGlass],
  ['speedboat', speedboat],
  ['private-speedboat', privateSpeedboat],
  ['orange-bay', orangeBay],
  ['paradise-island', paradiseIsland],
  ['glass-boat', glassBoat],
  ['horse-riding', horseRiding],
  ['parasailing', parasailing],
  ['hula-hula-island', hulaHula],
];

/** Non-English patches merged onto `TOURS[slug]` before emitting localized trip HTML. */
export const TRANSLATIONS = Object.fromEntries(LOCS.map((l) => [l, {}]));

for (const [slug, mod] of bundles) {
  for (const l of LOCS) {
    TRANSLATIONS[l][slug] = mod[l];
  }
}

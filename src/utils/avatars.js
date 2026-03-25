import { createAvatar } from '@dicebear/core';
import {
  adventurer,
  adventurerNeutral,
  avataaars,
  avataaarsNeutral,
  bigEars,
  bigEarsNeutral,
  bigSmile,
  bottts,
  botttsNeutral,
  croodles,
  croodlesNeutral,
  dylan,
  funEmoji,
  glass,
  icons,
  identicon,
  initials,
  lorelei,
  loreleiNeutral,
  micah,
  miniavs,
  notionists,
  notionistsNeutral,
  openPeeps,
  personas,
  pixelArt,
  pixelArtNeutral,
  rings,
  shapes,
  thumbs,
  toonHead
} from '@dicebear/collection';

const avatarCache = new Map();

export const avatarStyleCatalog = [
  { id: 'adventurer', name: 'Adventurer' },
  { id: 'adventurerNeutral', name: 'Adventurer Neutral' },
  { id: 'avataaars', name: 'Avataaars' },
  { id: 'avataaarsNeutral', name: 'Avataaars Neutral' },
  { id: 'bigEars', name: 'Big Ears' },
  { id: 'bigEarsNeutral', name: 'Big Ears Neutral' },
  { id: 'bigSmile', name: 'Big Smile' },
  { id: 'bottts', name: 'Bottts' },
  { id: 'botttsNeutral', name: 'Bottts Neutral' },
  { id: 'croodles', name: 'Croodles' },
  { id: 'croodlesNeutral', name: 'Croodles Neutral' },
  { id: 'dylan', name: 'Dylan' },
  { id: 'funEmoji', name: 'Fun Emoji' },
  { id: 'glass', name: 'Glass' },
  { id: 'icons', name: 'Icons' },
  { id: 'identicon', name: 'Identicon' },
  { id: 'initials', name: 'Initials' },
  { id: 'lorelei', name: 'Lorelei' },
  { id: 'loreleiNeutral', name: 'Lorelei Neutral' },
  { id: 'micah', name: 'Micah' },
  { id: 'miniavs', name: 'Miniavs' },
  { id: 'notionists', name: 'Notionists' },
  { id: 'notionistsNeutral', name: 'Notionists Neutral' },
  { id: 'openPeeps', name: 'Open Peeps' },
  { id: 'personas', name: 'Personas' },
  { id: 'pixelArt', name: 'Pixel Art' },
  { id: 'pixelArtNeutral', name: 'Pixel Art Neutral' },
  { id: 'rings', name: 'Rings' },
  { id: 'shapes', name: 'Shapes' },
  { id: 'thumbs', name: 'Thumbs' },
  { id: 'toonHead', name: 'Toon Head' }
];

const avatarStylesById = {
  adventurer,
  adventurerNeutral,
  avataaars,
  avataaarsNeutral,
  bigEars,
  bigEarsNeutral,
  bigSmile,
  bottts,
  botttsNeutral,
  croodles,
  croodlesNeutral,
  dylan,
  funEmoji,
  glass,
  icons,
  identicon,
  initials,
  lorelei,
  loreleiNeutral,
  micah,
  miniavs,
  notionists,
  notionistsNeutral,
  openPeeps,
  personas,
  pixelArt,
  pixelArtNeutral,
  rings,
  shapes,
  thumbs,
  toonHead
};

export function getAvatarDataUri(seed, options = {}, styleId = 'lorelei') {
  const cacheKey = `${styleId}-${seed}-${JSON.stringify(options)}`;

  if (avatarCache.has(cacheKey)) {
    return avatarCache.get(cacheKey);
  }

  const selectedStyle = avatarStylesById[styleId] ?? lorelei;

  const uri = createAvatar(selectedStyle, {
    seed,
    radius: 24,
    size: 96,
    ...options
  }).toDataUri();

  avatarCache.set(cacheKey, uri);
  return uri;
}

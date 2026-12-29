/**
 * Pixel-art icon renderer. Each icon is a 16x16 (or smaller) grid of
 * single characters mapped to a 16-color palette — authentic Win95
 * 32px-icon look at any size.
 */

import { memo } from 'react';

export type IconName =
  | 'computer'
  | 'user'
  | 'folder'
  | 'tools'
  | 'briefcase'
  | 'terminal'
  | 'notepad'
  | 'mail'
  | 'floppy'
  | 'trash'
  | 'trash-full'
  | 'balloon'
  | 'logo'
  | 'shutdown'
  | 'globe'
  | 'file'
  | 'heart';

const PAL: Record<string, string> = {
  k: '#0a0a0a',
  w: '#ffffff',
  g: '#c0c0c0',
  G: '#808080',
  d: '#404040',
  b: '#00007b',
  B: '#1084d0',
  t: '#00807f',
  T: '#00c0c0',
  r: '#d43a3a',
  R: '#ff7b72',
  y: '#e3b341',
  Y: '#f5d76e',
  n: '#7b4b2a',
  N: '#b06e3b',
  l: '#6fe36f',
  L: '#b8f5b8',
  p: '#c58af0',
  '.': 'transparent',
};

function grid(rows: string[]): string[][] {
  return rows.map((r) => r.padEnd(16, '.').slice(0, 16).split(''));
}

const ICONS: Record<IconName, string[][]> = {
  computer: grid([
    '................',
    '..kkkkkkkkkkkk..',
    '.kwwwwwwwwwwwwk.',
    '.kwbbbbbbbbbbwk.',
    '.kwbwwwwwwwwwbk.',
    '.kwbwbBBBBBBwbk.',
    '.kwbwwwwwwwwwbk.',
    '.kwbwwwwwwwwwbk.',
    '.kwbbbbbbbbbbwk.',
    '.kwwwwwwwwwwwwk.',
    '..kkkkkkkkkkkk..',
    '.....kkkkkk.....',
    '..kkkkkkkkkkkk..',
    '.kggggggggggggk.',
    'kGGGGGGGGGGGGGGk',
    'kkkkkkkkkkkkkkkk',
  ]),
  user: grid([
    '................',
    '.....yyyyyy.....',
    '....yyyyyyyy....',
    '...yykYYYYyy....',
    '...yyyyyyyyy....',
    '....yyyyyyyy....',
    '.....kkkkkk.....',
    '..kkbbbbbbbbk...',
    '.kbbbwwwwwwwbbk.',
    '.kbbwwwwwwwwwbk.',
    '.kbbwwkwwwkwwbk.',
    '.kbbbwwwwwwwbbk.',
    '..kkbbbbbbbbk...',
    '....kkkkkkkk....',
    '................',
    '................',
  ]),
  folder: grid([
    '................',
    '................',
    '..yyyyyy........',
    '.yYYYYYYyyyyyy..',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYkYYYYYYkYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '.yYYYYYYYYYYYYy.',
    '..yyyyyyyyyyyy..',
    '................',
    '................',
  ]),
  tools: grid([
    '................',
    '..........kk....',
    '.........kwwk...',
    '........kwwkw...',
    '.......kwwkw....',
    '..kkk.kwwkw.....',
    '.kGGGkwwkw......',
    '.kGgGGwwkw......',
    '.kGGGGkwkw......',
    '..kkk...kwk.....',
    '........kwk.kkk.',
    '.........kk.kGGk',
    '.............kGk',
    '..............kk',
    '................',
    '................',
  ]),
  briefcase: grid([
    '................',
    '................',
    '.....kkkkkk.....',
    '....kggggggk....',
    '..kkkkkkkkkkkk..',
    '.knnnnnnnnnnnnk.',
    '.knNNNNNNNNNNnk.',
    '.knnnnnkknnnnnk.',
    '.knnnnkw wknnnnk',
    '.knnnnnkknnnnnk.',
    '.knnnnnnnnnnnnk.',
    '.knnnnnnnnnnnnk.',
    '.knNNNNNNNNNNnk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ]),
  terminal: grid([
    '................',
    '................',
    '..kkkkkkkkkkkk..',
    '.kwwwwwwwwwwwwk.',
    '.kwbbbbbbbbbbwk.',
    '.kwbwwwwwwwwwbk.',
    '.kwbwlwwwwwwwbk.',
    '.kwbwlwwwwwwwbk.',
    '.kwbwlllwwwwwbk.',
    '.kwbwwwwlllwwbk.',
    '.kwbwwwwwwwlwbk.',
    '.kwbbbbbbbbbbwk.',
    '.kwwwwwwwwwwwwk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ]),
  notepad: grid([
    '................',
    '.....rrrrrr.....',
    '.....rwwwwr.....',
    '..kkkrwwwwrkkk..',
    '.kwwwwwwwwwwwwk.',
    '.kwkkwwwwwwkkwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwkwwwkwwkwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwkwwwwkwwwwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwkwwwkwwwwkwk.',
    '.kwwwwwwwwwwwwk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ]),
  mail: grid([
    '................',
    '................',
    '..kkkkkkkkkkkk..',
    '.kwwwwwwwwwwwwk.',
    '.kwkkkkkkkkkkwk.',
    '.kwkwwwwwwwwkwk.',
    '.kwkwkkkkwwkwk..',
    '.kwkwwwwkkwkwk..',
    '.kwkwkkwkkwkwk..',
    '.kwkwkkwwwkwk...',
    '.kwkwwwwwwkwk...',
    '.kwkkkkkkkkwk...',
    '.kwwwwwwwwwwk...',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ]),
  floppy: grid([
    '................',
    '..kkkkkkkkkkkk..',
    '.kwwwwwwwwwwwWk.',
    '.kwbbbbbbbbbwWk.',
    '.kwbwwwwwwwbwWk.',
    '.kwbwwwwwwwbwWk.',
    '.kwbbbbbbbbbwWk.',
    '.kwwwwwwwwwwwWk.',
    '.kwkkkkkkkkkwWk.',
    '.kwwwwwwwwwwwWk.',
    '.kwkwwwwwwwwwWk.',
    '.kwwwwwwwwwwwWk.',
    '.kwkkkkkkkkkwWk.',
    '.kwwwwwwwwwwwWk.',
    '..kkkkkkkkkkkk..',
    '................',
  ]),
  trash: grid([
    '................',
    '................',
    '.....kkkkkk.....',
    '....kwwwwwwk....',
    '..kkkkkkkkkkkk..',
    '.kggggggggggggk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kGGGGGGGGGGGGk.',
    '..kkkkkkkkkkkk..',
    '................',
    '................',
  ]),
  'trash-full': grid([
    '................',
    '.....k....k.....',
    '....kwk..kwk....',
    '..kkkkkkkkkkkk..',
    '.kggyGGGyGGGyGk.',
    '.kwGyGGGyGGGwwk.',
    '.kwwwwwwwwwwwwk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kwGwGwGwGwGwGk.',
    '.kwwwwwwwwwwwwk.',
    '.kGGGGGGGGGGGGk.',
    '..kkkkkkkkkkkk..',
    '................',
  ]),
  balloon: grid([
    '................',
    '.....rrrrrr.....',
    '....rwwrrrrrr...',
    '...rwwrrrrrrrr..',
    '...rwrrrrrrrrr..',
    '...rrrrrrrrrrr..',
    '....rrrrrrrrr...',
    '.....rrrrrrr....',
    '......rrrrr.....',
    '.......rrr......',
    '........r.......',
    '.........kk.....',
    '........k.......',
    '.........k......',
    '................',
    '................',
  ]),
  logo: grid([
    'kkkkkkkkkkkkkkkk',
    'kwwwwwwwwwwwwwwk',
    'kwbbbbbbbbbbbbwk',
    'kwbwwwwwwwwwwbwk',
    'kwbwwkkkkkwwwbwk',
    'kwbwwkwwwwwwwbwk',
    'kwbwwkwkkkwwwbwk',
    'kwbwwkwwkwkwwbwk',
    'kwbwwkwwkwkwwbwk',
    'kwbwwkwkkkwwwbwk',
    'kwbwwkwwwwwwwbwk',
    'kwbwwkkkkkwwwbwk',
    'kwbwwwwwwwwwwbwk',
    'kwbbbbbbbbbbbbwk',
    'kwwwwwwwwwwwwwwk',
    'kkkkkkkkkkkkkkkk',
  ]),
  shutdown: grid([
    '................',
    '.......kk.......',
    '.....kkwwkk.....',
    '....kwwwwwwk....',
    '...kwwkwwkwwk...',
    '..kwwwwwwwwwwk..',
    '..kwkwwwwwwkwk..',
    '..kwwwwwwwwwwk..',
    '..kwkwwwwwwkwk..',
    '..kwwkwwwwkwwk..',
    '...kwwkwwkwwk...',
    '....kwwwwwwk....',
    '.....kkwwkk.....',
    '.......kk.......',
    '................',
    '................',
  ]),
  globe: grid([
    '................',
    '....bbbbbbbb....',
    '..bbwwwwwwwwbb..',
    '.bwwbbwwwwwbbbwwb',
    '.bwbblbwwwbbblbb.',
    'bwwbbbbwwlbbbbblb',
    'bwwwwwwwwwwwwwlb.',
    'bwwwwwwwwwwwwwl..',
    'bwwwwwwwwwwwwl...',
    'bwwwwwwwwwwwll...',
    '.bwwwwwwwwwlll...',
    '.bwbbbbbbbbll....',
    '..bbllllllll.....',
    '....lllllll......',
    '................',
    '................',
  ]),
  file: grid([
    '................',
    '..kkkkkkkkk.....',
    '..kwwwwwwwkk....',
    '..kwkkkkkwwwk...',
    '..kwkwwwkwwwwk..',
    '..kwkwwwkwwwwwk.',
    '..kwkwwwkwwwwk..',
    '..kwkwwwkwwkwk..',
    '..kwkwwwkwwkkw..',
    '..kwkwwwkwwkwk..',
    '..kwkwwwkwwwk...',
    '..kwkkkkkkwk....',
    '..kwwwwwwwk.....',
    '..kkkkkkkkk.....',
    '................',
    '................',
  ]),
  heart: grid([
    '................',
    '..rrr.....rrr...',
    '.rwwwr...rwwwr..',
    'rwwwwwr.rwwwwwr.',
    'rwrrrrrrrrrrwwr.',
    'rwrrrrrrrrrrwwr.',
    'rwwrrrrrrrrwwwr.',
    '.rwwrrrrrrwwwr..',
    '..rwwrrrrwwwr...',
    '...rwwrrwwwr....',
    '....rwwwwwr.....',
    '.....rwwwr......',
    '......rrr.......',
    '................',
    '................',
  ]),
};

export const PixelIcon = memo(function PixelIcon({
  name,
  size = 32,
  title,
}: {
  name: IconName;
  size?: number;
  title?: string;
}) {
  const rows = ICONS[name];
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rows.map((row, y) =>
        row.map((ch, x) => {
          const fill = PAL[ch];
          if (!fill || fill === 'transparent') return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />;
        }),
      )}
    </svg>
  );
});

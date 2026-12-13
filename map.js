// Campus map, drawn from the 2026 Open House site (nhhs-openhouse.github.io/2026/#campus).
// The drawing is 1000 x 560. Each place's pin is at [x, y] on it.
const MAP_DRAWING = `
<!-- left curved block -->
<path d="M70 168 L160 182 Q178 400 318 470 L272 525 Q92 430 70 168 Z" fill="var(--m-bld)"/>
<!-- top-left block -->
<path d="M175 132 L300 135 L300 182 L192 180 Z" fill="var(--m-bld)"/>
<!-- left garden -->
<path d="M192 192 L292 196 L292 306 L214 320 Z" fill="var(--m-green)"/>
<circle cx="300" cy="262" r="26" fill="var(--red)" opacity=".85"/>
<!-- Block F -->
<path d="M310 106 L520 114 L520 164 L310 152 Z" fill="var(--m-bld)"/>
<!-- middle garden -->
<path d="M318 166 L496 172 L502 240 L330 256 Z" fill="var(--m-green)"/>
<path d="M370 175 L460 178 L455 186 L370 184 Z" fill="var(--red)" opacity=".8"/>
<!-- mid block -->
<path d="M334 266 L498 246 L503 276 L346 302 Z" fill="var(--m-bld)"/>
<path d="M346 310 L494 290 L497 304 L350 324 Z" fill="var(--m-green)"/>
<!-- Block E -->
<path d="M528 80 L660 83 L660 120 L528 128 Z" fill="var(--m-bld)"/>
<!-- right garden -->
<path d="M532 140 L632 140 L626 246 L556 252 Z" fill="var(--m-green)"/>
<circle cx="578" cy="188" r="22" fill="none" stroke="var(--m-path)" stroke-width="5"/>
<!-- small block -->
<path d="M502 186 L546 180 L553 252 L512 257 Z" fill="var(--m-bld)"/>
<!-- Block D -->
<path d="M641 126 L684 126 L700 222 L638 230 Z" fill="var(--m-bld)"/>
<!-- amphitheatre -->
<path d="M214 332 L312 318 L344 436 L262 420 Z" fill="var(--m-green)"/>
<path d="M248 392 A60 60 0 0 1 300 340" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<path d="M262 402 A46 46 0 0 1 304 360" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<!-- parade square -->
<path d="M340 336 L514 310 L530 410 L354 432 Z" fill="var(--m-court)"/>
<path d="M362 350 L500 330 L512 398 L374 416 Z" fill="none" stroke="var(--m-line)" stroke-width="2"/>
<path d="M408 343 L420 410 M455 337 L467 404" stroke="var(--m-line)" stroke-width="2"/>
<!-- foyer -->
<path d="M300 448 Q410 480 536 430 L542 468 L486 476 L490 520 L440 524 L436 480 Q370 492 286 466 Z" fill="var(--red)"/>
<ellipse cx="465" cy="526" rx="58" ry="20" fill="var(--m-green)"/>
<!-- canteen & hall -->
<path d="M518 270 L652 250 L684 462 L544 484 Z" fill="var(--m-bld)"/>
<!-- silver strip / courts -->
<path d="M660 236 L722 226 L748 446 L690 452 Z" fill="var(--m-court)"/>
<path d="M672 252 L712 246 L718 300 L678 306 Z" fill="none" stroke="var(--m-line)" stroke-width="2"/>
<!-- field -->
<path d="M708 70 L928 38 L968 316 L750 350 Z" fill="var(--m-green)"/>
<path d="M730 92 L912 64 L944 296 L762 324 Z" fill="none" stroke="var(--m-line)" stroke-width="2"/>
<path d="M746 208 L928 180" stroke="var(--m-line)" stroke-width="2"/>
<circle cx="837" cy="194" r="30" fill="none" stroke="var(--m-line)" stroke-width="2"/>
<!-- ISH -->
<path d="M742 360 L884 344 L896 432 L758 448 Z" fill="var(--m-bld)"/>
<path d="M900 344 L950 338 L956 400 L906 406 Z" fill="var(--m-court)"/>
<!-- labels -->
<text class="map-label" x="408" y="148">Block F</text>
<text class="map-label" x="560" y="114">Block E</text>
<text class="map-label" x="646" y="150">Block D</text>
<text class="map-label dark" x="400" y="428" transform="rotate(-8 400 428)">Parade Square</text>
<text class="map-label" x="560" y="470" transform="rotate(-8 560 470)">Canteen &amp; Hall</text>
<text class="map-label" x="766" y="434" transform="rotate(-6 766 434)">Indoor Sports Hall</text>
<text class="map-label" x="350" y="474">Foyer</text>
`;

// Where the TV stands, shown as "You are here". Not decided yet: the foyer is a guess.
const MAP_HERE = 'foyer';

// lines: what is there, one entry per line. Chinese names are drafts to be checked.
const PLACES = [
  { id: 'foyer',  en: 'Foyer',              zh: '前厅',       pin: [362, 462], lines: ['Main entrance'] },
  { id: 'parade', en: 'Parade Square',      zh: '集合广场',   pin: [492, 392], lines: [] },
  { id: 'hall',   en: 'Canteen & Hall',     zh: '食堂与礼堂', pin: [612, 420], lines: ['Level 1: Canteen', 'Level 2: Hall'] },
  { id: 'blockf', en: 'Block F',            zh: 'F座',        pin: [470, 128], lines: ['Green House'] },
  { id: 'blocke', en: 'Block E',            zh: 'E座',        pin: [622, 100], lines: [] },
  { id: 'blockd', en: 'Block D',            zh: 'D座',        pin: [672, 200], lines: ['Bibliotheca@NH 开卷楼', 'Arts Loft'] },
  { id: 'ish',    en: 'Indoor Sports Hall', zh: '室内体育馆', pin: [856, 398], lines: [] },
];

// Campus map, drawn from the 2026 Open House site (nhhs-openhouse.github.io/2026/#campus).
// The drawing is 1000 x 560. Each place's pin is at [x, y] on it.
const MAP_DRAWING = `
<path d="M77.3 199.6 L75.5 181.7 Q74.5 172.8 83.4 174.1 L147.4 184.1 Q156.3 185.5 157.2 194.4 L158.8 209.2 L162.5 234.8 L167.1 259.4 L172.8 282.8 L179.4 305.0 L186.9 326.2 L195.5 346.1 L205.0 364.9 L215.5 382.6 L227.0 399.1 L239.4 414.4 L252.8 428.6 L267.2 441.6 L282.6 453.5 L298.9 464.1 L306.0 468.0 Q311.8 471.2 307.6 476.2 L276.9 513.0 Q271.1 519.9 263.3 515.4 L252.2 509.1 L231.8 495.4 L212.6 480.4 L194.7 464.2 L177.9 446.7 L162.4 427.8 L148.1 407.7 L135.0 386.3 L123.1 363.5 L112.4 339.5 L103.0 314.2 L94.7 287.5 L87.7 259.5 L81.9 230.2 L77.3 199.6 Z" fill="var(--m-bld)"/>
<rect x="176" y="134" width="124" height="46" rx="8" fill="var(--m-bld)"/>
<rect x="200" y="192" width="92" height="120" rx="8" fill="var(--m-green)"/>
<circle cx="300" cy="262" r="24" fill="var(--red)" opacity=".85"/>
<rect x="312" y="110" width="208" height="48" rx="8" fill="var(--m-bld)"/>
<rect x="322" y="170" width="178" height="76" rx="8" fill="var(--m-green)"/>
<rect x="370" y="178" width="88" height="8" fill="var(--red)" opacity=".8" rx="4"/>
<rect x="332" y="258" width="168" height="32" rx="8" fill="var(--m-bld)"/>
<rect x="340" y="300" width="160" height="12" rx="6" fill="var(--m-green)"/>
<rect x="528" y="82" width="132" height="44" rx="8" fill="var(--m-bld)"/>
<rect x="512" y="170" width="34" height="82" rx="8" fill="var(--m-bld)"/>
<rect x="556" y="138" width="74" height="114" rx="8" fill="var(--m-green)"/>
<circle cx="593" cy="194" r="22" fill="none" stroke="var(--m-path)" stroke-width="5"/>
<rect x="640" y="136" width="50" height="104" rx="8" fill="var(--m-bld)"/>
<rect x="262" y="322" width="72" height="96" rx="8" fill="var(--m-green)"/>
<path d="M276 404 A52 52 0 0 1 322 356" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<path d="M292 408 A36 36 0 0 1 324 374" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<rect x="346" y="324" width="176" height="96" rx="8" fill="var(--m-court)"/>
<path d="M292.4 462.1 L297.5 455.5 Q301.0 451.0 306.5 452.5 L313.2 454.2 L327.2 457.3 L341.4 459.7 L355.7 461.5 L370.2 462.6 L384.7 463.1 L399.4 462.9 L414.2 462.1 L429.1 460.7 L444.2 458.6 L459.3 455.8 L474.6 452.4 L490.0 448.4 L505.6 443.7 L521.2 438.4 L528.2 435.8 Q533.9 433.6 534.9 439.6 L537.6 456.9 Q539.0 465.8 530.1 467.0 L492.1 472.5 Q483.2 473.8 484.0 482.7 L486.3 508.6 Q487.1 517.6 478.2 518.3 L451.4 520.5 Q442.4 521.2 441.6 512.2 L438.8 482.0 Q438.4 477.0 433.4 477.8 L427.3 478.7 L418.9 479.8 L410.4 480.5 L401.8 481.0 L393.0 481.2 L384.0 481.0 L375.0 480.6 L365.7 479.9 L356.4 478.9 L346.9 477.6 L337.2 476.0 L327.4 474.0 L317.5 471.9 L307.4 469.4 L297.2 466.6 L293.5 465.5 Q290.4 464.6 292.4 462.1 Z" fill="var(--red)"/>
<ellipse cx="465" cy="526" rx="58" ry="20" fill="var(--m-green)"/>
<rect x="548" y="262" width="120" height="212" rx="8" fill="var(--m-bld)"/>
<rect x="680" y="254" width="56" height="196" rx="8" fill="var(--m-court)"/>
<rect x="748" y="56" width="200" height="276" rx="8" fill="var(--m-green)"/>
<rect x="766" y="74" width="164" height="240" rx="4" fill="none" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<path d="M766 194 H930" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<circle cx="848" cy="194" r="28" fill="none" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<rect x="748" y="344" width="142" height="96" rx="8" fill="var(--m-bld)"/>
<rect x="902" y="344" width="50" height="60" rx="8" fill="var(--m-court)"/>
<text class="map-label" text-anchor="middle" dominant-baseline="middle"><tspan x="416" y="134">Block F</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle"><tspan x="594" y="104">Block E</tspan></text>
<text class="map-label small" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 665 208)"><tspan x="665" y="208">Block D</tspan></text>
<text class="map-label dark" text-anchor="middle" dominant-baseline="middle"><tspan x="434" y="380">Parade Square</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle"><tspan x="608" y="362">Canteen</tspan><tspan x="608" y="382">& Hall</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle"><tspan x="819" y="390">Indoor</tspan><tspan x="819" y="410">Sports Hall</tspan></text>
<text class="map-label small" text-anchor="middle" dominant-baseline="middle" transform="rotate(4 352 472)"><tspan x="352" y="472">Foyer</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(79 128 300)"><tspan x="128" y="300">Block A</tspan></text>
`;

// Where the TV stands, shown as "You are here": the General Office in Block A.
const MAP_HERE = 'blocka';

// lines: what is there, one entry per line. Chinese names are drafts to be checked.
const PLACES = [
  { id: 'blocka', en: 'Block A',            zh: 'A座',        pin: [222, 446], lines: ['General Office'] },
  { id: 'foyer',  en: 'Foyer',              zh: '前厅',       pin: [392, 458], lines: ['Main entrance'] },
  { id: 'parade', en: 'Parade Square',      zh: '集合广场',   pin: [434, 362], lines: [] },
  { id: 'hall',   en: 'Canteen & Hall',     zh: '食堂与礼堂', pin: [608, 340], lines: ['Level 1: Canteen', 'Level 2: Hall'] },
  { id: 'blockf', en: 'Block F',            zh: 'F座',        pin: [416, 118], lines: ['Green House'] },
  { id: 'blocke', en: 'Block E',            zh: 'E座',        pin: [594, 88], lines: [] },
  { id: 'blockd', en: 'Block D',            zh: 'D座',        pin: [665, 162], lines: ['Bibliotheca@NH 开卷楼', 'Arts Loft'] },
  { id: 'ish',    en: 'Indoor Sports Hall', zh: '室内体育馆', pin: [819, 370], lines: [] },
];

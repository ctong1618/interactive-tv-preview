// Campus map, drawn from the 2026 Open House site (nhhs-openhouse.github.io/2026/#campus).
// The drawing is 1000 x 560. Each place's pin is at [x, y] on it.
const MAP_DRAWING = `
<!-- left curved block -->
<path d="M77.3 199.6 L75.5 181.7 Q74.5 172.8 83.4 174.1 L147.4 184.1 Q156.3 185.5 157.2 194.4 L158.8 209.2 L162.5 234.8 L167.1 259.4 L172.8 282.8 L179.4 305.0 L186.9 326.2 L195.5 346.1 L205.0 364.9 L215.5 382.6 L227.0 399.1 L239.4 414.4 L252.8 428.6 L267.2 441.6 L282.6 453.5 L298.9 464.1 L306.0 468.0 Q311.8 471.2 307.6 476.2 L276.9 513.0 Q271.1 519.9 263.3 515.4 L252.2 509.1 L231.8 495.4 L212.6 480.4 L194.7 464.2 L177.9 446.7 L162.4 427.8 L148.1 407.7 L135.0 386.3 L123.1 363.5 L112.4 339.5 L103.0 314.2 L94.7 287.5 L87.7 259.5 L81.9 230.2 L77.3 199.6 Z" fill="var(--m-bld)"/>
<!-- top-left block -->
<path d="M191.4 168.2 L182.8 143.9 Q179.8 135.4 188.8 135.7 L287.7 138.0 Q296.7 138.3 296.7 147.3 L296.7 169.6 Q296.7 178.6 287.7 178.4 L203.4 176.9 Q194.4 176.7 191.4 168.2 Z" fill="var(--m-bld)"/>
<!-- left garden -->
<path d="M215.7 306.5 L198.3 205.1 Q196.8 196.2 205.8 196.6 L279.0 199.5 Q288.0 199.8 288.0 208.8 L288.0 293.7 Q288.0 302.7 279.1 304.2 L226.1 313.8 Q217.3 315.4 215.7 306.5 Z" fill="var(--m-green)"/>
<circle cx="300" cy="262" r="26" fill="var(--red)" opacity=".85"/>
<!-- Block F -->
<path d="M313.9 139.3 L313.9 119.1 Q313.9 110.1 322.9 110.4 L507.1 117.4 Q516.1 117.8 516.1 126.8 L516.1 150.9 Q516.1 159.9 507.1 159.4 L322.9 148.8 Q313.9 148.3 313.9 139.3 Z" fill="var(--m-bld)"/>
<!-- middle garden -->
<path d="M332.3 242.7 L323.8 179.1 Q322.6 170.2 331.6 170.5 L483.3 175.6 Q492.3 175.9 493.1 184.8 L496.9 227.4 Q497.7 236.4 488.7 237.2 L342.4 250.8 Q333.5 251.7 332.3 242.7 Z" fill="var(--m-green)"/>
<path d="M370.8 179.9 L370.8 179.2 Q370.8 175.8 374.1 175.9 L455.2 178.6 Q458.6 178.7 456.8 181.6 L456.4 182.3 Q454.6 185.2 451.1 185.1 L374.1 183.3 Q370.8 183.2 370.8 179.9 Z" fill="var(--red)" opacity=".8"/>
<!-- mid block -->
<path d="M345.1 290.3 L340.6 276.9 Q337.7 268.4 346.7 267.3 L486.7 250.2 Q495.7 249.1 497.2 258.0 L498.3 264.8 Q499.8 273.7 490.9 275.2 L356.8 297.4 Q347.9 298.9 345.1 290.3 Z" fill="var(--m-bld)"/>
<path d="M349.5 317.4 L349.1 316.2 Q347.7 311.1 353.0 310.4 L487.8 292.2 Q493.0 291.5 494.1 296.6 L494.3 297.7 Q495.4 302.9 490.2 303.6 L356.3 321.8 Q350.9 322.6 349.5 317.4 Z" fill="var(--m-green)"/>
<!-- Block E -->
<path d="M531.2 115.6 L531.2 92.3 Q531.2 83.3 540.2 83.5 L647.8 85.9 Q656.8 86.1 656.8 95.1 L656.8 108.0 Q656.8 117.0 647.8 117.5 L540.2 124.0 Q531.2 124.6 531.2 115.6 Z" fill="var(--m-bld)"/>
<!-- right garden -->
<path d="M557.3 238.9 L538.8 152.8 Q536.9 144.0 545.9 144.0 L618.8 144.0 Q627.8 144.0 627.3 153.0 L622.7 233.3 Q622.2 242.3 613.2 243.1 L568.1 246.9 Q559.2 247.7 557.3 238.9 Z" fill="var(--m-green)"/>
<circle cx="578" cy="188" r="22" fill="none" stroke="var(--m-path)" stroke-width="5"/>
<!-- small block -->
<path d="M513.0 245.1 L506.3 197.2 Q505.0 188.3 514.0 187.1 L534.7 184.3 Q543.6 183.0 544.5 192.0 L549.2 240.7 Q550.1 249.7 541.1 250.7 L523.2 252.9 Q514.3 254.0 513.0 245.1 Z" fill="var(--m-bld)"/>
<!-- Block D -->
<path d="M641.8 217.1 L644.1 138.4 Q644.3 129.4 653.3 129.4 L672.1 129.4 Q681.1 129.4 682.6 138.3 L694.5 210.2 Q696.0 219.0 687.1 220.2 L650.5 224.9 Q641.6 226.1 641.8 217.1 Z" fill="var(--m-bld)"/>
<!-- amphitheatre -->
<path d="M260.3 408.5 L224.6 343.0 Q220.3 335.1 229.2 333.9 L300.2 323.7 Q309.1 322.5 311.4 331.1 L336.1 422.2 Q338.5 430.8 329.6 429.1 L273.4 418.2 Q264.6 416.4 260.3 408.5 Z" fill="var(--m-green)"/>
<path d="M248 392 A60 60 0 0 1 300 340" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<path d="M262 402 A46 46 0 0 1 304 360" fill="none" stroke="var(--gold)" stroke-width="3" opacity=".7"/>
<!-- parade square -->
<path d="M356.1 418.6 L345.8 348.3 Q344.5 339.4 353.4 338.0 L501.8 315.9 Q510.7 314.5 512.1 323.4 L524.0 397.7 Q525.4 406.5 516.5 407.7 L366.3 426.4 Q357.4 427.5 356.1 418.6 Z" fill="var(--m-court)"/>
<!-- foyer -->
<path d="M292.4 462.1 L297.5 455.5 Q301.0 451.0 306.5 452.5 L313.2 454.2 L327.2 457.3 L341.4 459.7 L355.7 461.5 L370.2 462.6 L384.7 463.1 L399.4 462.9 L414.2 462.1 L429.1 460.7 L444.2 458.6 L459.3 455.8 L474.6 452.4 L490.0 448.4 L505.6 443.7 L521.2 438.4 L528.2 435.8 Q533.9 433.6 534.9 439.6 L537.6 456.9 Q539.0 465.8 530.1 467.0 L492.1 472.5 Q483.2 473.8 484.0 482.7 L486.3 508.6 Q487.1 517.6 478.2 518.3 L451.4 520.5 Q442.4 521.2 441.6 512.2 L438.8 482.0 Q438.4 477.0 433.4 477.8 L427.3 478.7 L418.9 479.8 L410.4 480.5 L401.8 481.0 L393.0 481.2 L384.0 481.0 L375.0 480.6 L365.7 479.9 L356.4 478.9 L346.9 477.6 L337.2 476.0 L327.4 474.0 L317.5 471.9 L307.4 469.4 L297.2 466.6 L293.5 465.5 Q290.4 464.6 292.4 462.1 Z" fill="var(--red)"/>
<ellipse cx="465" cy="526" rx="58" ry="20" fill="var(--m-green)"/>
<!-- canteen & hall -->
<path d="M546.4 470.5 L523.5 282.3 Q522.4 273.4 531.3 272.1 L639.7 255.9 Q648.6 254.5 650.0 263.4 L678.1 449.8 Q679.5 458.7 670.6 460.1 L556.4 478.0 Q547.5 479.4 546.4 470.5 Z" fill="var(--m-bld)"/>
<!-- silver strip / courts -->
<path d="M692.2 438.7 L665.7 248.2 Q664.5 239.3 673.4 237.9 L709.6 232.0 Q718.5 230.6 719.6 239.6 L742.5 433.5 Q743.6 442.4 734.6 443.4 L702.4 446.7 Q693.4 447.6 692.2 438.7 Z" fill="var(--m-court)"/>
<!-- field -->
<path d="M752.0 336.5 L713.9 82.3 Q712.6 73.4 721.5 72.1 L915.7 43.8 Q924.6 42.5 925.9 51.4 L962.2 303.7 Q963.5 312.7 954.6 314.0 L762.3 344.0 Q753.4 345.4 752.0 336.5 Z" fill="var(--m-green)"/>
<path d="M730 92 L912 64 L944 296 L762 324 Z" fill="none" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<path d="M746 208 L928 180" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<circle cx="837" cy="194" r="30" fill="none" stroke="var(--m-line)" stroke-width="1.5" opacity=".55"/>
<!-- ISH -->
<path d="M759.7 434.7 L748.3 372.4 Q746.7 363.5 755.6 362.5 L871.6 349.4 Q880.6 348.4 881.8 357.3 L890.3 419.6 Q891.5 428.5 882.5 429.5 L770.2 442.6 Q761.3 443.6 759.7 434.7 Z" fill="var(--m-bld)"/>
<path d="M907.6 393.9 L903.9 355.4 Q903.0 346.4 912.0 345.4 L938.6 342.2 Q947.5 341.1 948.4 350.1 L952.1 388.6 Q953.0 397.6 944.0 398.6 L917.4 401.8 Q908.5 402.9 907.6 393.9 Z" fill="var(--m-court)"/>
<!-- labels -->
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(2 415 136)"><tspan x="415" y="136">Block F</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-1 594 105)"><tspan x="594" y="105">Block E</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-84 668 178)"><tspan x="668" y="178">Block D</tspan></text>
<text class="map-label dark" text-anchor="middle" dominant-baseline="middle" transform="rotate(-8 435 377)"><tspan x="435" y="377">Parade Square</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-8 601 372)"><tspan x="601" y="362">Canteen</tspan><tspan x="601" y="382">& Hall</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-6 819 398)"><tspan x="819" y="388">Indoor</tspan><tspan x="819" y="408">Sports Hall</tspan></text>
<text class="map-label small" text-anchor="middle" dominant-baseline="middle" transform="rotate(4 352 472)"><tspan x="352" y="472">Foyer</tspan></text>
`;

// Where the TV stands, shown as "You are here". Not decided yet: the foyer is a guess.
const MAP_HERE = 'foyer';

// lines: what is there, one entry per line. Chinese names are drafts to be checked.
const PLACES = [
  { id: 'foyer',  en: 'Foyer',              zh: '前厅',       pin: [392, 458], lines: ['Main entrance'] },
  { id: 'parade', en: 'Parade Square',      zh: '集合广场',   pin: [435, 358], lines: [] },
  { id: 'hall',   en: 'Canteen & Hall',     zh: '食堂与礼堂', pin: [598, 342], lines: ['Level 1: Canteen', 'Level 2: Hall'] },
  { id: 'blockf', en: 'Block F',            zh: 'F座',        pin: [415, 120], lines: ['Green House'] },
  { id: 'blocke', en: 'Block E',            zh: 'E座',        pin: [594, 90], lines: [] },
  { id: 'blockd', en: 'Block D',            zh: 'D座',        pin: [670, 132], lines: ['Bibliotheca@NH 开卷楼', 'Arts Loft'] },
  { id: 'ish',    en: 'Indoor Sports Hall', zh: '室内体育馆', pin: [817, 370], lines: [] },
];

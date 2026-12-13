// Campus map, redrawn from the Open House map in Figma (2025), with the 2026 Open House site.
// The drawing is 1000 x 560. Each place's pin is at [x, y] on it. Made by a script from measured shapes.
const MAP_DRAWING = `
<path d="M236.4 184.8Q241.4 184.8 241.4 189.8L241.4 296.8Q241.4 301.8 236.5 302.8L167.2 316.8Q162.3 317.7 160.1 313.3L157.9 308.9L153.8 299.9L150 290.7L146.6 281.4L143.4 272L140.7 262.5L138.3 252.9L136.2 243.2L134.5 233.5L133.1 223.7L132.1 213.8L131.4 204L131.1 194.1L131.2 189.1Q131.2 184.2 136.1 184.2Z" fill="var(--m-green)"/>
<path d="M274.9 314.6Q279.8 313.8 280.6 318.7L301.5 439.9Q302.3 444.9 297.7 442.9L290.6 439.8L279.2 434.2L268.1 428.1L257.2 421.5L246.7 414.4L236.5 406.8L226.7 398.7L217.2 390.2L208.2 381.3L199.5 372L191.4 362.2L183.7 352.1L176.4 341.7L172.3 335.2Q169.7 330.9 174.6 330.2Z" fill="var(--m-green)"/>
<path d="M266.1 158.6Q266 153.6 271 153.8L457.2 159.4Q462.2 159.6 462.7 164.6L469.5 229Q470 234 465 234.5L316 250.3Q311 250.8 306 250.8L272.8 250.8Q267.8 250.8 267.7 245.8Z" fill="var(--m-green)"/>
<path d="M499 131Q498.8 126 503.8 126L601.8 126Q606.8 126 606.6 131L602.8 235Q602.6 240 597.6 240.4L539.2 244.4Q534.2 244.8 533.5 239.8L522.9 165.2Q522.2 160.2 517.2 159.9L505 159.3Q500 159 499.8 154Z" fill="var(--m-green)"/>
<path d="M299.6 315.8Q299 310.8 303.9 310.1L451.9 288.7Q456.8 288 457.5 292.9L459.1 302.9Q459.8 307.8 454.9 308.5L306.3 329.9Q301.4 330.6 300.8 325.6Z" fill="var(--m-green)"/>
<path d="M243.1 499.9Q240.8 498 242.6 495.6L254 481.2Q255.8 478.8 258.1 480.7L262.5 484.1Q264.8 486 263 488.4L251.6 502.8Q249.8 505.2 247.5 503.3Z" fill="var(--m-green)"/>
<path d="M692.5 62.1Q691.4 55.2 698.3 54.1L920.9 19.7Q927.8 18.6 928.9 25.5L973.5 311.1Q974.6 318 967.7 319.1L745.1 354.1Q738.2 355.2 737.1 348.3Z" fill="var(--m-green)"/>
<path d="M293.8 343.3Q293 338.4 297.9 337.6L475.3 309.2Q480.2 308.4 481.1 313.3L499.1 415.1Q500 420 495.1 420.8L315.9 449.2Q311 450 310.2 445.1Z" fill="var(--m-court)"/>
<path d="M638.8 235.9Q638 231 642.9 230.1L700.9 219.3Q705.8 218.4 706.6 223.3L727.8 353.4Q728.6 358.2 723.8 359.1L723.8 359.1Q719 360 719.8 364.8L732.6 446.3Q733.4 451.2 728.5 452.1L680.7 460.5Q675.8 461.4 675 456.5Z" fill="var(--m-court)"/>
<path d="M678.7 478Q678.2 474 682.2 473.4L731.8 466.2Q735.8 465.6 736.4 469.5L738.2 480.3Q738.8 484.2 734.9 484.9L684.5 493.1Q680.6 493.8 680.1 489.8Z" fill="var(--m-court)"/>
<path d="M890.6 348.2Q890 343.2 895 342.6L931.8 337.8Q936.8 337.2 937.3 342.2L942.3 389.8Q942.8 394.8 937.8 395.4L901.6 400.2Q896.6 400.8 896 395.8Z" fill="var(--m-court)"/>
<path d="M159.8 223.2Q176 255 215 244.8Q240.2 234 236.6 204" fill="none" stroke="var(--m-cream)" stroke-width="18" stroke-linecap="round"/>
<path d="M174.2 189Q164.6 241.2 207.8 247.2Q230 244.8 239 225" fill="none" stroke="#a88f55" stroke-width="4" stroke-dasharray="2 3"/>
<circle cx="216.2" cy="202.8" r="14.4" fill="var(--m-sand)"/>
<path d="M204.8 186L204.8 198L227 214.8L231.8 231.6" fill="none" stroke="#4cbf88" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="150.2" cy="199.8" rx="11.4" ry="6.6" fill="var(--m-water)"/>
<ellipse cx="153.2" cy="211.8" rx="9.6" ry="5.4" fill="var(--m-water)"/>
<path d="M168.8 231.6L162.2 243L149 243L142.4 231.6L149 220.2L162.2 220.2Z" fill="#52bf7f"/>
<circle cx="170" cy="268.8" r="6.6" fill="var(--m-tree)"/><circle cx="168" cy="266.8" r="3.3" fill="var(--m-tree2)"/>
<circle cx="209" cy="288" r="6.6" fill="var(--m-tree)"/><circle cx="207" cy="286" r="3.3" fill="var(--m-tree2)"/>
<circle cx="227" cy="267" r="5.4" fill="var(--m-tree)"/><circle cx="225.4" cy="265.4" r="2.7" fill="var(--m-tree2)"/>
<path d="M281 198C311 177 332 210 362 195S419 175.2 452 192" fill="none" stroke="var(--m-cream)" stroke-width="21" stroke-linecap="round"/>
<ellipse cx="285.8" cy="175.2" rx="13.2" ry="9" fill="var(--m-water)" transform="rotate(-20 285.8 175.2)"/>
<ellipse cx="303.8" cy="200.4" rx="10.2" ry="4.8" fill="#b5b3ad" transform="rotate(-15 303.8 200.4)"/>
<circle cx="294.2" cy="229.2" r="6" fill="var(--m-tree)"/><circle cx="292.4" cy="227.4" r="3" fill="var(--m-tree2)"/>
<circle cx="341" cy="225" r="6" fill="var(--m-tree)"/><circle cx="339.2" cy="223.2" r="3" fill="var(--m-tree2)"/>
<circle cx="390.2" cy="220.8" r="6" fill="var(--m-tree)"/><circle cx="388.4" cy="219" r="3" fill="var(--m-tree2)"/>
<circle cx="437" cy="216" r="6" fill="var(--m-tree)"/><circle cx="435.2" cy="214.2" r="3" fill="var(--m-tree2)"/>
<circle cx="446" cy="169.2" r="6" fill="var(--m-tree)"/><circle cx="444.2" cy="167.4" r="3" fill="var(--m-tree2)"/>
<circle cx="323" cy="168" r="6" fill="var(--m-tree)"/><circle cx="321.2" cy="166.2" r="3" fill="var(--m-tree2)"/>
<circle cx="374" cy="177" r="6" fill="var(--m-tree)"/><circle cx="372.2" cy="175.2" r="3" fill="var(--m-tree2)"/>
<circle cx="547.4" cy="182.4" r="24" fill="var(--m-cream)" stroke="var(--m-sand)" stroke-width="1.5"/>
<circle cx="585.8" cy="225.6" r="14.4" fill="var(--m-cream)" stroke="var(--m-sand)" stroke-width="1.5"/>
<path d="M554 129.6Q599 168 560 216" fill="none" stroke="var(--m-sand)" stroke-width="1.5"/>
<path d="M569 129.6Q611 174 572 219" fill="none" stroke="var(--m-sand)" stroke-width="1.5"/>
<circle cx="515" cy="142.8" r="6" fill="var(--m-tree)"/><circle cx="513.2" cy="141" r="3" fill="var(--m-tree2)"/>
<circle cx="540.2" cy="132" r="6" fill="var(--m-tree)"/><circle cx="538.4" cy="130.2" r="3" fill="var(--m-tree2)"/>
<circle cx="596.6" cy="133.2" r="6" fill="var(--m-tree)"/><circle cx="594.8" cy="131.4" r="3" fill="var(--m-tree2)"/>
<circle cx="597.8" cy="198" r="6" fill="var(--m-tree)"/><circle cx="596" cy="196.2" r="3" fill="var(--m-tree2)"/>
<circle cx="554" cy="229.2" r="6" fill="var(--m-tree)"/><circle cx="552.2" cy="227.4" r="3" fill="var(--m-tree2)"/>
<path d="M269 405L213.5 379.1A61.2 61.2 0 0 1 284.8 345.9Z" fill="var(--m-cream)"/>
<path d="M242.5 390.9A30 30 0 0 1 275.2 375.7" fill="none" stroke="var(--m-sand)" stroke-width="1.6"/>
<path d="M230.9 384.7A43.2 43.2 0 0 1 278 362.7" fill="none" stroke="var(--m-sand)" stroke-width="1.6"/>
<path d="M219.2 378.5A56.4 56.4 0 0 1 280.7 349.8" fill="none" stroke="var(--m-sand)" stroke-width="1.6"/>
<circle cx="269" cy="405" r="16.2" fill="var(--m-sand)"/>
<ellipse cx="289.4" cy="430.8" rx="7.8" ry="4.8" fill="var(--m-water)"/>
<circle cx="191" cy="348" r="6" fill="var(--m-tree)"/><circle cx="189.2" cy="346.2" r="3" fill="var(--m-tree2)"/>
<path d="M320 356.4L459.8 334.2L472.4 404.4L332.6 426.6ZM366.6 349L379.2 419.2M413.2 341.6L425.8 411.8" fill="none" stroke="var(--m-line)" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<path d="M321.8 366.2A25.7 25.7 0 0 1 330.8 416.8M470.6 394.6A25.7 25.7 0 0 1 461.6 344" fill="none" stroke="var(--m-line)" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<circle cx="396.2" cy="380.4" r="3.6" fill="none" stroke="var(--m-line)" stroke-width="1.6"/>
<path d="M716 75L911 43.8L950.6 299.4L755.6 330.6ZM735.8 202.8L930.8 171.6M774.5 65.6L779.6 98.9L857.6 86.4L852.5 53.2M814.1 321.2L809 288L887 275.5L892.1 308.8" fill="none" stroke="var(--m-line)" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
<circle cx="833.3" cy="187.2" r="28.8" fill="none" stroke="var(--m-line)" stroke-width="1.6"/>
<path d="M647.6 237L689 229.2L699.2 300L657.8 307.8ZM650.1 254.7L691.5 246.9M652.7 272.4L694.1 264.6M655.2 290.1L696.6 282.3" fill="none" stroke="var(--m-line)" stroke-width="1.4" stroke-linecap="round" opacity=".9"/>
<g transform="translate(1.5 3)" fill="var(--m-shadow)" stroke="var(--m-shadow)"><path d="M22.4 165.6A360.7 360.7 0 0 0 234.2 498.6L275 448.8A291.3 291.3 0 0 1 111.8 177.6Z" stroke-linejoin="round" stroke-width="6"/><path d="M113 129.2Q113 124.2 118 124.3L243 126.5Q248 126.6 248 131.6L248 169Q248 174 243 173.9L138.8 172.9Q134 172.8 134 168L134 168Q134 163.2 129.2 163.2L118 163.2Q113 163.2 113 158.2Z"/><path d="M260 114.2Q260 109.2 265 109.2L277.8 109.2Q282.8 109.2 282.8 104.2L282.8 102.2Q282.8 97.2 287.8 97.2L323.6 97.2Q327.8 97.2 327.8 93L327.8 93Q327.8 88.8 332 88.9L415.2 89.9Q420.2 90 420.2 95L420.2 97Q420.2 102 425.2 102.1L481.2 103.1Q486.2 103.2 486.2 108.2L486.2 146.8Q486.2 151.8 481.2 151.7L287.8 145.9Q282.8 145.8 282.8 140.8L282.8 140.6Q282.8 135.6 277.8 135.6L265 135.6Q260 135.6 260 130.6Z"/><path d="M495.2 69.8Q495.2 64.8 500.2 64.9L609.6 65.9Q614.6 66 614.6 71L614.6 71.8Q614.6 76.8 619.6 76.9L631.8 77.3Q636.8 77.4 636.8 82.4L636.8 99.4Q636.8 104.4 631.8 104.4L617.6 104.4Q613.4 104.4 613.1 108.6L613.1 108.6Q612.8 112.8 608.6 112.7L500.2 111.1Q495.2 111 495.2 106Z"/><path d="M621 117.8Q621.2 112.8 626.2 112.8L664.2 112.8Q669.2 112.8 669.9 117.7L682.9 206.9Q683.6 211.8 678.7 212.7L621.9 222.9Q617 223.8 617.2 218.8Z"/><path d="M469.5 180.2Q468.8 175.2 473.8 174.7L510 171.5Q515 171 515.7 175.9L525.1 238.1Q525.8 243 520.9 244L484.5 251Q479.6 252 478.9 247Z"/><path d="M287.8 261.1Q287 256.2 291.9 255.5L303.1 253.9Q308 253.2 308 248.2L308 246.2Q308 241.2 313 240.5L436.2 223.3Q441.2 222.6 441.8 227.6L443 238.6Q443.6 243.6 448.6 242.9L460.2 241.3Q465.2 240.6 466.1 245.5L469.1 262.7Q470 267.6 465.1 268.3L453.2 270Q449 270.6 449.6 274.8L449.6 274.8Q450.2 279 446 279.6L299.1 302.2Q294.2 303 293.4 298.1Z"/><path d="M486.3 273.7Q485.6 268.8 490.5 268.1L624.1 248.5Q629 247.8 629.8 252.7L664.2 470.9Q665 475.8 660.1 476.6L524.7 497.8Q519.8 498.6 519.1 493.7Z"/><path d="M729.9 369.7Q729.2 364.8 734.1 364.1L874.9 342.7Q879.8 342 880.5 346.9L892.9 431.9Q893.6 436.8 888.7 437.6L748.5 460Q743.6 460.8 742.9 455.9Z"/><path d="M275 450.6Q311 461.4 348.2 459L500 435.6L506 466.2L449 473.4L455.6 516.6L402.8 525L395.6 481.2A195.6 195.6 0 0 1 257 474.6Z" stroke-linejoin="round" stroke-width="6"/></g>
<path d="M22.4 165.6A360.7 360.7 0 0 0 234.2 498.6L275 448.8A291.3 291.3 0 0 1 111.8 177.6Z" fill="var(--m-bld)" stroke="var(--m-bld)" stroke-linejoin="round" stroke-width="6"/>
<path d="M113 129.2Q113 124.2 118 124.3L243 126.5Q248 126.6 248 131.6L248 169Q248 174 243 173.9L138.8 172.9Q134 172.8 134 168L134 168Q134 163.2 129.2 163.2L118 163.2Q113 163.2 113 158.2Z" fill="var(--m-bld)"/>
<path d="M260 114.2Q260 109.2 265 109.2L277.8 109.2Q282.8 109.2 282.8 104.2L282.8 102.2Q282.8 97.2 287.8 97.2L323.6 97.2Q327.8 97.2 327.8 93L327.8 93Q327.8 88.8 332 88.9L415.2 89.9Q420.2 90 420.2 95L420.2 97Q420.2 102 425.2 102.1L481.2 103.1Q486.2 103.2 486.2 108.2L486.2 146.8Q486.2 151.8 481.2 151.7L287.8 145.9Q282.8 145.8 282.8 140.8L282.8 140.6Q282.8 135.6 277.8 135.6L265 135.6Q260 135.6 260 130.6Z" fill="var(--m-bld)"/>
<path d="M495.2 69.8Q495.2 64.8 500.2 64.9L609.6 65.9Q614.6 66 614.6 71L614.6 71.8Q614.6 76.8 619.6 76.9L631.8 77.3Q636.8 77.4 636.8 82.4L636.8 99.4Q636.8 104.4 631.8 104.4L617.6 104.4Q613.4 104.4 613.1 108.6L613.1 108.6Q612.8 112.8 608.6 112.7L500.2 111.1Q495.2 111 495.2 106Z" fill="var(--m-bld)"/>
<path d="M621 117.8Q621.2 112.8 626.2 112.8L664.2 112.8Q669.2 112.8 669.9 117.7L682.9 206.9Q683.6 211.8 678.7 212.7L621.9 222.9Q617 223.8 617.2 218.8Z" fill="var(--m-bld)"/>
<path d="M469.5 180.2Q468.8 175.2 473.8 174.7L510 171.5Q515 171 515.7 175.9L525.1 238.1Q525.8 243 520.9 244L484.5 251Q479.6 252 478.9 247Z" fill="var(--m-bld)"/>
<path d="M287.8 261.1Q287 256.2 291.9 255.5L303.1 253.9Q308 253.2 308 248.2L308 246.2Q308 241.2 313 240.5L436.2 223.3Q441.2 222.6 441.8 227.6L443 238.6Q443.6 243.6 448.6 242.9L460.2 241.3Q465.2 240.6 466.1 245.5L469.1 262.7Q470 267.6 465.1 268.3L453.2 270Q449 270.6 449.6 274.8L449.6 274.8Q450.2 279 446 279.6L299.1 302.2Q294.2 303 293.4 298.1Z" fill="var(--m-bld)"/>
<path d="M486.3 273.7Q485.6 268.8 490.5 268.1L624.1 248.5Q629 247.8 629.8 252.7L664.2 470.9Q665 475.8 660.1 476.6L524.7 497.8Q519.8 498.6 519.1 493.7Z" fill="var(--m-bld)"/>
<path d="M729.9 369.7Q729.2 364.8 734.1 364.1L874.9 342.7Q879.8 342 880.5 346.9L892.9 431.9Q893.6 436.8 888.7 437.6L748.5 460Q743.6 460.8 742.9 455.9Z" fill="var(--m-bld)"/>
<path d="M275 450.6Q311 461.4 348.2 459L500 435.6L506 466.2L449 473.4L455.6 516.6L402.8 525L395.6 481.2A195.6 195.6 0 0 1 257 474.6Z" fill="var(--m-coral)" stroke="var(--m-coral)" stroke-linejoin="round" stroke-width="6"/>
<ellipse cx="428" cy="529.2" rx="40.8" ry="12.6" fill="var(--m-green)" transform="rotate(-6 428 529.2)"/>
<circle cx="405.2" cy="526.8" r="5.4" fill="var(--m-tree)"/><circle cx="403.6" cy="525.2" r="2.7" fill="var(--m-tree2)"/>
<circle cx="453.2" cy="519" r="5.4" fill="var(--m-tree)"/><circle cx="451.6" cy="517.4" r="2.7" fill="var(--m-tree2)"/>
<path d="M147.2 178.2Q147.2 175.2 150.2 175.2L203 175.8Q206 175.8 206 178.8L206 178.8Q206 181.8 203 181.8L150.2 181.2Q147.2 181.2 147.2 178.2Z" fill="var(--m-coral)"/>
<path d="M331.4 154.2Q331.4 151.2 334.4 151.3L411.8 153.5Q414.8 153.6 414.8 156.6L414.8 158.4Q414.8 161.4 411.8 161.3L334.4 159.1Q331.4 159 331.4 156Z" fill="var(--m-coral)"/>
<path d="M512.6 119.4Q512.6 116.4 515.6 116.4L592.4 117Q595.4 117 595.4 120L595.4 120.6Q595.4 123.6 592.4 123.6L515.6 123Q512.6 123 512.6 120Z" fill="var(--m-coral)"/>
<circle cx="254.6" cy="260.4" r="31.2" fill="var(--m-path)"/>
<circle cx="254.6" cy="260.4" r="26.4" fill="var(--m-coral)"/>
<path d="M245.6 231.6L263.6 231.6L263.6 289.2L245.6 289.2Z" fill="var(--m-path)"/>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(1.7 368 127.2)"><tspan x="368" y="127.2">Block F</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-8.7 354.2 276)"><tspan x="354.2" y="276">Block B</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(1.2 171.8 146.4)"><tspan x="171.8" y="146.4">Block G</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle"><tspan x="543.8" y="88.8">Block E</tspan></text>
<text class="map-label small" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 635 150)"><tspan x="635" y="150">Block D</tspan></text>
<text class="map-label dark" text-anchor="middle" dominant-baseline="middle" transform="rotate(-9 390.2 418.8)"><tspan x="390.2" y="418.8">Parade Square</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-9 581 408)"><tspan x="581" y="398">Canteen</tspan><tspan x="581" y="418">& Hall</tspan></text>
<text class="map-label" text-anchor="middle" dominant-baseline="middle" transform="rotate(-9 813.8 426)"><tspan x="813.8" y="416">Indoor</tspan><tspan x="813.8" y="436">Sports Hall</tspan></text>
<text class="map-label small" text-anchor="middle" dominant-baseline="middle" transform="rotate(4 306.8 475.2)"><tspan x="306.8" y="475.2">Foyer</tspan></text>
<path id="arc-a" d="M193.2 436.7A325.8 325.8 0 0 1 71.2 134.7" fill="none"/>
<text class="map-label" dominant-baseline="middle"><textPath href="#arc-a" startOffset="50%" text-anchor="middle">Block A</textPath></text>
`;

// Where the TV stands, shown as "You are here": the General Office in Block A.
const MAP_HERE = 'blocka';
const MAP_HERE_AT = [22, 465];   // top-left of the "You are here" box

// lines: what is there, one entry per line. Chinese names are drafts to be checked.
const PLACES = [
  { id: 'blocka', en: 'Block A',            zh: 'A座',        pin: [208, 455], lines: ['General Office'] },
  { id: 'blockb', en: 'Block B',            zh: 'B座',        pin: [432, 264], lines: ['Science labs', 'Food labs'] },
  { id: 'blockd', en: 'Block D',            zh: 'D座',        pin: [660, 214], lines: ['Bibliotheca@NH 开卷楼', 'Arts Loft'] },
  { id: 'blocke', en: 'Block E',            zh: 'E座',        pin: [625, 103], lines: [] },
  { id: 'blockf', en: 'Block F',            zh: 'F座',        pin: [450, 136], lines: ['Green House'] },
  { id: 'blockg', en: 'Block G',            zh: 'G座',        pin: [233, 163], lines: [] },
  { id: 'hall',   en: 'Canteen & Hall',     zh: '食堂与礼堂', pin: [578, 336], lines: ['Level 1: Canteen', 'Level 2: Hall'] },
  { id: 'foyer',  en: 'Foyer',              zh: '前厅',       pin: [360, 482], lines: ['Main entrance'] },
  { id: 'ish',    en: 'Indoor Sports Hall', zh: '室内体育馆', pin: [810, 397], lines: [] },
  { id: 'parade', en: 'Parade Square',      zh: '集合广场',   pin: [463, 366], lines: [] },
];

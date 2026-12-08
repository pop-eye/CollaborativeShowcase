/**
 * Simplified architectural wireframe SVGs for the School of Digital Arts (SODA)
 * All 4 floors share the exact same 640×420 viewBox so lifts, staircases,
 * and the main building core align vertically in the 3D stack, while Floors 2 & 3
 * cantilever out to the west just like the real building.
 */

window.SODA_FLOORS = [
  {
    id: '03',
    shortLabel: '03',
    name: 'Third Floor',
    subtitle: 'Studios, Production Suites & Cantilever Wing',
    svg: `
      <svg viewBox="0 0 640 420" class="floor-svg" aria-label="Third Floor wireframe plan">
        <!-- Outer building shell (includes cantilevered west wing) -->
        <path class="shell-fill" d="M 24 40 H 616 V 134 H 608 V 382 H 206 V 142 H 24 Z" />

        <!-- Subtle interior zones -->
        <!-- Cantilever wing studios 3.10 - 3.11 -->
        <rect class="zone-studio" x="28" y="44" width="142" height="94" />
        <rect class="zone-studio" x="170" y="44" width="36" height="68" />
        <!-- Top row studios 3.12 - 3.17 -->
        <rect class="zone-studio" x="206" y="44" width="76" height="68" />
        <rect class="zone-studio" x="282" y="44" width="60" height="68" />
        <rect class="zone-studio" x="342" y="44" width="62" height="68" />
        <rect class="zone-studio" x="404" y="44" width="62" height="68" />
        <rect class="zone-studio" x="466" y="44" width="62" height="68" />
        <rect class="zone-studio" x="528" y="44" width="84" height="86" />

        <!-- Central island studios 3.22, 3.21, 3.24, 3.20, 3.19, 3.18 -->
        <rect class="zone-studio" x="278" y="138" width="58" height="34" />
        <rect class="zone-studio" x="278" y="172" width="58" height="36" />
        <rect class="zone-studio" x="342" y="138" width="36" height="34" />
        <rect class="zone-studio" x="342" y="172" width="36" height="36" />
        <rect class="zone-studio" x="378" y="138" width="32" height="70" />
        <rect class="zone-studio" x="410" y="138" width="94" height="70" />

        <!-- Lower-left small suites 3.08 - 3.04 -->
        <rect class="zone-studio" x="212" y="232" width="44" height="28" />
        <rect class="zone-studio" x="212" y="260" width="44" height="28" />
        <rect class="zone-studio" x="212" y="288" width="44" height="28" />
        <rect class="zone-studio" x="212" y="316" width="44" height="60" />
        <rect class="zone-studio" x="256" y="348" width="32" height="28" />

        <!-- Lower-center large studios 3.03, 3.02, 3.01 -->
        <path class="zone-studio" d="M 256 232 H 344 V 302 H 404 V 376 H 288 V 348 H 256 Z" />
        <rect class="zone-studio" x="344" y="232" width="60" height="70" />
        <rect class="zone-studio" x="404" y="232" width="96" height="144" />

        <!-- Circulation corridor hint -->
        <path class="corridor-line" d="M 176 125 H 520 V 372 M 266 125 V 220 H 520" />

        <!-- Core: West Stairs -->
        <g class="core-stairs">
          <rect x="212" y="138" width="38" height="84" />
          <line x1="212" y1="158" x2="250" y2="158" />
          <line x1="212" y1="168" x2="250" y2="168" />
          <line x1="212" y1="178" x2="250" y2="178" />
          <line x1="212" y1="188" x2="250" y2="188" />
          <line x1="212" y1="198" x2="250" y2="198" />
          <text x="231" y="214" class="core-label">STAIRS</text>
        </g>

        <!-- Core: Lifts (3 stacked) & East Stairs -->
        <g class="core-lifts">
          <rect x="536" y="138" width="30" height="26" />
          <rect x="536" y="167" width="30" height="26" />
          <rect x="536" y="196" width="30" height="26" />
          <text x="551" y="155" class="lift-label">L</text>
          <text x="551" y="184" class="lift-label">L</text>
          <text x="551" y="213" class="lift-label">L</text>
        </g>
        <g class="core-stairs">
          <rect x="570" y="138" width="32" height="84" />
          <line x1="570" y1="156" x2="602" y2="156" />
          <line x1="570" y1="166" x2="602" y2="166" />
          <line x1="570" y1="176" x2="602" y2="176" />
          <line x1="570" y1="186" x2="602" y2="186" />
          <line x1="570" y1="196" x2="602" y2="196" />
        </g>

        <!-- Core: WC -->
        <g class="core-wc">
          <rect x="536" y="280" width="66" height="44" />
          <text x="569" y="306" class="core-label">WC</text>
        </g>

        <!-- Outer bold architectural outline -->
        <path class="shell-stroke" d="M 24 40 H 616 V 134 H 608 V 382 H 206 V 142 H 24 Z" />

        <!-- Subtle Room Labels -->
        <text x="99" y="96" class="room-label">3.10</text>
        <text x="244" y="82" class="room-label">3.12</text>
        <text x="312" y="82" class="room-label">3.13</text>
        <text x="373" y="82" class="room-label">3.14</text>
        <text x="435" y="82" class="room-label">3.15</text>
        <text x="497" y="82" class="room-label">3.16</text>
        <text x="570" y="92" class="room-label">3.17</text>
        <text x="457" y="177" class="room-label">3.18</text>
        <text x="328" y="328" class="room-label">3.03</text>
        <text x="374" y="271" class="room-label">3.02</text>
        <text x="452" y="308" class="room-label">3.01</text>
      </svg>
    `
  },
  {
    id: '02',
    shortLabel: '02',
    name: 'Second Floor',
    subtitle: 'Open Studio, Digital Labs & Cantilever Wing',
    svg: `
      <svg viewBox="0 0 640 420" class="floor-svg" aria-label="Second Floor wireframe plan">
        <!-- Outer building shell (includes cantilevered west wing) -->
        <path class="shell-fill" d="M 24 40 H 616 V 134 H 608 V 382 H 206 V 142 H 24 Z" />

        <!-- Cantilever wing 2.15 - 2.18 -->
        <rect class="zone-studio" x="28" y="44" width="128" height="94" />
        <rect class="zone-studio" x="156" y="44" width="26" height="68" />
        <rect class="zone-studio" x="182" y="44" width="26" height="68" />
        <rect class="zone-studio" x="208" y="44" width="76" height="68" />

        <!-- Large Open-Plan Studio 2.19 & 2.23 -->
        <path class="zone-studio" d="M 284 44 H 532 V 130 H 502 V 172 H 284 Z" />
        <rect class="zone-studio" x="532" y="44" width="80" height="86" />

        <!-- Middle row small booths -->
        <rect class="zone-utility" x="284" y="190" width="218" height="34" />
        <line class="inner-wall" x1="330" y1="190" x2="330" y2="224" />
        <line class="inner-wall" x1="382" y1="190" x2="382" y2="224" />
        <line class="inner-wall" x1="452" y1="190" x2="452" y2="224" />

        <!-- Lower row studios 2.12, 2.11, 2.06, 2.03, 2.02, 2.01 -->
        <rect class="zone-studio" x="212" y="264" width="66" height="112" />
        <rect class="zone-studio" x="278" y="264" width="66" height="112" />
        <rect class="zone-studio" x="344" y="264" width="64" height="112" />
        <rect class="zone-studio" x="408" y="232" width="94" height="72" />
        <rect class="zone-studio" x="408" y="304" width="28" height="72" />
        <rect class="zone-studio" x="436" y="304" width="66" height="72" />

        <!-- Circulation corridor hint -->
        <path class="corridor-line" d="M 164 126 H 268 V 182 H 518 V 372" />

        <!-- Core: West Stairs -->
        <g class="core-stairs">
          <rect x="212" y="138" width="38" height="84" />
          <line x1="212" y1="158" x2="250" y2="158" />
          <line x1="212" y1="168" x2="250" y2="168" />
          <line x1="212" y1="178" x2="250" y2="178" />
          <line x1="212" y1="188" x2="250" y2="188" />
          <line x1="212" y1="198" x2="250" y2="198" />
          <text x="231" y="214" class="core-label">STAIRS</text>
        </g>

        <!-- Core: Lifts & East Stairs -->
        <g class="core-lifts">
          <rect x="536" y="138" width="30" height="26" />
          <rect x="536" y="167" width="30" height="26" />
          <rect x="536" y="196" width="30" height="26" />
          <text x="551" y="155" class="lift-label">L</text>
          <text x="551" y="184" class="lift-label">L</text>
          <text x="551" y="213" class="lift-label">L</text>
        </g>
        <g class="core-stairs">
          <rect x="570" y="138" width="32" height="84" />
          <line x1="570" y1="156" x2="602" y2="156" />
          <line x1="570" y1="166" x2="602" y2="166" />
          <line x1="570" y1="176" x2="602" y2="176" />
          <line x1="570" y1="186" x2="602" y2="186" />
          <line x1="570" y1="196" x2="602" y2="196" />
        </g>

        <!-- Core: WC -->
        <g class="core-wc">
          <rect x="536" y="280" width="66" height="44" />
          <text x="569" y="306" class="core-label">WC</text>
        </g>

        <!-- Outer bold architectural outline -->
        <path class="shell-stroke" d="M 24 40 H 616 V 134 H 608 V 382 H 206 V 142 H 24 Z" />

        <!-- Subtle Room Labels -->
        <text x="92" y="96" class="room-label">2.15</text>
        <text x="246" y="82" class="room-label">2.18</text>
        <text x="404" y="114" class="room-label">2.19</text>
        <text x="572" y="92" class="room-label">2.23</text>
        <text x="245" y="324" class="room-label">2.12</text>
        <text x="311" y="324" class="room-label">2.11</text>
        <text x="376" y="324" class="room-label">2.06</text>
        <text x="455" y="272" class="room-label">2.03</text>
        <text x="469" y="344" class="room-label">2.01</text>
      </svg>
    `
  },
  {
    id: '01',
    shortLabel: '01',
    name: 'First Floor',
    subtitle: 'Atrium Balcony, Green Screen & Edit Suites',
    svg: `
      <svg viewBox="0 0 640 420" class="floor-svg" aria-label="First Floor wireframe plan">
        <!-- Outer building shell (main core footprint) -->
        <path class="shell-fill" d="M 206 40 H 592 V 134 H 608 V 382 H 206 Z" />

        <!-- Open Atrium Void above Ground Floor -->
        <rect class="zone-void" x="284" y="44" width="180" height="72" />
        <text x="374" y="84" class="void-label">ATRIUM VOID</text>

        <!-- Top-left & Top-right rooms 1.07, 1.12, 1.13 -->
        <rect class="zone-studio" x="212" y="44" width="72" height="86" />
        <rect class="zone-studio" x="464" y="44" width="70" height="66" />
        <rect class="zone-studio" x="534" y="44" width="52" height="86" />

        <!-- Feature Atrium Stairs -->
        <g class="core-stairs">
          <rect x="334" y="116" width="114" height="20" />
          <line x1="348" y1="116" x2="348" y2="136" />
          <line x1="358" y1="116" x2="358" y2="136" />
          <line x1="368" y1="116" x2="368" y2="136" />
          <line x1="414" y1="116" x2="414" y2="136" />
          <line x1="424" y1="116" x2="424" y2="136" />
          <line x1="434" y1="116" x2="434" y2="136" />
        </g>

        <!-- Middle row studios 1.08, 1.09, 1.10 -->
        <rect class="zone-studio" x="278" y="140" width="66" height="66" />
        <rect class="zone-studio" x="344" y="140" width="66" height="66" />
        <rect class="zone-studio" x="410" y="140" width="68" height="66" />

        <!-- Lower-left rooms 1.05, 1.03, 1.02 -->
        <rect class="zone-studio" x="212" y="264" width="68" height="112" />
        <rect class="zone-studio" x="280" y="256" width="52" height="46" />
        <rect class="zone-studio" x="280" y="302" width="64" height="74" />

        <!-- Large main studio 1.01 -->
        <rect class="zone-studio" x="344" y="232" width="154" height="144" />

        <!-- Circulation corridor hint -->
        <path class="corridor-line" d="M 264 132 V 218 H 518 V 372 M 464 126 H 518 V 218" />

        <!-- Core: West Stairs -->
        <g class="core-stairs">
          <rect x="212" y="138" width="38" height="84" />
          <line x1="212" y1="158" x2="250" y2="158" />
          <line x1="212" y1="168" x2="250" y2="168" />
          <line x1="212" y1="178" x2="250" y2="178" />
          <line x1="212" y1="188" x2="250" y2="188" />
          <line x1="212" y1="198" x2="250" y2="198" />
          <text x="231" y="214" class="core-label">STAIRS</text>
        </g>

        <!-- Core: Lifts & East Stairs -->
        <g class="core-lifts">
          <rect x="536" y="138" width="30" height="26" />
          <rect x="536" y="167" width="30" height="26" />
          <rect x="536" y="196" width="30" height="26" />
          <text x="551" y="155" class="lift-label">L</text>
          <text x="551" y="184" class="lift-label">L</text>
          <text x="551" y="213" class="lift-label">L</text>
        </g>
        <g class="core-stairs">
          <rect x="570" y="138" width="32" height="84" />
          <line x1="570" y1="156" x2="602" y2="156" />
          <line x1="570" y1="166" x2="602" y2="166" />
          <line x1="570" y1="176" x2="602" y2="176" />
          <line x1="570" y1="186" x2="602" y2="186" />
          <line x1="570" y1="196" x2="602" y2="196" />
        </g>

        <!-- Core: WC -->
        <g class="core-wc">
          <rect x="536" y="280" width="66" height="44" />
          <text x="569" y="306" class="core-label">WC</text>
        </g>

        <!-- Outer bold architectural outline -->
        <path class="shell-stroke" d="M 206 40 H 592 V 134 H 608 V 382 H 206 Z" />

        <!-- Subtle Room Labels -->
        <text x="248" y="90" class="room-label">1.07</text>
        <text x="499" y="80" class="room-label">1.12</text>
        <text x="560" y="90" class="room-label">1.13</text>
        <text x="311" y="177" class="room-label">1.08</text>
        <text x="377" y="177" class="room-label">1.09</text>
        <text x="444" y="177" class="room-label">1.10</text>
        <text x="246" y="324" class="room-label">1.05</text>
        <text x="306" y="284" class="room-label">1.03</text>
        <text x="312" y="344" class="room-label">1.02</text>
        <text x="421" y="308" class="room-label">1.01</text>
      </svg>
    `
  },
  {
    id: '00',
    shortLabel: 'GF',
    name: 'Ground Floor',
    subtitle: 'Main Entrance, Reception, Modal Gallery & Screening Room',
    svg: `
      <svg viewBox="0 0 640 420" class="floor-svg" aria-label="Ground Floor wireframe plan">
        <!-- Outer building shell with iconic twin semi-circular entrance lobbies -->
        <path class="shell-fill" d="M 206 44 H 592 V 82 A 22 22 0 0 1 592 126 H 608 V 382 H 206 V 126 A 22 22 0 0 1 206 82 Z" />

        <!-- Public Foyer / Atrium -->
        <rect class="zone-public" x="212" y="48" width="374" height="74" />

        <!-- Reception Desk Marker -->
        <rect class="zone-accent" x="478" y="106" width="24" height="14" rx="2" />
        <text x="490" y="99" class="core-label">RECEPTION</text>

        <!-- Central Screening / Cinema Space -->
        <path class="zone-studio" d="M 358 148 H 458 L 484 168 V 230 H 334 V 168 Z" />
        <text x="409" y="196" class="room-label">CINEMA</text>

        <!-- Large Ground Floor Modal Gallery / Exhibition Hall -->
        <path class="zone-studio" d="M 284 234 H 484 V 256 H 498 V 376 H 284 Z" />
        <text x="391" y="314" class="room-label">GALLERY</text>

        <!-- Lower-left utility / back-of-house -->
        <rect class="zone-utility" x="212" y="234" width="72" height="142" />
        <line class="inner-wall" x1="212" y1="300" x2="284" y2="300" />

        <!-- Circulation path through foyer & gallery -->
        <path class="corridor-line" d="M 200 104 H 598 M 302 104 V 242 H 516 V 104" />

        <!-- Core: West Stairs -->
        <g class="core-stairs">
          <rect x="212" y="138" width="38" height="84" />
          <line x1="212" y1="158" x2="250" y2="158" />
          <line x1="212" y1="168" x2="250" y2="168" />
          <line x1="212" y1="178" x2="250" y2="178" />
          <line x1="212" y1="188" x2="250" y2="188" />
          <line x1="212" y1="198" x2="250" y2="198" />
          <text x="231" y="214" class="core-label">STAIRS</text>
        </g>

        <!-- Core: Lifts & East Stairs -->
        <g class="core-lifts">
          <rect x="536" y="138" width="30" height="26" />
          <rect x="536" y="167" width="30" height="26" />
          <rect x="536" y="196" width="30" height="26" />
          <text x="551" y="155" class="lift-label">L</text>
          <text x="551" y="184" class="lift-label">L</text>
          <text x="551" y="213" class="lift-label">L</text>
        </g>
        <g class="core-stairs">
          <rect x="570" y="138" width="32" height="84" />
          <line x1="570" y1="156" x2="602" y2="156" />
          <line x1="570" y1="166" x2="602" y2="166" />
          <line x1="570" y1="176" x2="602" y2="176" />
          <line x1="570" y1="186" x2="602" y2="186" />
          <line x1="570" y1="196" x2="602" y2="196" />
        </g>

        <!-- Core: WC -->
        <g class="core-wc">
          <rect x="536" y="280" width="66" height="32" />
          <text x="569" y="300" class="core-label">WC</text>
        </g>

        <!-- Entrance markers -->
        <text x="172" y="108" class="entrance-label">IN</text>
        <text x="626" y="108" class="entrance-label">IN</text>

        <!-- Outer bold architectural outline -->
        <path class="shell-stroke" d="M 206 44 H 592 V 82 A 22 22 0 0 1 592 126 H 608 V 382 H 206 V 126 A 22 22 0 0 1 206 82 Z" />

        <!-- Subtle labels -->
        <text x="399" y="84" class="room-label">FOYER</text>
      </svg>
    `
  }
];

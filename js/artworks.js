/* ==========================================================================
   PICHWAI ROYALE — HANDCRAFTED MINIATURE ARTWORK & ORNAMENT GENERATOR
   Populates authentic Nathdwara Pichwai paintings, peacocks, animated
   blooming lotuses, rotating mandalas, and Mewar cartography with painterly
   gouache displacement filters and cloth/parchment pigment layering.
   ========================================================================== */

(function (global) {
  "use strict";

  const PALETTE = {
    emerald: "#123B32",
    emeraldDeep: "#0B241F",
    forest: "#173F35",
    pink: "#D88C9A",
    pinkDeep: "#A65364",
    pinkLight: "#F3CAD2",
    gold: "#C5A15B",
    goldBright: "#EBD197",
    goldDark: "#876528",
    ivory: "#F5EBD8",
    skinWarm: "#E8C3A8",
    skinShade: "#CE9D7F"
  };

  /**
   * Generates a multi-petal animated SVG blooming lotus.
   */
  function createBloomingLotusSVG(variant = "divider") {
    const uid = "l_" + Math.random().toString(36).slice(2, 8);
    const w = variant === "pond" ? 1200 : 180;
    const h = variant === "pond" ? 190 : 74;

    if (variant === "pond") {
      // Wide foreground lotus pond strip for the Hero section
      const lotuses = [
        { x: 110, y: 126, s: 0.92, rot: -4 },
        { x: 285, y: 145, s: 0.72, rot: 5 },
        { x: 470, y: 138, s: 0.62, rot: -3 },
        { x: 740, y: 142, s: 0.64, rot: 4 },
        { x: 920, y: 146, s: 0.75, rot: -5 },
        { x: 1090, y: 124, s: 0.94, rot: 3 }
      ];
      return `
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="${uid}_pond" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#123B32" stop-opacity="0"/>
              <stop offset="55%" stop-color="#0E2E27" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#09211C" stop-opacity="0.96"/>
            </linearGradient>
          </defs>
          <rect width="${w}" height="${h}" fill="url(#${uid}_pond)"/>
          ${lotuses
            .map(
              (lt, idx) => `
            <g transform="translate(${lt.x}, ${lt.y}) scale(${lt.s}) rotate(${lt.rot})" class="pond-lotus-cluster" data-pond-lotus="${idx}">
              <!-- Lily pad -->
              <path d="M-54,18 C-56,4 -32,-6 0,-6 C32,-6 56,4 54,18 C52,32 24,40 -4,38 L6,18 L-14,37 C-38,35 -52,28 -54,18 Z"
                fill="#195241" stroke="#C5A15B" stroke-width="1.2" stroke-opacity="0.65" filter="url(#pichwai-gouache)"/>
              <path d="M-36,16 Q0,10 34,17 M-22,26 Q0,18 20,27" stroke="#2D7861" stroke-width="0.9" fill="none" opacity="0.6"/>
              <!-- Sinuous stem -->
              <path d="M0,18 Q-4,2 0,-12" stroke="#2B745D" stroke-width="3.2" fill="none"/>
              ${singleLotusHeadSVG(0, -12, 1)}
            </g>`
            )
            .join("")}
        </svg>`;
    }

    return `
      <svg viewBox="0 0 180 74" class="bloom-lotus-svg" aria-hidden="true">
        <path d="M12,56 Q55,62 90,56 Q125,62 168,56" fill="none" stroke="url(#goldGrad)" stroke-width="1.1" opacity="0.7"/>
        <circle cx="24" cy="56" r="2.2" fill="#C5A15B" opacity="0.8"/>
        <circle cx="156" cy="56" r="2.2" fill="#C5A15B" opacity="0.8"/>
        <g transform="translate(90, 56) scale(0.78)">
          ${singleLotusHeadSVG(0, 0, 1)}
        </g>
      </svg>`;
  }

  function singleLotusHeadSVG(cx, cy, s) {
    return `
      <g transform="translate(${cx},${cy}) scale(${s})" filter="url(#pichwai-gouache)">
        <!-- Outer Sepals -->
        <path class="lotus-petal outer-l" d="M0,0 C-18,-6 -34,-22 -36,-38 C-20,-34 -8,-18 0,0 Z" fill="#1C5A48" stroke="#C5A15B" stroke-width="0.9"/>
        <path class="lotus-petal outer-r" d="M0,0 C18,-6 34,-22 36,-38 C20,-34 8,-18 0,0 Z" fill="#1C5A48" stroke="#C5A15B" stroke-width="0.9"/>
        <!-- Back Deep Rose Petals -->
        <path class="lotus-petal outer-l" d="M0,0 C-22,-10 -34,-34 -26,-52 C-12,-40 -4,-20 0,0 Z" fill="#A65364" stroke="#EBD197" stroke-width="0.8"/>
        <path class="lotus-petal outer-r" d="M0,0 C22,-10 34,-34 26,-52 C12,-40 4,-20 0,0 Z" fill="#A65364" stroke="#EBD197" stroke-width="0.8"/>
        <!-- Mid Lotus Pink Petals -->
        <path class="lotus-petal mid-l" d="M0,0 C-16,-16 -22,-42 -13,-60 C-3,-46 0,-24 0,0 Z" fill="url(#lotusPetalGrad)" stroke="#F5EBD8" stroke-width="0.85"/>
        <path class="lotus-petal mid-r" d="M0,0 C16,-16 22,-42 13,-60 C3,-46 0,-24 0,0 Z" fill="url(#lotusPetalGrad)" stroke="#F5EBD8" stroke-width="0.85"/>
        <!-- Center Luminous Crown Petal -->
        <path class="lotus-petal center-petal" d="M0,0 C-13,-22 -12,-48 0,-66 C12,-48 13,-22 0,0 Z" fill="url(#lotusInnerGrad)" stroke="#EBD197" stroke-width="1"/>
        <!-- Gold Pollen Stamens -->
        <g class="gold-stamens">
          <ellipse cx="0" cy="-7" rx="8.5" ry="4.5" fill="#C5A15B"/>
          <path d="M-6,-9 L-10,-20 M-3,-10 L-5,-23 M0,-10 L0,-24 M3,-10 L5,-23 M6,-9 L10,-20" stroke="#EBD197" stroke-width="1.1"/>
          <circle cx="-10" cy="-20" r="1.4" fill="#FFF5EA"/>
          <circle cx="-5" cy="-23" r="1.4" fill="#FFF5EA"/>
          <circle cx="0" cy="-24" r="1.6" fill="#FFF5EA"/>
          <circle cx="5" cy="-23" r="1.4" fill="#FFF5EA"/>
          <circle cx="10" cy="-20" r="1.4" fill="#FFF5EA"/>
        </g>
      </g>`;
  }

  /**
   * Hand-painted Nathdwara Royal Peacock with iridescent feather eyes & floral vines.
   */
  function createPeacockSVG(side = "left") {
    const flip = side === "right" ? 'transform="scale(-1, 1) translate(-340, 0)"' : "";
    const eyes = [
      [58, 128], [38, 166], [34, 208], [46, 250], [72, 286],
      [96, 146], [78, 188], [76, 232], [98, 270], [116, 304]
    ];
    return `
      <svg viewBox="0 0 340 420" class="peacock-svg" aria-hidden="true">
        <defs>
          <linearGradient id="pkBody_${side}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E6B58"/>
            <stop offset="55%" stop-color="#12473B"/>
            <stop offset="100%" stop-color="#0B2A23"/>
          </linearGradient>
          <linearGradient id="pkWing_${side}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EBD197"/>
            <stop offset="60%" stop-color="#C5A15B"/>
            <stop offset="100%" stop-color="#876528"/>
          </linearGradient>
        </defs>
        <g ${flip} filter="url(#pichwai-gouache)">
          <!-- Flowing floral lotus vine beneath perch -->
          <path d="M12,380 Q95,335 190,348 T315,310" fill="none" stroke="#C5A15B" stroke-width="2.2" opacity="0.82"/>
          <path d="M90,352 Q115,310 155,318" fill="none" stroke="#2D7B63" stroke-width="2"/>
          <g transform="translate(158,318) scale(0.55)">${singleLotusHeadSVG(0, 0, 1)}</g>
          <g transform="translate(278,325) scale(0.42) rotate(18)">${singleLotusHeadSVG(0, 0, 1)}</g>

          <!-- Sweeping Iridescent Tail Plumes -->
          <g class="peacock-plume-fan">
            ${eyes
              .map(
                ([ex, ey]) => `
              <path d="M174,242 Q${(174 + ex) / 2 - 22},${(242 + ey) / 2 - 12} ${ex},${ey}"
                fill="none" stroke="#2A7A63" stroke-width="2.1" opacity="0.88"/>
              <path d="M174,242 Q${(174 + ex) / 2 - 18},${(242 + ey) / 2 - 6} ${ex},${ey}"
                fill="none" stroke="#C5A15B" stroke-width="0.7" opacity="0.65"/>
              <ellipse cx="${ex}" cy="${ey}" rx="12" ry="9" transform="rotate(-20 ${ex} ${ey})" fill="#C5A15B" opacity="0.92"/>
              <ellipse cx="${ex}" cy="${ey}" rx="7.5" ry="5.5" transform="rotate(-20 ${ex} ${ey})" fill="#123B32"/>
              <ellipse cx="${ex + 1}" cy="${ey}" rx="3.8" ry="2.8" transform="rotate(-20 ${ex} ${ey})" fill="#D88C9A"/>
            `
              )
              .join("")}
          </g>

          <!-- Graceful S-Curved Peacock Neck & Body -->
          <path d="M236,96 C252,118 250,152 232,186 C214,220 202,258 164,274 C132,286 106,274 114,248 C126,216 154,198 182,164 C202,140 206,108 214,92 Z"
            fill="url(#pkBody_${side})" stroke="#C5A15B" stroke-width="1.4"/>
          <!-- Golden Breast Stippling & Wing -->
          <path d="M192,188 C176,222 142,252 124,254 C128,232 152,202 192,188 Z"
            fill="url(#pkWing_${side})" stroke="#F5EBD8" stroke-width="0.9"/>
          <path d="M138,244 Q162,226 184,202 M146,248 Q168,234 188,214" stroke="#876528" stroke-width="1" fill="none"/>

          <!-- Legs gripping vine -->
          <path d="M168,270 L168,342 M182,268 L186,344" stroke="#C5A15B" stroke-width="2.4" stroke-linecap="round"/>

          <!-- Head, Almond Eye, Beak & Royal Triple Kalgi Crest -->
          <ellipse cx="224" cy="92" rx="14" ry="11.5" fill="#185C4B" stroke="#C5A15B" stroke-width="1.1"/>
          <path d="M236,88 L258,95 L236,99 Z" fill="#EBD197"/>
          <circle cx="227" cy="90" r="3" fill="#F5EBD8"/>
          <circle cx="228" cy="90" r="1.5" fill="#0B241F"/>
          <path d="M218,82 Q204,60 198,52 M222,81 Q215,56 214,48 M227,82 Q226,57 229,50"
            stroke="#C5A15B" stroke-width="1.3" fill="none"/>
          <circle cx="198" cy="52" r="3.4" fill="#D88C9A" stroke="#EBD197" stroke-width="0.8"/>
          <circle cx="214" cy="48" r="3.4" fill="#D88C9A" stroke="#EBD197" stroke-width="0.8"/>
          <circle cx="229" cy="50" r="3.4" fill="#D88C9A" stroke="#EBD197" stroke-width="0.8"/>
        </g>
      </svg>`;
  }

  /**
   * Interactive Rotating Nathdwara Ornamental Lotus Mandala Frame
   */
  function createMandalaSVG(rings = 16, size = 400) {
    const cx = size / 2;
    const cy = size / 2;
    const petalsOuter = Array.from({ length: rings }, (_, i) => {
      const deg = (360 / rings) * i;
      return `<path d="M${cx},${cy - size * 0.45} C${cx + 12},${cy - size * 0.36} ${cx + 8},${cy - size * 0.28} ${cx},${cy - size * 0.26} C${cx - 8},${cy - size * 0.28} ${cx - 12},${cy - size * 0.36} ${cx},${cy - size * 0.45} Z"
        fill="#D88C9A" fill-opacity="0.34" stroke="#C5A15B" stroke-width="1" transform="rotate(${deg} ${cx} ${cy})"/>`;
    }).join("");

    const petalsInner = Array.from({ length: 12 }, (_, i) => {
      const deg = (360 / 12) * i + 15;
      return `<path d="M${cx},${cy - size * 0.30} C${cx + 10},${cy - size * 0.23} ${cx + 6},${cy - size * 0.16} ${cx},${cy - size * 0.15} C${cx - 6},${cy - size * 0.16} ${cx - 10},${cy - size * 0.23} ${cx},${cy - size * 0.30} Z"
        fill="#C5A15B" fill-opacity="0.28" stroke="#EBD197" stroke-width="0.9" transform="rotate(${deg} ${cx} ${cy})"/>`;
    }).join("");

    return `
      <svg viewBox="0 0 ${size} ${size}" class="mandala-svg" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${size * 0.47}" fill="none" stroke="#C5A15B" stroke-width="1.3" stroke-dasharray="6 4"/>
        <circle cx="${cx}" cy="${cy}" r="${size * 0.43}" fill="none" stroke="#D88C9A" stroke-width="0.9" opacity="0.7"/>
        <g class="mandala-ring-outer">${petalsOuter}</g>
        <g class="mandala-ring-inner">${petalsInner}</g>
        <circle cx="${cx}" cy="${cy}" r="${size * 0.22}" fill="none" stroke="#C5A15B" stroke-width="1.2"/>
      </svg>`;
  }

  /**
   * Hero Sacred Ganesh & Lotus Crest
   */
  function createGaneshCrestSVG() {
    return `
      <svg viewBox="0 0 150 76" aria-hidden="true">
        <path d="M10,56 Q48,66 75,58 Q102,66 140,56" fill="none" stroke="url(#goldGrad)" stroke-width="1.4"/>
        <!-- Subtle Kalash & Lotus Crown Emblem -->
        <g transform="translate(75, 48)">
          <path d="M-24,4 C-16,-12 16,-12 24,4 C14,14 -14,14 -24,4 Z" fill="#173F35" stroke="#C5A15B" stroke-width="1.2"/>
          <path d="M0,-38 C9,-22 10,-6 0,6 C-10,-6 -9,-22 0,-38 Z" fill="url(#lotusInnerGrad)" stroke="#C5A15B" stroke-width="1"/>
          <path d="M0,4 C-16,-4 -24,-20 -18,-30 C-6,-22 -2,-8 0,4 Z" fill="url(#lotusPetalGrad)" stroke="#EBD197" stroke-width="0.9"/>
          <path d="M0,4 C16,-4 24,-20 18,-30 C6,-22 2,-8 0,4 Z" fill="url(#lotusPetalGrad)" stroke="#EBD197" stroke-width="0.9"/>
          <circle cx="0" cy="-16" r="2.6" fill="#EBD197"/>
          <!-- Sacred Tilak -->
          <path d="M-5,2 Q0,8 5,2" fill="none" stroke="#EBD197" stroke-width="1.3"/>
        </g>
      </svg>`;
  }

  /**
   * Hand-Painted Royal Bride Miniature Portrait (Rajkumari Vaidehi)
   */
  function createBridePortraitSVG() {
    return `
      <svg viewBox="0 0 420 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="brideHalo" cx="50%" cy="32%" r="45%">
            <stop offset="0%" stop-color="#EBD197" stop-opacity="0.55"/>
            <stop offset="55%" stop-color="#C5A15B" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#123B32" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="brideLehenga" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E604E"/>
            <stop offset="55%" stop-color="#123B32"/>
            <stop offset="100%" stop-color="#09211B"/>
          </linearGradient>
          <linearGradient id="brideOdhani" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F3CAD2" stop-opacity="0.72"/>
            <stop offset="50%" stop-color="#D88C9A" stop-opacity="0.62"/>
            <stop offset="100%" stop-color="#A65364" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="brideSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F1D0B6"/>
            <stop offset="70%" stop-color="#E2B698"/>
            <stop offset="100%" stop-color="#C89375"/>
          </linearGradient>
          <clipPath id="brideArchClip">
            <path d="M22,504 L22,154 Q22,96 76,78 Q128,44 166,34 Q210,16 254,34 Q292,44 344,78 Q398,96 398,154 L398,504 Z"/>
          </clipPath>
        </defs>

        <!-- Textured Pichwai Cloth Background clipped inside Mewar Cusped Arch -->
        <g clip-path="url(#brideArchClip)">
          <image href="assets/emerald-cloth-bg.jpg" width="420" height="520" preserveAspectRatio="xMidYMid slice" opacity="0.92"/>
          <rect width="420" height="520" fill="url(#brideHalo)"/>

          <!-- Hanging Jasmine & Pink Lotus Garlands (Toran) -->
          <g filter="url(#pichwai-gouache)" opacity="0.9">
            <path d="M20,92 Q115,155 210,115 Q305,155 400,92" fill="none" stroke="#F5EBD8" stroke-width="2" stroke-dasharray="3 5"/>
            <circle cx="85" cy="118" r="6" fill="#D88C9A" stroke="#C5A15B" stroke-width="0.9"/>
            <circle cx="145" cy="130" r="5" fill="#F5EBD8"/>
            <circle cx="275" cy="130" r="5" fill="#F5EBD8"/>
            <circle cx="335" cy="118" r="6" fill="#D88C9A" stroke="#C5A15B" stroke-width="0.9"/>
            <!-- Hanging Banana Leaves at Flanking Corners -->
            <path d="M18,210 C55,215 88,248 92,295 C52,275 30,248 18,210 Z" fill="#1C5746" stroke="#C5A15B" stroke-width="0.9"/>
            <path d="M402,210 C365,215 332,248 328,295 C368,275 390,248 402,210 Z" fill="#1C5746" stroke="#C5A15B" stroke-width="0.9"/>
          </g>

          <!-- Sacred Prabhamandala Golden Halo -->
          <circle cx="210" cy="164" r="68" fill="none" stroke="#EBD197" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.82"/>
          <circle cx="210" cy="164" r="60" fill="none" stroke="#C5A15B" stroke-width="0.8" opacity="0.65"/>

          <!-- Royal Miniature Bride Figure -->
          <g filter="url(#pichwai-gouache)">
            <!-- Hair & Crown Braid -->
            <path d="M168,162 C164,124 186,104 210,104 C234,104 256,124 252,162 C254,190 242,215 210,218 C178,215 166,190 168,162 Z" fill="#171619"/>

            <!-- Translucent Lotus-Pink Odhani Draped from Crown -->
            <path d="M158,118 C184,96 236,96 262,118 C295,152 325,250 338,440 C295,465 268,480 250,492 L254,280 C248,225 248,165 242,140 C228,125 192,125 178,140 C172,165 168,228 164,285 L122,482 C95,460 88,360 112,245 C124,185 138,138 158,118 Z"
              fill="url(#brideOdhani)" stroke="#EBD197" stroke-width="1.5"/>

            <!-- Neck & Sculpted Shoulders -->
            <path d="M196,204 L194,234 L226,234 L224,204 Z" fill="url(#brideSkin)"/>
            <!-- Emerald Zardozi Choli & Flared Pleated Lehenga -->
            <path d="M162,242 Q210,232 258,242 L268,312 Q210,322 152,312 Z" fill="url(#brideLehenga)" stroke="#C5A15B" stroke-width="1.4"/>
            <path d="M152,312 L106,506 L314,506 L268,312 Q210,326 152,312 Z" fill="url(#brideLehenga)" stroke="#C5A15B" stroke-width="1.6"/>
            <!-- Gold Pleat Rays & Zardozi Border -->
            <path d="M174,320 L146,506 M192,324 L178,506 M210,325 L210,506 M228,324 L242,506 M246,320 L274,506"
              stroke="#C5A15B" stroke-width="0.9" opacity="0.58"/>
            <path d="M116,472 Q210,485 304,472" fill="none" stroke="#EBD197" stroke-width="5" stroke-dasharray="6 4"/>
            <path d="M113,485 Q210,498 307,485" fill="none" stroke="#D88C9A" stroke-width="3"/>

            <!-- Face Oval (Kishangarh Miniature Grace) -->
            <path d="M178,154 C178,128 194,116 210,116 C226,116 242,128 242,154 C242,184 226,208 210,210 C194,208 178,184 178,154 Z"
              fill="url(#brideSkin)" stroke="#B67E5F" stroke-width="0.8"/>
            <!-- Delicate Cheek Blush -->
            <ellipse cx="189" cy="174" rx="8" ry="5" fill="#D88C9A" opacity="0.32"/>
            <ellipse cx="231" cy="174" rx="8" ry="5" fill="#D88C9A" opacity="0.32"/>
            <!-- Arched Lotus Brows & Kajal Almond Eyes -->
            <path d="M186,154 Q195,147 204,154" fill="none" stroke="#1A1618" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M216,154 Q225,147 234,154" fill="none" stroke="#1A1618" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M187,162 Q196,156 204,162 Q196,166 187,162 Z" fill="#FFF8F0" stroke="#1A1618" stroke-width="1.4"/>
            <circle cx="195.5" cy="161.5" r="2.6" fill="#231915"/>
            <path d="M216,162 Q224,156 233,162 Q224,166 216,162 Z" fill="#FFF8F0" stroke="#1A1618" stroke-width="1.4"/>
            <circle cx="224.5" cy="161.5" r="2.6" fill="#231915"/>
            <!-- Nose Line, Serene Lips & Bindi -->
            <path d="M210,161 L208,176 Q210,178 213,176" fill="none" stroke="#B67E5F" stroke-width="1.1"/>
            <path d="M201,187 Q210,183 219,187 Q210,194 201,187 Z" fill="#C45C6C"/>
            <circle cx="210" cy="146" r="2.4" fill="#B82C42" stroke="#EBD197" stroke-width="0.6"/>

            <!-- Royal Bridal Jewelry: Borla Maang-Tikka, Chandbali, Nath & Pearl Rani-Haar -->
            <path d="M210,114 L210,137" stroke="#EBD197" stroke-width="2"/>
            <circle cx="210" cy="138" r="5" fill="#C5A15B" stroke="#FFF5EA" stroke-width="1"/>
            <circle cx="210" cy="138" r="2" fill="#123B32"/>
            <!-- Nath Nose Ring -->
            <circle cx="221" cy="179" r="9.5" fill="none" stroke="#EBD197" stroke-width="1.4"/>
            <circle cx="215" cy="187" r="1.8" fill="#D88C9A"/>
            <!-- Chandbali Earrings -->
            <circle cx="174" cy="176" r="7" fill="none" stroke="#EBD197" stroke-width="2"/>
            <circle cx="246" cy="176" r="7" fill="none" stroke="#EBD197" stroke-width="2"/>
            <!-- Layered Kundan Choker & Pearl Necklace -->
            <path d="M188,228 Q210,238 232,228" fill="none" stroke="#EBD197" stroke-width="4"/>
            <path d="M182,238 Q210,262 238,238" fill="none" stroke="#F5EBD8" stroke-width="2.6" stroke-dasharray="2 3"/>
            <path d="M174,244 Q210,295 246,244" fill="none" stroke="#F5EBD8" stroke-width="2.4" stroke-dasharray="2 4"/>
            <circle cx="210" cy="271" r="4.5" fill="#123B32" stroke="#EBD197" stroke-width="1.2"/>

            <!-- Delicate Hands Holding Blooming Pink Lotus -->
            <path d="M158,248 C144,292 152,334 198,350" fill="none" stroke="url(#brideSkin)" stroke-width="14" stroke-linecap="round"/>
            <path d="M262,248 C276,292 268,334 222,350" fill="none" stroke="url(#brideSkin)" stroke-width="14" stroke-linecap="round"/>
            <!-- Gold & Pink Glass Bangles -->
            <path d="M168,330 L176,342 M176,334 L184,346 M244,334 L236,346 M252,330 L244,342" stroke="#EBD197" stroke-width="2.4"/>
            <!-- Offered Lotus in Hands -->
            <g transform="translate(210, 344) scale(0.62)">
              ${singleLotusHeadSVG(0, 0, 1)}
            </g>
          </g>
        </g>

        <!-- Hand-Gilded Cusped Arch Frame Overlay -->
        <path d="M22,504 L22,154 Q22,96 76,78 Q128,44 166,34 Q210,16 254,34 Q292,44 344,78 Q398,96 398,154 L398,504 Z"
          fill="none" stroke="url(#goldGrad)" stroke-width="3.2"/>
        <path d="M30,496 L30,158 Q30,104 82,86 Q132,54 170,44 Q210,26 250,44 Q288,54 338,86 Q390,104 390,158 L390,496 Z"
          fill="none" stroke="#EBD197" stroke-width="0.9" opacity="0.68"/>
      </svg>`;
  }

  /**
   * Hand-Painted Royal Groom Miniature Portrait (Kunwar Devavrat)
   */
  function createGroomPortraitSVG() {
    return `
      <svg viewBox="0 0 420 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="groomHalo" cx="50%" cy="32%" r="45%">
            <stop offset="0%" stop-color="#EBD197" stop-opacity="0.52"/>
            <stop offset="55%" stop-color="#C5A15B" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#123B32" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="groomSherwani" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF7E8"/>
            <stop offset="55%" stop-color="#F1E1C6"/>
            <stop offset="100%" stop-color="#D2BC96"/>
          </linearGradient>
          <linearGradient id="groomSafah" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EEBDC7"/>
            <stop offset="55%" stop-color="#D88C9A"/>
            <stop offset="100%" stop-color="#9E5061"/>
          </linearGradient>
          <linearGradient id="groomSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#E6BA9C"/>
            <stop offset="70%" stop-color="#D6A484"/>
            <stop offset="100%" stop-color="#B98262"/>
          </linearGradient>
          <clipPath id="groomArchClip">
            <path d="M22,504 L22,154 Q22,96 76,78 Q128,44 166,34 Q210,16 254,34 Q292,44 344,78 Q398,96 398,154 L398,504 Z"/>
          </clipPath>
        </defs>

        <g clip-path="url(#groomArchClip)">
          <image href="assets/emerald-cloth-bg.jpg" width="420" height="520" preserveAspectRatio="xMidYMid slice" opacity="0.92"/>
          <rect width="420" height="520" fill="url(#groomHalo)"/>

          <!-- Hanging Jasmine Garland & Kadamba Leaves -->
          <g filter="url(#pichwai-gouache)" opacity="0.9">
            <path d="M20,92 Q115,155 210,115 Q305,155 400,92" fill="none" stroke="#F5EBD8" stroke-width="2" stroke-dasharray="3 5"/>
            <circle cx="85" cy="118" r="6" fill="#D88C9A" stroke="#C5A15B" stroke-width="0.9"/>
            <circle cx="335" cy="118" r="6" fill="#D88C9A" stroke="#C5A15B" stroke-width="0.9"/>
            <path d="M18,210 C55,215 88,248 92,295 C52,275 30,248 18,210 Z" fill="#1C5746" stroke="#C5A15B" stroke-width="0.9"/>
            <path d="M402,210 C365,215 332,248 328,295 C368,275 390,248 402,210 Z" fill="#1C5746" stroke="#C5A15B" stroke-width="0.9"/>
          </g>

          <!-- Sacred Prabhamandala Golden Halo -->
          <circle cx="210" cy="160" r="70" fill="none" stroke="#EBD197" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.82"/>

          <g filter="url(#pichwai-gouache)">
            <!-- Neck -->
            <path d="M192,202 L190,238 L230,238 L228,202 Z" fill="url(#groomSkin)"/>

            <!-- Tailored Warm Ivory Silk Achkan Sherwani -->
            <path d="M126,262 Q165,232 210,234 Q255,232 294,262 L318,506 L102,506 Z"
              fill="url(#groomSherwani)" stroke="#C5A15B" stroke-width="1.6"/>
            <!-- Zari Bandhgala Collar & Gold Buttons -->
            <path d="M190,234 L210,244 L230,234 L226,220 L194,220 Z" fill="#F5EBD8" stroke="#C5A15B" stroke-width="1.4"/>
            <line x1="210" y1="244" x2="210" y2="506" stroke="#C5A15B" stroke-width="1.4"/>
            <circle cx="210" cy="264" r="3" fill="#C5A15B"/>
            <circle cx="210" cy="292" r="3" fill="#C5A15B"/>
            <circle cx="210" cy="320" r="3" fill="#C5A15B"/>
            <circle cx="210" cy="348" r="3" fill="#C5A15B"/>
            <!-- Delicate Gold Buti Embroidery on Sherwani -->
            <path d="M150,310 Q162,298 174,310 M246,310 Q258,298 270,310 M142,390 Q160,375 178,390 M242,390 Q260,375 278,390"
              fill="none" stroke="#C5A15B" stroke-width="1.1" opacity="0.65"/>

            <!-- Draped Emerald & Gold Stole (Dupatta) -->
            <path d="M148,244 C172,290 198,355 245,420 L272,506 L220,506 C172,415 142,340 124,264 Z"
              fill="#174D3F" fill-opacity="0.9" stroke="#C5A15B" stroke-width="1.5"/>
            <path d="M135,256 C160,335 190,415 236,506" fill="none" stroke="#EBD197" stroke-width="1.4" stroke-dasharray="4 3"/>

            <!-- Layered Emerald & Pearl Kantha Haar -->
            <path d="M180,242 Q210,276 240,242" fill="none" stroke="#F5EBD8" stroke-width="3" stroke-dasharray="2 3"/>
            <path d="M172,248 Q210,308 248,248" fill="none" stroke="#123B32" stroke-width="3.2" stroke-dasharray="3 4"/>
            <circle cx="210" cy="279" r="5" fill="#123B32" stroke="#EBD197" stroke-width="1.3"/>

            <!-- Groom Face -->
            <path d="M178,154 C178,128 194,116 210,116 C226,116 242,128 242,154 C242,184 226,208 210,211 C194,208 178,184 178,154 Z"
              fill="url(#groomSkin)" stroke="#9C6A4C" stroke-width="0.9"/>
            <!-- Dignified Royal Brows, Eyes, Groomed Mustache & Warm Smile -->
            <path d="M185,152 Q195,147 204,152" fill="none" stroke="#1A1618" stroke-width="2" stroke-linecap="round"/>
            <path d="M216,152 Q225,147 235,152" fill="none" stroke="#1A1618" stroke-width="2" stroke-linecap="round"/>
            <path d="M187,160 Q196,155 204,160 Q196,164 187,160 Z" fill="#FFF8F0" stroke="#1A1618" stroke-width="1.3"/>
            <circle cx="195.5" cy="159.5" r="2.5" fill="#1D1614"/>
            <path d="M216,160 Q224,155 233,160 Q224,164 216,160 Z" fill="#FFF8F0" stroke="#1A1618" stroke-width="1.3"/>
            <circle cx="224.5" cy="159.5" r="2.5" fill="#1D1614"/>
            <path d="M210,159 L208,175 Q210,177 213,175" fill="none" stroke="#9C6A4C" stroke-width="1.2"/>
            <!-- Classic Rajput Mustache & Serene Smile -->
            <path d="M210,180 Q200,177 192,182 M210,180 Q220,177 228,182" fill="none" stroke="#1D1614" stroke-width="2.1" stroke-linecap="round"/>
            <path d="M202,189 Q210,194 218,189" fill="none" stroke="#8C4842" stroke-width="1.6" stroke-linecap="round"/>

            <!-- Royal Hand-Tied Lotus-Pink Safah (Turban) & Golden Kalgi Plume -->
            <path d="M168,144 C160,112 182,82 212,80 C244,78 262,108 254,144 C240,128 182,128 168,144 Z"
              fill="url(#groomSafah)" stroke="#C5A15B" stroke-width="1.4"/>
            <!-- Turban Gold Brocade Folds -->
            <path d="M170,132 Q212,108 254,132 M176,116 Q216,96 250,116 M188,96 Q220,86 244,102"
              fill="none" stroke="#EBD197" stroke-width="1.4" opacity="0.85"/>
            <!-- Flowing Safah Tail at Side -->
            <path d="M248,132 C268,155 272,195 262,226 L246,214 C252,188 252,158 242,138 Z"
              fill="#C87585" stroke="#EBD197" stroke-width="1"/>
            <!-- Jewel Sarpech & Kalgi Plume -->
            <path d="M202,94 L206,74 L216,74 L220,94 Z" fill="#C5A15B" stroke="#FFF5EA" stroke-width="1"/>
            <circle cx="211" cy="85" r="3.4" fill="#123B32"/>
            <path d="M211,74 C216,52 232,40 246,42 C234,54 222,66 213,74 Z" fill="#F5EBD8" stroke="#C5A15B" stroke-width="1"/>
            <path d="M210,74 C212,50 220,38 232,34 C224,48 218,62 212,74 Z" fill="#EBD197" opacity="0.85"/>

            <!-- Groom Hands with Ceremonial Lotus -->
            <path d="M148,266 C138,312 148,354 196,368" fill="none" stroke="url(#groomSkin)" stroke-width="14" stroke-linecap="round"/>
            <path d="M272,266 C282,312 272,354 224,368" fill="none" stroke="url(#groomSkin)" stroke-width="14" stroke-linecap="round"/>
            <g transform="translate(210, 362) scale(0.55)">${singleLotusHeadSVG(0, 0, 1)}</g>
          </g>
        </g>

        <path d="M22,504 L22,154 Q22,96 76,78 Q128,44 166,34 Q210,16 254,34 Q292,44 344,78 Q398,96 398,154 L398,504 Z"
          fill="none" stroke="url(#goldGrad)" stroke-width="3.2"/>
        <path d="M30,496 L30,158 Q30,104 82,86 Q132,54 170,44 Q210,26 250,44 Q288,54 338,86 Q390,104 390,158 L390,496 Z"
          fill="none" stroke="#EBD197" stroke-width="0.9" opacity="0.68"/>
      </svg>`;
  }

  /**
   * Four Bespoke Couple Miniature Narrative Plates for the Couple Gallery & Lightbox
   */
  const GALLERY_PLATES = [
    {
      num: "PLATE I",
      title: "Twilight at the Jharokha",
      subtitle: "Lake Pichola Dusk • Udaipur",
      caption: "Gazing across the lotus-rimmed emerald waters of Lake Pichola from an illuminated sandstone jharokha as temple bells echo across the ghats.",
      render: (uid = "grid") => `
        <svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1Sky_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0B2620"/>
              <stop offset="52%" stop-color="#1A4D40"/>
              <stop offset="100%" stop-color="#123B32"/>
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#g1Sky_${uid})"/>
          <image href="assets/pichwai-garden-backdrop.jpg" width="640" height="480" preserveAspectRatio="xMidYMid slice" opacity="0.72"/>
          <!-- Ornate Sandstone Jharokha Framing the Couple -->
          <g filter="url(#pichwai-gouache)">
            <path d="M0,0 L640,0 L640,480 L552,480 L552,168 Q552,112 496,94 Q410,56 320,38 Q230,56 144,94 Q88,112 88,168 L88,480 L0,480 Z"
              fill="#11332A" stroke="#C5A15B" stroke-width="2.5"/>
            <path d="M88,365 L552,365 L552,480 L88,480 Z" fill="#18473B" stroke="#C5A15B" stroke-width="2"/>
            <!-- Carved Balustrade Arches -->
            ${[130, 195, 260, 325, 390, 455].map((bx) => `<rect x="${bx}" y="382" width="44" height="62" rx="22" fill="#0D2821" stroke="#C5A15B" stroke-width="1.2"/>`).join("")}

            <!-- Couple Standing Together on the Balcony -->
            <!-- Groom Silhouette & Ivory Achkan -->
            <path d="M240,224 C244,195 270,192 276,224 L288,365 L228,365 Z" fill="#F5EBD8" stroke="#C5A15B" stroke-width="1.2"/>
            <ellipse cx="258" cy="186" rx="14" ry="16" fill="#D9A889"/>
            <path d="M242,180 C240,162 272,158 274,180 Z" fill="#D88C9A" stroke="#EBD197" stroke-width="1"/>
            <!-- Bride in Emerald & Pink Veil Leaning Gently -->
            <path d="M318,236 C322,208 348,208 356,236 L376,365 L298,365 Z" fill="#123B32" stroke="#C5A15B" stroke-width="1.2"/>
            <path d="M320,210 C355,212 375,270 385,355 L344,355 Z" fill="#D88C9A" fill-opacity="0.72" stroke="#EBD197" stroke-width="0.9"/>
            <ellipse cx="334" cy="196" rx="13" ry="15" fill="#EAC1A6"/>
            <!-- Joined Hands & Brass Diya Lamps -->
            <path d="M276,274 Q296,282 316,274" fill="none" stroke="#EBD197" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="145" cy="356" r="5" fill="#EBD197"/>
            <circle cx="495" cy="356" r="5" fill="#EBD197"/>
          </g>
        </svg>`
    },
    {
      num: "PLATE II",
      title: "Monsoon Raag & Letters",
      subtitle: "Pichwai Courtyard • Nathdwara",
      caption: "Soft July monsoon rain tracing silver threads beyond a carved marble baradari while sitar melodies and inked letters bridged two cities.",
      render: () => `
        <svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="480" fill="#10332B"/>
          <image href="assets/emerald-cloth-bg.jpg" width="640" height="480" preserveAspectRatio="xMidYMid slice" opacity="0.88"/>
          <g filter="url(#pichwai-gouache)">
            <!-- Diagonal Monsoon Rain Threads in Silver-Gold -->
            ${Array.from({ length: 28 }, (_, i) => {
              const x = 35 + i * 22;
              const y = (i % 4) * 32;
              return `<line x1="${x}" y1="${y}" x2="${x - 24}" y2="${y + 110}" stroke="#EBD197" stroke-width="0.8" opacity="0.32" stroke-dasharray="6 8"/>`;
            }).join("")}
            <!-- Marble Pavilion Floor & Pillars -->
            <rect x="65" y="340" width="510" height="120" rx="8" fill="#F5EBD8" fill-opacity="0.16" stroke="#C5A15B" stroke-width="1.5"/>
            <rect x="92" y="75" width="24" height="270" fill="#1A4D40" stroke="#C5A15B" stroke-width="1.4"/>
            <rect x="524" y="75" width="24" height="270" fill="#1A4D40" stroke="#C5A15B" stroke-width="1.4"/>
            <path d="M92,102 Q205,152 320,96 Q435,152 548,102" fill="none" stroke="#D88C9A" stroke-width="2.5" stroke-dasharray="4 5"/>

            <!-- Couple Seated Beside Low Chowki Table with Sitar & Lotus Bowl -->
            <path d="M180,348 L245,348 L235,368 L190,368 Z" fill="#C5A15B"/>
            <!-- Groom Playing Sitar / Seated on Cushion -->
            <ellipse cx="195" cy="342" rx="44" ry="12" fill="#D88C9A" opacity="0.8"/>
            <path d="M168,265 C178,242 212,242 222,268 L236,342 L156,342 Z" fill="#F5EBD8" stroke="#C5A15B" stroke-width="1.2"/>
            <ellipse cx="195" cy="228" rx="14" ry="16" fill="#D9A889"/>
            <path d="M178,220 C178,202 212,202 212,220 Z" fill="#D88C9A"/>
            <!-- Sitar silhouette -->
            <ellipse cx="222" cy="322" rx="16" ry="12" fill="#9E6C34" stroke="#EBD197" stroke-width="1"/>
            <line x1="222" y1="318" x2="176" y2="255" stroke="#EBD197" stroke-width="3"/>

            <!-- Bride Listening & Sketching -->
            <ellipse cx="425" cy="342" rx="46" ry="12" fill="#185444" stroke="#C5A15B" stroke-width="1"/>
            <path d="M398,274 C408,252 442,252 452,276 L468,342 L382,342 Z" fill="#D88C9A" stroke="#EBD197" stroke-width="1.2"/>
            <ellipse cx="424" cy="238" rx="13" ry="15" fill="#EAC1A6"/>
            <!-- Lotus Bowl on Center Table -->
            <rect x="282" y="318" width="76" height="24" rx="4" fill="#173F35" stroke="#C5A15B" stroke-width="1.2"/>
            <g transform="translate(320, 316) scale(0.45)">${singleLotusHeadSVG(0, 0, 1)}</g>
          </g>
        </svg>`
    },
    {
      num: "PLATE III",
      title: "Vow Beneath the Kadamba",
      subtitle: "Peacock Garden • Mewar",
      caption: "Beneath golden-blossomed kadamba boughs as two royal peacocks watched from the pond bank, an heirloom emerald ring sealed their promise.",
      render: () => `
        <svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
          <image href="assets/pichwai-garden-backdrop.jpg" width="640" height="480" preserveAspectRatio="xMidYMid slice"/>
          <rect width="640" height="480" fill="#0B241F" fill-opacity="0.34"/>
          <g filter="url(#pichwai-gouache)">
            <!-- Kadamba Tree Trunk & Golden Blossoms Overhead -->
            <path d="M295,380 Q285,220 265,115 Q320,95 365,115 Q340,220 345,380 Z" fill="#3B2D20" stroke="#C5A15B" stroke-width="1"/>
            <ellipse cx="320" cy="95" rx="220" ry="72" fill="#123B32" fill-opacity="0.92" stroke="#C5A15B" stroke-width="1.2"/>
            ${[180, 235, 290, 355, 410, 465].map((kx, i) => `
              <circle cx="${kx}" cy="${82 + (i % 2) * 28}" r="11" fill="#C5A15B"/>
              <circle cx="${kx}" cy="${82 + (i % 2) * 28}" r="5" fill="#FFF5EA"/>
            `).join("")}

            <!-- Groom Kneeling / Offering Lotus & Ring; Bride Standing in Joy -->
            <path d="M225,295 C235,265 268,268 276,296 L288,382 L212,382 Z" fill="#F5EBD8" stroke="#C5A15B" stroke-width="1.2"/>
            <ellipse cx="250" cy="252" rx="14" ry="15" fill="#D9A889"/>
            <path d="M234,244 C236,226 266,226 268,244 Z" fill="#D88C9A"/>

            <path d="M358,255 C364,230 392,230 400,256 L422,382 L342,382 Z" fill="#174D3F" stroke="#C5A15B" stroke-width="1.3"/>
            <path d="M355,232 C388,236 410,295 418,370 L380,370 Z" fill="#D88C9A" fill-opacity="0.78"/>
            <ellipse cx="378" cy="218" rx="13" ry="15" fill="#EAC1A6"/>

            <!-- Glowing Ring Sparkle Between Hands -->
            <circle cx="318" cy="285" r="7" fill="none" stroke="#EBD197" stroke-width="2"/>
            <circle cx="318" cy="278" r="3" fill="#2DD4BF"/>
            <circle cx="318" cy="285" r="18" fill="#EBD197" fill-opacity="0.2"/>
          </g>
        </svg>`
    },
    {
      num: "PLATE IV",
      title: "Lanterns of Zenana Mahal",
      subtitle: "Candlelit Kund • Royal Sangeet",
      caption: "Hundreds of brass diyas reflecting off stepped emerald waters as music, jasmine garlands, and dancing robes lit up the Mewar night.",
      render: () => `
        <svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="480" fill="#0B241F"/>
          <image href="assets/emerald-cloth-bg.jpg" width="640" height="480" preserveAspectRatio="xMidYMid slice" opacity="0.9"/>
          <g filter="url(#pichwai-gouache)">
            <!-- Hanging Brass Chandeliers & Lanterns -->
            ${[135, 320, 505].map((lx, idx) => `
              <line x1="${lx}" y1="0" x2="${lx}" y2="${62 + (idx === 1 ? 20 : 0)}" stroke="#C5A15B" stroke-width="1.4"/>
              <circle cx="${lx}" cy="${74 + (idx === 1 ? 20 : 0)}" r="16" fill="#C5A15B" fill-opacity="0.22"/>
              <polygon points="${lx - 10},${72 + (idx === 1 ? 20 : 0)} ${lx + 10},${72 + (idx === 1 ? 20 : 0)} ${lx + 6},${92 + (idx === 1 ? 20 : 0)} ${lx - 6},${92 + (idx === 1 ? 20 : 0)}"
                fill="#EBD197" stroke="#876528" stroke-width="1"/>
            `).join("")}

            <!-- Stepped Kund Reflection Pool -->
            <rect x="60" y="348" width="520" height="110" fill="#0F352C" stroke="#C5A15B" stroke-width="1.6"/>
            ${[120, 190, 260, 380, 450, 520].map((dx, i) => `
              <ellipse cx="${dx}" cy="${385 + (i % 2) * 26}" rx="12" ry="4.5" fill="#D88C9A"/>
              <circle cx="${dx}" cy="${380 + (i % 2) * 26}" r="3.5" fill="#FFF3C4"/>
            `).join("")}

            <!-- Couple Dancing Together Under the Center Lantern -->
            <path d="M254,232 C264,205 292,205 300,232 L316,348 L240,348 Z" fill="#173F35" stroke="#EBD197" stroke-width="1.4"/>
            <ellipse cx="277" cy="192" rx="13" ry="15" fill="#D9A889"/>
            <path d="M262,185 C262,166 292,166 292,185 Z" fill="#C5A15B"/>

            <!-- Swirling Lehenga Silhouette of Bride -->
            <path d="M352,238 C362,212 388,212 394,238 L446,348 L322,348 Z" fill="#D88C9A" stroke="#EBD197" stroke-width="1.5"/>
            <path d="M332,334 Q384,344 438,334" fill="none" stroke="#EBD197" stroke-width="2.5"/>
            <ellipse cx="372" cy="198" rx="13" ry="15" fill="#EAC1A6"/>
            <!-- Joined Raised Hands -->
            <path d="M300,248 Q326,225 352,248" fill="none" stroke="#EBD197" stroke-width="3" stroke-linecap="round"/>
          </g>
        </svg>`
    }
  ];

  /**
   * Hand-Painted Mewar Cartographic Map of Lake Pichola, Bansi Ghat & Jagmandir Island Palace
   */
  function createMewarMapSVG() {
    return `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lakeWater" cx="48%" cy="54%" r="55%">
            <stop offset="0%" stop-color="#1E5849"/>
            <stop offset="68%" stop-color="#123B32"/>
            <stop offset="100%" stop-color="#0B251F"/>
          </radialGradient>
        </defs>

        <!-- Parchment Base Wash -->
        <rect width="800" height="520" fill="#F5EBD8" fill-opacity="0.22"/>
        <!-- Ornamental Cartography Double Frame -->
        <rect x="14" y="14" width="772" height="492" rx="12" fill="none" stroke="#8E6C2F" stroke-width="2"/>
        <rect x="22" y="22" width="756" height="476" rx="8" fill="none" stroke="#123B32" stroke-width="0.9" opacity="0.5"/>

        <g filter="url(#pichwai-gouache)">
          <!-- Aravalli Hills Contours along Top & West -->
          <path d="M40,98 Q125,48 215,92 Q305,46 410,94 Q500,58 585,96" fill="none" stroke="#8E6C2F" stroke-width="1.6" opacity="0.65"/>
          <path d="M55,114 Q145,76 235,110 Q325,74 425,112" fill="none" stroke="#173F35" stroke-width="1" opacity="0.45"/>

          <!-- Lake Pichola Organic Shoreline -->
          <path d="M168,265 C155,182 248,132 375,136 C495,140 608,188 614,274 C620,362 518,414 384,418 C252,422 178,354 168,265 Z"
            fill="url(#lakeWater)" stroke="#C5A15B" stroke-width="3.2"/>
          <!-- Inner Water Ripples & Tiny Lotuses -->
          <path d="M225,215 Q265,205 305,218 M460,340 Q505,332 548,342 M235,342 Q272,334 310,344"
            fill="none" stroke="#EBD197" stroke-width="1" opacity="0.45"/>
          <g transform="translate(245, 295) scale(0.35)">${singleLotusHeadSVG(0, 0, 1)}</g>
          <g transform="translate(525, 225) scale(0.35)">${singleLotusHeadSVG(0, 0, 1)}</g>

          <!-- Jagmandir Island Palace in Center of Lake Pichola -->
          <g transform="translate(358, 268)">
            <ellipse cx="0" cy="0" rx="68" ry="44" fill="#E8D8BC" stroke="#C5A15B" stroke-width="2.2"/>
            <!-- Island Palace Chhatri Icon -->
            <rect x="-32" y="-14" width="64" height="24" fill="#F5EBD8" stroke="#123B32" stroke-width="1.2"/>
            <path d="M-24,-14 Q0,-38 24,-14 Z" fill="#D88C9A" stroke="#123B32" stroke-width="1.1"/>
            <line x1="0" y1="-34" x2="0" y2="-45" stroke="#8E6C2F" stroke-width="1.8"/>
            <circle cx="0" cy="-46" r="3" fill="#C5A15B"/>
          </g>

          <!-- Bansi Ghat Jetty on East Shore -->
          <g transform="translate(612, 266)">
            <rect x="-14" y="-14" width="28" height="28" rx="4" fill="#123B32" stroke="#C5A15B" stroke-width="1.8"/>
            <circle cx="0" cy="0" r="5" fill="#D88C9A"/>
          </g>

          <!-- Royal Boat Route Dotted Gold Path -->
          <path d="M598,266 Q510,242 428,268" fill="none" stroke="#EBD197" stroke-width="2.4" stroke-dasharray="6 6"/>
          <!-- Small Royal Barge Icon along route -->
          <path d="M498,246 L526,246 L518,256 L504,256 Z" fill="#C5A15B" stroke="#123B32" stroke-width="1"/>

          <!-- Winding Heritage Path North to Nathdwara Shrinathji Temple -->
          <path d="M626,252 Q688,185 696,95" fill="none" stroke="#8E6C2F" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="696" cy="86" r="9" fill="#D88C9A" stroke="#123B32" stroke-width="1.5"/>

          <!-- Airport Route East -->
          <path d="M626,282 Q695,328 730,382" fill="none" stroke="#173F35" stroke-width="1.6" stroke-dasharray="4 4"/>
          <circle cx="732" cy="388" r="7" fill="#C5A15B" stroke="#123B32" stroke-width="1.4"/>
        </g>

        <!-- Hand-Lettered Cartographic Labels -->
        <g font-family="Cinzel, Georgia, serif" fill="#123B32">
          <text x="64" y="64" font-size="14" font-weight="700" letter-spacing="2">MEWAR • UDAIPUR</text>
          <text x="64" y="82" font-size="10.5" fill="#8E6C2F" letter-spacing="1.4">LAKE PICHOLA ROYAL CHART</text>

          <text x="358" y="334" text-anchor="middle" font-size="12.5" font-weight="700" fill="#F5EBD8" letter-spacing="1.2">JAGMANDIR ISLAND</text>
          <text x="358" y="350" text-anchor="middle" font-size="9.5" fill="#EBD197">Wedding Mandap • 12 min sail</text>

          <text x="620" y="236" text-anchor="start" font-size="11" font-weight="700">BANSI GHAT JETTY</text>
          <text x="620" y="250" text-anchor="start" font-size="9.5" fill="#8E6C2F">Royal Boat Boarding</text>

          <text x="688" y="66" text-anchor="end" font-size="10.5" font-weight="700">NATHDWARA (48 KM)</text>
          <text x="720" y="416" text-anchor="end" font-size="10.5" font-weight="700">UDAIPUR AIRPORT (24 KM)</text>
        </g>

        <!-- Antique Compass Rose -->
        <g transform="translate(105, 420)">
          <circle cx="0" cy="0" r="32" fill="none" stroke="#8E6C2F" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="24" fill="none" stroke="#123B32" stroke-width="0.8" stroke-dasharray="2 3"/>
          <polygon points="0,-28 6,-6 28,0 6,6 0,28 -6,6 -28,0 -6,-6" fill="#C5A15B" stroke="#123B32" stroke-width="1"/>
          <text x="0" y="-36" text-anchor="middle" font-family="Cinzel, serif" font-size="10" font-weight="700" fill="#123B32">N</text>
        </g>
      </svg>`;
  }

  function injectArtworks() {
    const ganeshHost = document.getElementById("hero-ganesh-crest");
    if (ganeshHost) ganeshHost.innerHTML = createGaneshCrestSVG();

    const pkLeft = document.getElementById("hero-peacock-left");
    const pkRight = document.getElementById("hero-peacock-right");
    if (pkLeft) pkLeft.innerHTML = createPeacockSVG("left");
    if (pkRight) pkRight.innerHTML = createPeacockSVG("right");

    const heroPond = document.getElementById("hero-lotus-foreground");
    if (heroPond) heroPond.innerHTML = createBloomingLotusSVG("pond");

    document.querySelectorAll("[data-lotus-bloom]").forEach((el) => {
      el.innerHTML = createBloomingLotusSVG("divider");
    });

    const brideHost = document.getElementById("artwork-bride");
    if (brideHost) brideHost.innerHTML = createBridePortraitSVG();

    const groomHost = document.getElementById("artwork-groom");
    if (groomHost) groomHost.innerHTML = createGroomPortraitSVG();

    const unionMandala = document.getElementById("couple-union-mandala");
    if (unionMandala) unionMandala.innerHTML = createMandalaSVG(14, 136);

    const patrikaHalo = document.getElementById("patrika-halo-ring");
    if (patrikaHalo) patrikaHalo.innerHTML = createMandalaSVG(20, 620);

    const countdownMandala = document.getElementById("countdown-mandala-frame");
    if (countdownMandala) countdownMandala.innerHTML = createMandalaSVG(24, 520);

    const modalLotus = document.getElementById("modal-lotus-ornament");
    if (modalLotus) modalLotus.innerHTML = createBloomingLotusSVG("divider");

    const keepsakeLotus = document.getElementById("keepsake-lotus-host");
    if (keepsakeLotus) keepsakeLotus.innerHTML = createBloomingLotusSVG("divider");

    GALLERY_PLATES.forEach((plate, idx) => {
      const mount = document.getElementById(`gallery-plate-${idx}`);
      if (mount) mount.innerHTML = plate.render(`plate_${idx}`);
    });

    const mapHost = document.getElementById("mewar-map-svg-host");
    if (mapHost) mapHost.innerHTML = createMewarMapSVG();
  }

  global.PichwaiArt = {
    GALLERY_PLATES,
    injectArtworks
  };
})(window);

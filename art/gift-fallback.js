// Geschenk-Grafik für cuteschein. IDs sind der Vertrag für die CSS-Animationen in index.html:
// gShadow, gBody, gRibV, gOpen, gGlow, gLid (mit gRibL), gBow.
window.GIFT_SVG = window.GIFT_SVG || `<svg id="giftArt" viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="fgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--box2)"/><stop offset="1" stop-color="var(--box)"/></linearGradient>
<linearGradient id="fgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="fgR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ribbon)"/><stop offset="1" stop-color="var(--ribbon2)"/></linearGradient>
<radialGradient id="fgG"><stop offset="0" stop-color="#fff8d0" stop-opacity="1"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
<pattern id="fgP" width="36" height="32" patternUnits="userSpaceOnUse"><path d="M9 10c-3-3-7 0-5 3l5 5 5-5c2-3-2-6-5-3z" fill="#fff" opacity=".4"/><path d="M27 24l1.3 2.7 2.7 1.3-2.7 1.3-1.3 2.7-1.3-2.7-2.7-1.3 2.7-1.3z" fill="#fff" opacity=".45"/></pattern>
</defs>
<ellipse id="gShadow" cx="160" cy="282" rx="128" ry="14" fill="#d98aa8" opacity=".3"/>
<g id="gBody">
<rect x="50" y="120" width="220" height="150" rx="24" fill="url(#fgB)"/>
<rect x="50" y="120" width="220" height="150" rx="24" fill="url(#fgP)"/>
<rect x="50" y="120" width="220" height="150" rx="24" fill="url(#fgW)"/>
<rect x="50" y="120" width="220" height="150" rx="24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
</g>
<ellipse id="gOpen" cx="160" cy="122" rx="94" ry="12" fill="#7a3b5a" opacity="0"/>
<g id="gGlow" opacity="0"><ellipse cx="160" cy="110" rx="98" ry="46" fill="url(#fgG)"/></g>
<g id="gRibV">
<rect x="144" y="120" width="32" height="150" fill="url(#fgR)" stroke="var(--ribbon2)" stroke-opacity=".5" stroke-width="2"/>
<path d="M154 126v138M166 126v138" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 7" stroke-linecap="round"/>
</g>
<g id="gLid">
<rect x="36" y="92" width="248" height="42" rx="16" fill="var(--box2)"/>
<rect x="36" y="92" width="248" height="42" rx="16" fill="url(#fgW)"/>
<rect x="36" y="92" width="248" height="42" rx="16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
<g id="gRibL">
<rect x="144" y="92" width="32" height="42" fill="url(#fgR)" stroke="var(--ribbon2)" stroke-opacity=".5" stroke-width="2"/>
<path d="M154 96v34M166 96v34" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 7" stroke-linecap="round"/>
</g>
</g>
<g id="gBow">
<path d="M152 108 L120 158 L143 155Z" fill="var(--ribbon2)" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linejoin="round"/>
<path d="M168 108 L200 158 L177 155Z" fill="var(--ribbon2)" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linejoin="round"/>
<path d="M160 96 C 122 30, 58 56, 88 98 C 102 121, 142 113, 160 100Z" fill="url(#fgR)" stroke="var(--ribbon2)" stroke-width="3" stroke-linejoin="round"/>
<path d="M160 96 C 198 30, 262 56, 232 98 C 218 121, 178 113, 160 100Z" fill="url(#fgR)" stroke="var(--ribbon2)" stroke-width="3" stroke-linejoin="round"/>
<path d="M148 92 C 126 60, 92 68, 98 90" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/>
<path d="M172 92 C 194 60, 228 68, 222 90" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/>
<circle cx="160" cy="98" r="17" fill="var(--ribbon)" stroke="var(--ribbon2)" stroke-width="3"/>
<ellipse cx="154" cy="92" rx="5.5" ry="3.6" fill="#fff" opacity=".7"/>
</g>
</svg>`;

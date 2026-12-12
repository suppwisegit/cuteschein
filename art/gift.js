/* cuteschein – Geschenk-Grafik (SVG als Template-Literal).
   Farben laufen komplett über CSS-Variablen: --box, --box2, --ribbon, --ribbon2.
   Schattierung passiert mit schwarzen/weissen Overlays, damit sie zu jeder Box-Farbe passt.

   Animierbare ids (siehe Vertrag): gShadow, gBody, gRibV, gOpen, gGlow, gLid (mit gRibL darin), gBow.
   gOpen/gGlow starten mit opacity 0 und werden per CSS eingeblendet.

   WICHTIG zum Drehpunkt von gLid: gRibL steckt IN gLid. Sobald gRibL per CSS
   (translateX 220px) wegschiebt, waechst das fill-box-Rechteck von gLid nach rechts und
   transform-origin:50% 100% rutscht vom Deckel-Zentrum weg. Deshalb hat gLid den Inline-Style
   transform-origin:124px 42px – relativ zur linken oberen Ecke seines fill-box (x 36, y 90)
   ergibt das exakt die Deckel-Mitte unten (160, 132), egal wo gRibL gerade ist.
   transform-box:fill-box muss dafuer per CSS gesetzt bleiben (so wie geplant). */
window.GIFT_SVG = `<svg id="giftArt" viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="gShadowG"><stop offset="0" stop-color="#7a4a62" stop-opacity=".32"/><stop offset=".55" stop-color="#7a4a62" stop-opacity=".15"/><stop offset="1" stop-color="#7a4a62" stop-opacity="0"/></radialGradient>
<linearGradient id="gBodyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".13"/></linearGradient>
<linearGradient id="gEdgeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="gEdgeR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".17"/></linearGradient>
<linearGradient id="gAO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="gLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="gLidSkirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
<linearGradient id="gLidTopG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
<radialGradient id="gGlossG"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gRibH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".13"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".24"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
<linearGradient id="gRibShadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
<linearGradient id="gLoopG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ribbon, #ffd98a)"/><stop offset="1" stop-color="var(--ribbon2, #f3b960)"/></linearGradient>
<linearGradient id="gFoldG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="gTailG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ribbon2, #f3b960)"/><stop offset=".45" stop-color="var(--ribbon, #ffd98a)"/><stop offset="1" stop-color="var(--ribbon2, #f3b960)"/></linearGradient>
<radialGradient id="gKnotG" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gOpenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a4f"/><stop offset=".55" stop-color="#4b2a3c"/><stop offset="1" stop-color="#3a1e2f"/></linearGradient>
<radialGradient id="gGlowG"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".6" stop-color="#ffeab5" stop-opacity=".8"/><stop offset="1" stop-color="#ffdfa0" stop-opacity="0"/></radialGradient>
<filter id="gBlur" x="-10%" y="-400%" width="120%" height="900%"><feGaussianBlur stdDeviation="2.2"/></filter>
<pattern id="gPat" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M7 9.9C5.2 8.4 3.2 6.6 3.2 4.9 3.2 3.5 4.3 2.6 5.4 2.6 6.2 2.6 6.8 3.1 7 3.8 7.2 3.1 7.8 2.6 8.6 2.6 9.7 2.6 10.8 3.5 10.8 4.9 10.8 6.6 8.8 8.4 7 9.9Z" fill="#fff"/><circle cx="21" cy="21" r="1.25" fill="#fff"/></pattern>
<clipPath id="gClipBody"><path d="M50 120A110 16 0 0 1 270 120V256A14 14 0 0 1 256 270H64A14 14 0 0 1 50 256Z"/></clipPath>
<clipPath id="gClipLid"><path d="M36 100A124 10 0 0 1 284 100V120A12 12 0 0 1 272 132H48A12 12 0 0 1 36 120Z"/></clipPath>
<path id="gLoopShape" d="M151 90C144 68 124 54 100 56 74 58 62 78 74 94 86 110 124 110 151 104ZM99.5 89.4A18 9 -14 1 0 134.5 80.6A18 9 -14 1 0 99.5 89.4Z"/>
<clipPath id="gClipLoop"><path clip-rule="evenodd" d="M151 90C144 68 124 54 100 56 74 58 62 78 74 94 86 110 124 110 151 104ZM99.5 89.4A18 9 -14 1 0 134.5 80.6A18 9 -14 1 0 99.5 89.4Z"/></clipPath>
<g id="gLoopArt">
<use href="#gLoopShape" fill="url(#gLoopG)" fill-rule="evenodd"/>
<g clip-path="url(#gClipLoop)">
<ellipse cx="117" cy="85" rx="18" ry="9" transform="rotate(-14 117 85)" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="6"/>
<rect x="124" y="50" width="28" height="62" fill="url(#gFoldG)"/>
<path d="M106 61Q90 60 80 67" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
</g>
<use href="#gLoopShape" fill="none" fill-rule="evenodd" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".55" stroke-width="1" stroke-linejoin="round"/>
</g>
</defs>
<ellipse id="gShadow" cx="160" cy="277" rx="118" ry="13" fill="url(#gShadowG)"/>
<g id="gBody">
<path d="M50 120A110 16 0 0 1 270 120V256A14 14 0 0 1 256 270H64A14 14 0 0 1 50 256Z" fill="var(--box, #ff9ebb)"/>
<g clip-path="url(#gClipBody)">
<ellipse cx="160" cy="120" rx="110" ry="16" fill="#fff" opacity=".16"/>
<path d="M50 120A110 16 0 0 1 270 120V256A14 14 0 0 1 256 270H64A14 14 0 0 1 50 256Z" fill="url(#gBodyV)"/>
<rect x="50" y="104" width="24" height="166" fill="url(#gEdgeL)"/>
<rect x="244" y="104" width="26" height="166" fill="url(#gEdgeR)"/>
<rect x="50" y="130" width="220" height="16" fill="url(#gAO)"/>
<rect x="50" y="104" width="220" height="166" fill="url(#gPat)" opacity=".4"/>
<ellipse cx="94" cy="180" rx="20" ry="52" fill="url(#gGlossG)" opacity=".45"/>
</g>
<path d="M50 121A110 16 0 0 0 270 121" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6"/>
<path d="M50.8 124V256" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="1.4" stroke-linecap="round"/>
<path d="M269.2 124V256" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="1.4" stroke-linecap="round"/>
</g>
<g id="gRibV">
<rect x="144" y="132" width="32" height="138" fill="var(--ribbon, #ffd98a)"/>
<rect x="144" y="132" width="32" height="138" fill="url(#gRibH)"/>
<rect x="144" y="132" width="32" height="138" fill="url(#gRibShadeV)"/>
<path d="M145 132V269M175 132V269" fill="none" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".75" stroke-width="1.2"/>
</g>
<ellipse id="gOpen" cx="160" cy="120" rx="100" ry="11" fill="url(#gOpenG)" opacity="0"/>
<ellipse id="gGlow" cx="160" cy="118" rx="102" ry="28" fill="url(#gGlowG)" opacity="0"/>
<g id="gLid" style="transform-origin:124px 42px">
<ellipse cx="160" cy="130.6" rx="122" ry="1.4" fill="#4a2140" opacity=".28" filter="url(#gBlur)"/>
<path d="M36 100A124 10 0 0 1 284 100V120A12 12 0 0 1 272 132H48A12 12 0 0 1 36 120Z" fill="var(--box2, #ffb9cd)"/>
<g clip-path="url(#gClipLid)">
<ellipse cx="160" cy="100" rx="124" ry="10" fill="url(#gLidTopG)"/>
<path d="M36 100A124 10 0 0 1 284 100V120A12 12 0 0 1 272 132H48A12 12 0 0 1 36 120Z" fill="url(#gLidSkirt)"/>
<rect x="36" y="121" width="248" height="11" fill="url(#gLip)"/>
<rect x="36" y="90" width="248" height="42" fill="url(#gPat)" opacity=".32"/>
<ellipse cx="96" cy="96" rx="46" ry="4.6" fill="url(#gGlossG)"/>
<ellipse cx="224" cy="96" rx="24" ry="3.2" fill="url(#gGlossG)" opacity=".75"/>
<rect x="36" y="90" width="14" height="42" fill="url(#gEdgeL)"/>
<rect x="270" y="90" width="14" height="42" fill="url(#gEdgeR)"/>
</g>
<path d="M36 100A124 10 0 0 0 284 100" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="1"/>
<path d="M49 129.6H271" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.2" stroke-linecap="round"/>
<path d="M49 131.4H271" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="1.2" stroke-linecap="round"/>
<g id="gRibL">
<path d="M144 90.1A124 10 0 0 1 176 90.1V132H144Z" fill="var(--ribbon, #ffd98a)"/>
<path d="M144 90.1A124 10 0 0 1 176 90.1V132H144Z" fill="url(#gRibH)"/>
<path d="M144 90.1A124 10 0 0 1 176 90.1V132H144Z" fill="url(#gLip)" opacity=".6"/>
<path d="M144 109.9A124 10 0 0 0 176 109.9" fill="none" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".55" stroke-width="1"/>
<path d="M145 90.5V132M175 90.5V132" fill="none" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".75" stroke-width="1.2"/>
</g>
</g>
<g id="gBow">
<g fill="#000" opacity=".14" transform="translate(1.5 2)">
<path d="M150 108Q134 121 128 137L139 131 146 139Q156 123 163 109Z"/>
<path d="M170 108Q186 121 192 137L181 131 174 139Q164 123 157 109Z"/>
</g>
<path d="M150 108Q134 121 128 137L139 131 146 139Q156 123 163 109Z" fill="url(#gTailG)" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".7" stroke-width="1" stroke-linejoin="round"/>
<path d="M170 108Q186 121 192 137L181 131 174 139Q164 123 157 109Z" fill="url(#gTailG)" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".7" stroke-width="1" stroke-linejoin="round"/>
<path d="M156 111L142 131" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
<path d="M164 111L178 131" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
<use href="#gLoopArt"/>
<use href="#gLoopArt" transform="matrix(-1 0 0 1 320 0)"/>
<rect x="146" y="87" width="28" height="24" rx="9" fill="var(--ribbon, #ffd98a)" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".7" stroke-width="1"/>
<rect x="146" y="87" width="28" height="24" rx="9" fill="url(#gKnotG)"/>
<path d="M151 90Q149 99 151 108M169 90Q171 99 169 108" fill="none" stroke="var(--ribbon2, #f3b960)" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>
</g>
</svg>`;

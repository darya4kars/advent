/* Иллюстрации календаря: inline SVG */
(()=>{
const defs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="gR" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ff6a5e"/><stop offset=".55" stop-color="#d81f2a"/><stop offset="1" stop-color="#8d0f19"/></radialGradient>
<linearGradient id="gW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9d3cf"/></linearGradient>
<radialGradient id="gS" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f3eeea"/><stop offset="1" stop-color="#cfc6c0"/></radialGradient>
<linearGradient id="gG" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#5cae4a"/><stop offset=".5" stop-color="#2f8038"/><stop offset="1" stop-color="#185226"/></linearGradient>
<radialGradient id="gY" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffd98a"/><stop offset=".6" stop-color="#e9a63c"/><stop offset="1" stop-color="#b9731c"/></radialGradient>
<radialGradient id="gK" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5b5556"/><stop offset=".6" stop-color="#2b2728"/><stop offset="1" stop-color="#141112"/></radialGradient>
<pattern id="pS" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="22" height="22" fill="#fff"/><rect width="11" height="22" fill="#d81f2a"/></pattern>
</defs></svg>`;
document.body.insertAdjacentHTML('afterbegin',defs);
const s=(vb,b)=>`<svg viewBox="${vb}" aria-hidden="true">${b}</svg>`;
const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-9" y="196" width="18" height="30" rx="5" fill="#6b3a22"/><path d="M0 100C-30 145-62 178-74 192c-6 8 2 13 12 13H62c10 0 18-5 12-13C62 178 30 145 0 100z" fill="url(#gG)"/><path d="M0 50C-24 95-48 124-59 137c-6 8 1 12 11 12h96c10 0 17-4 11-12C48 124 24 95 0 50z" fill="url(#gG)"/><path d="M0 0C-16 42-34 70-44 84c-5 8 1 11 10 11h68c9 0 15-3 10-11C34 70 16 42 0 0z" fill="url(#gG)"/></g>`;
const gift=s('0 0 130 120',`<rect x="17" y="46" width="96" height="66" rx="8" fill="url(#gW)"/><rect x="10" y="32" width="110" height="24" rx="7" fill="url(#gS)"/><rect x="55" y="32" width="20" height="80" fill="url(#gR)"/><path d="M65 32C40 34 24 22 34 10S62 14 65 32zM65 32c25 2 41-10 31-22S68 14 65 32z" fill="url(#gR)"/><circle cx="65" cy="30" r="8" fill="#a81521"/>`);
window.ART={
 gift,
 cane:s('0 0 150 110',`<path d="M18 96 98 42c20-14 32 8 17 20" fill="none" stroke="#7d0e17" stroke-opacity=".35" stroke-width="22" stroke-linecap="round" transform="translate(3 5)"/><path d="M18 96 98 42c20-14 32 8 17 20" fill="none" stroke="url(#pS)" stroke-width="20" stroke-linecap="round"/>`),
 cookie:s('0 0 110 140',`<path d="M55 8a27 27 0 0 1 20 45c9 2 20 0 26 6 8 9-2 20-13 18l-13-2 10 46c2 14-18 18-22 5L55 102l-8 24c-4 13-24 9-22-5l10-46-13 2C11 79 1 68 9 59c6-6 17-4 26-6A27 27 0 0 1 55 8z" fill="url(#gY)"/><circle cx="46" cy="32" r="3.6" fill="#4a2410"/><circle cx="64" cy="32" r="3.6" fill="#4a2410"/><path d="M45 42q10 9 20 0" fill="none" stroke="#c81f2a" stroke-width="3.5" stroke-linecap="round"/><circle cx="55" cy="66" r="4.5" fill="#d81f2a"/><circle cx="55" cy="82" r="4.5" fill="#2f8038"/><path d="M28 118q8 5 16-1M66 117q8 6 16 1M14 64q5 5 4 11M96 64q-5 5-4 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
 tree:s('0 0 150 232',tree(75,2,1)+'<circle cx="75" cy="8" r="8" fill="url(#gY)"/><circle cx="55" cy="78" r="6" fill="url(#gR)"/><circle cx="92" cy="130" r="7" fill="url(#gY)"/><circle cx="45" cy="182" r="7" fill="url(#gR)"/><circle cx="104" cy="188" r="6" fill="url(#gS)"/>'),
 stocking:s('0 0 110 150',`<path d="M30 34h44v54c0 10 22 14 26 30 4 17-14 26-30 24-18-2-40-14-40-34z" fill="url(#gR)"/><path d="M100 118c4 17-14 26-30 24l-6-1c4-15 18-26 32-31 2 2 3 5 4 8z" fill="url(#gS)"/><rect x="22" y="12" width="60" height="30" rx="13" fill="url(#gS)"/>`),
 balls:s('0 0 170 110',`<g stroke="#caa24a" stroke-width="3" fill="none"><path d="M112 22c-5-13 13-13 8 0M40 50c-4-10 10-10 6 0"/></g><circle cx="116" cy="62" r="40" fill="url(#pS)"/><circle cx="116" cy="62" r="40" fill="url(#gR)" opacity=".25"/><ellipse cx="102" cy="44" rx="10" ry="6" fill="#fff" opacity=".75" transform="rotate(-35 102 44)"/><circle cx="43" cy="76" r="25" fill="url(#gY)"/><ellipse cx="35" cy="66" rx="6" ry="4" fill="#fff" opacity=".7" transform="rotate(-35 35 66)"/>`),
 hero:s('0 0 440 440',`<ellipse cx="215" cy="420" rx="190" ry="14" fill="#5a2a1a" opacity=".14"/>
 <g><ellipse cx="268" cy="405" rx="34" ry="20" fill="url(#gK)"/><ellipse cx="338" cy="405" rx="34" ry="20" fill="url(#gK)"/>
 <path d="M214 290c0-60 36-92 90-92s92 34 92 92c0 70-30 116-92 116s-90-46-90-116z" fill="url(#gR)"/><path d="M216 344c50 20 128 20 178 0l-4 26c-50 18-120 18-170 0z" fill="url(#gS)"/>
 <path d="M376 250c34 6 50 40 42 68-6 18-32 14-34-6z" fill="url(#gR)"/><circle cx="402" cy="326" r="20" fill="url(#gK)"/></g>
 <g><circle cx="222" cy="108" r="28" fill="url(#gK)"/><circle cx="386" cy="108" r="28" fill="url(#gK)"/><ellipse cx="304" cy="160" rx="98" ry="82" fill="url(#gS)"/>
 <ellipse cx="264" cy="162" rx="25" ry="30" fill="url(#gK)" transform="rotate(28 264 162)"/><ellipse cx="344" cy="162" rx="25" ry="30" fill="url(#gK)" transform="rotate(-28 344 162)"/><circle cx="268" cy="158" r="10" fill="#fff"/><circle cx="340" cy="158" r="10" fill="#fff"/><circle cx="270" cy="160" r="6" fill="#1b1718"/><circle cx="338" cy="160" r="6" fill="#1b1718"/>
 <ellipse cx="304" cy="186" rx="13" ry="9" fill="#2b2728"/><path d="M304 195v6M286 203q9 10 18-2 9 12 18 2" fill="none" stroke="#2b2728" stroke-width="4" stroke-linecap="round"/><circle cx="236" cy="196" r="13" fill="#f4a6a0" opacity=".7"/><circle cx="372" cy="196" r="13" fill="#f4a6a0" opacity=".7"/>
 <path d="M222 92C240 22 320-6 392 44c14 10 20 30 14 44-22-18-34-10-30 8z" fill="url(#gR)"/><rect x="212" y="76" width="184" height="34" rx="17" fill="url(#gS)"/><circle cx="406" cy="96" r="20" fill="url(#gS)"/></g>
 ${tree(128,58,1.55)}<path d="M128 34l8 17 19 2-14 13 4 19-17-9-17 9 4-19-14-13 19-2z" fill="url(#gY)"/><circle cx="104" cy="168" r="9" fill="url(#gR)"/><circle cx="158" cy="250" r="10" fill="url(#gY)"/><circle cx="84" cy="340" r="11" fill="url(#gR)"/><circle cx="150" cy="345" r="9" fill="url(#gS)"/>
 <path d="M226 262c-34 4-56 24-50 44 6 18 34 12 56 4z" fill="url(#gR)"/><circle cx="180" cy="296" r="20" fill="url(#gK)"/>`)
};
})();

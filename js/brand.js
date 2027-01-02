/* Logos, icons and the drawn scene of each property. */
const ic = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

const D_MARK = `<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M493 190H630A141 144 0 0 1 630 478H493"/><path d="M523 190V433Q592 370 632 287Q672 368 735 425"/><path d="M525 477Q592 420 632 346Q664 406 711 448"/></g>`;

/** Compact mark, used on small surfaces and as the favicon shape. */
function mark(p, cls) {
  return p === 'davoni'
    ? `<svg class="${cls || ''}" viewBox="484 180 296 306" role="img" aria-label="Davoni">${D_MARK}</svg>`
    : `<svg class="${cls || ''}" viewBox="270 10 1130 830" role="img" aria-label="Namkhan"><path d="M325 398A540 540 0 0 1 1350 440" fill="none" stroke="var(--logo1,#FBF6DF)" stroke-width="30" stroke-linecap="round"/><path fill="var(--logo2,#F2C84B)" fill-rule="evenodd" d="${ART.sun}"/><path transform="translate(-300 -130)" fill="var(--logo3,#B9DCD2)" fill-rule="evenodd" d="${ART.water}"/></svg>`;
}
/** Full logo as supplied. */
function logo(p, cls) {
  return p === 'davoni'
    ? `<svg class="${cls || ''}" viewBox="392 180 480 484" role="img" aria-label="Davoni Hotel Cafe Bar">${D_MARK}<path transform="translate(392 180) scale(.25)" fill="currentColor" fill-rule="evenodd" d="${ART.davoni}"/></svg>`
    : `<svg class="${cls || ''}" viewBox="20 20 1590 910" role="img" aria-label="Namkhan Rivora Resort"><path fill="var(--logo1,#FBF6DF)" fill-rule="evenodd" d="${ART.cream}"/><path fill="var(--logo2,#F2C84B)" fill-rule="evenodd" d="${ART.sun}"/><path fill="var(--logo3,#B9DCD2)" fill-rule="evenodd" d="${ART.water}"/><path fill="var(--logo4,#E9D38C)" fill-rule="evenodd" d="${ART.gold}"/></svg>`;
}
/** The app's own icon, both marks together, smaller when k < 1. img/build.js draws the picture files from it. */
const appIcon = (cls, k = 1) => `<svg class="${cls || ''}" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" fill="#12264A"/><path d="M0 256H512V512H0z" fill="#1F4A38"/><g transform="translate(${256 - 256 * k} ${256 - 256 * k}) scale(${k})"><g transform="translate(-198 -98) scale(.72)" color="#E3C27F">${D_MARK.replace('stroke-width="7"', 'stroke-width="13"')}</g><g transform="translate(30 263) scale(.27)"><path d="M325 398A540 540 0 0 1 1350 440" fill="none" stroke="#FBF6DF" stroke-width="36" stroke-linecap="round"/><path fill="#F2C84B" fill-rule="evenodd" d="${ART.sun}"/><path transform="translate(-300 -130)" fill="#B9DCD2" fill-rule="evenodd" d="${ART.water}"/></g></g></svg>`;
/** One-line version for the header. */
function headLogo(p) {
  return p === 'davoni'
    ? `${mark(p, 'hl-m')}<svg class="hl-w" viewBox="20 1400 1880 530" role="img" aria-label="Davoni Hotel Cafe Bar"><path fill="currentColor" fill-rule="evenodd" d="${ART.davoni}"/></svg>`
    : logo(p, 'hl-full');
}

const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

function scene(p, box) {
  const vb = box || '0 0 900 1000';
  if (p === 'davoni') {
    const lit = '0110101101001011010110010110100101101011'.split('');
    const win = (x, y, i) => `<rect x="${x}" y="${y}" width="20" height="30" fill="${lit[i % 40] === '1' ? '#F1CF8B' : '#24406B'}"/>`;
    return `<svg class="scene" viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1629"/><stop offset=".65" stop-color="#1D3459"/><stop offset="1" stop-color="#45608C"/></linearGradient><linearGradient id="dl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A6"/><stop offset="1" stop-color="#D7A95C"/></linearGradient></defs>
<rect width="900" height="1000" fill="url(#dn)"/>
${rep(26, i => `<circle cx="${(i * 197 + 40) % 900}" cy="${(i * 83 + 20) % 430}" r="${i % 4 ? 1.4 : 2.4}" fill="#F1DDB3" opacity="${.35 + (i % 5) * .12}"/>`)}
<path d="M0 760Q150 700 290 560Q400 690 520 640Q640 560 720 480Q800 600 900 650V1000H0z" fill="#29446F"/>
<path d="M0 860Q190 760 330 640Q430 790 560 790Q690 740 780 660Q840 740 900 770V1000H0z" fill="#1B3156"/>
<path d="M60 822Q210 740 330 628Q412 752 520 800" fill="none" stroke="#D9B77A" stroke-width="5" stroke-linecap="round"/>
<path d="M130 832Q240 772 330 690Q392 782 460 826" fill="none" stroke="#D9B77A" stroke-width="5" stroke-linecap="round" opacity=".6"/>
<path d="M520 560h220v380h-220z" fill="#122443"/><path d="M740 560h54v380h-54z" fill="#0C1A33"/><path d="M506 548h302v14h-302z" fill="#D9B77A"/><path d="M590 510h78v38h-78z" fill="#122443"/>
<g transform="translate(596 512) scale(.11) translate(-400 -180)" color="#F1CF8B">${D_MARK}</g>
${rep(24, i => win(540 + (i % 6) * 32, 584 + Math.floor(i / 6) * 58, i))}
<path d="M520 836h220v104h-220z" fill="url(#dl)"/><path d="M508 816h244l14 34H494z" fill="#EFE3C8"/>${rep(6, i => `<path d="M${514 + i * 42} 816h20l${2 - i * .4} 34h-22z" fill="#1B3156"/>`)}
<path d="M560 862h50v78h-50zM650 862h50v78h-50z" fill="#8E6A33"/><path d="M566 868h38v72h-38zM656 868h38v72h-38z" fill="#FFF0CC"/>
<path d="M0 940h900v60H0z" fill="#0B1629"/><path d="M430 940h370l60 60H370z" fill="#D9B77A" opacity=".16"/>
${rep(3, i => `<path d="M${90 + i * 130} 940v-84" stroke="#0B1629" stroke-width="7"/><ellipse cx="${90 + i * 130}" cy="826" rx="25" ry="54" fill="#14294A"/><path d="M${90 + i * 130} 774a25 54 0 0 1 0 105" fill="#22406B"/>`)}
</svg>`;
  }
  const palm = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${f * s} ${s})"><path d="M0 0Q-14-110 14-214l13 4Q8-104 16 0z" fill="#5B4A2A"/>${[[-150, -190], [-120, -290], [-30, -330], [80, -310], [150, -240], [150, -150]].map(([a, b], i) => `<path d="M18-214Q${a * .5} ${b - 34} ${a} ${b + 60}Q${a * .45 + 8} ${b + 20} 18-206z" fill="${i % 2 ? '#1F4A31' : '#2F6A42'}"/>`).join('')}</g>`;
  return `<svg class="scene" viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="nn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3B2C"/><stop offset=".42" stop-color="#4C8069"/><stop offset=".66" stop-color="#F3E3A9"/></linearGradient><linearGradient id="nr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8EBDD"/><stop offset="1" stop-color="#5FA093"/></linearGradient></defs>
<rect width="900" height="1000" fill="url(#nn)"/>
<g transform="translate(470 640)">${rep(11, i => `<path d="M-6-${i % 2 ? 172 : 178}L-3-${i % 2 ? 236 : 282}h6L6-${i % 2 ? 172 : 178}z" fill="#F7D66B" transform="rotate(${-80 + i * 16})"/>`)}<circle r="142" fill="#F2C84B"/><path d="M0-142a142 142 0 0 1 0 284a175 175 0 0 0 0-284" fill="#FBE08A"/></g>
<path d="M0 640Q120 520 260 560Q380 600 470 640Q620 560 760 520Q850 520 900 560V800H0z" fill="#7FAE8B"/>
<path d="M0 700Q160 600 330 690Q520 740 640 660Q780 590 900 650V820H0z" fill="#4B8461"/>
<path d="M0 742Q220 700 420 748Q660 770 900 720V840H0z" fill="#2B5C40"/>
<path d="M0 768h900v232H0z" fill="url(#nr)"/><path d="M400 768h140l60 60-120 44 90 50-60 78H330l70-90-60-50z" fill="#F7E39C" opacity=".55"/>
${[[60, 822, 1], [420, 850, .9], [180, 900, 1.2], [560, 930, 1.1], [20, 968, 1.2]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6Q80-14 160 0T330-6Q240 20 160 12T0 6z" fill="#F4FBF3" opacity=".6"/>`).join('')}
<g transform="translate(300 850)"><path d="M-130-22Q0 26 190-34L172-6Q60 34-96 20z" fill="#4A2E18"/><path d="M-130-22Q0 26 190-34l-5 9Q10 34-124-12z" fill="#8C5A2E"/><path d="M-62-10v-58Q10-88 84-68v52" fill="none" stroke="#4A2E18" stroke-width="6"/><path d="M-78-62Q10-100 100-66L92-52Q10-82-70-48z" fill="#F2C84B"/><path d="M-90 34Q40 52 170 20Q40 74-90 34z" fill="#1F4A3F" opacity=".35"/></g>
<g transform="translate(640 770)"><path d="M10 0v58M80 0v58M160 0v58M220 0v58" stroke="#4A2E18" stroke-width="8"/><path d="M-10-10h250v14H-10z" fill="#8C5A2E"/><path d="M10-90h200v80H10z" fill="#C98F4E"/><path d="M130-90h80v80h-80z" fill="#A87238"/><path d="M40-70h36v60H40zM100-66h36v34h-36z" fill="#FFE9A8"/><path d="M-26-84L110-172 246-84z" fill="#5C3B1E"/><path d="M110-172L246-84H140z" fill="#432A14"/></g>
${palm(70, 1000, 1.45, 1)}${palm(880, 1010, 1.2, -1)}
<path d="M0 1000v-70q50-34 90 0q40-46 90 4q30-20 70 66zM900 1000v-56q-60-36-100 10q-50-20-80 46z" fill="#1F3B2C"/></svg>`;
}

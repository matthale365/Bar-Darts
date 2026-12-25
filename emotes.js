/* Emotes: one pub bull in six moods, on beer coasters. Each is a 200 x 200 SVG drawing.
   tune = [pitch, length, delay, shape, slide to] for each note. */
const EMOTES = (() => {
  const INK = '#2a120a', st = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const both = s => s + `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  const coaster = (a, b) => {
    let d = ''; for (let i = 0; i < 24; i++) { const t = i / 24 * 6.2832, u = (i + 1) / 24 * 6.2832, m = (t + u) / 2, p = (r, q) => `${(100 + Math.cos(q) * r).toFixed(1)} ${(104 + Math.sin(q) * r).toFixed(1)}`; d += (i ? '' : 'M' + p(89, t)) + `Q${p(98, m)} ${p(89, u)}`; }
    return `<path d="${d}Z" fill="${INK}" opacity=".35" transform="translate(3 6)"/><path d="${d}Z" fill="${a}" stroke="${INK}" stroke-width="3.5"/><circle cx="100" cy="104" r="80" fill="${b}"/><circle cx="100" cy="104" r="80" fill="url(#em-lit)"/><circle cx="100" cy="104" r="74" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="5 6"/>`;
  };
  const dart = (t, k = '#d42a1e') => `<g transform="${t}"><path d="M0 0L22 -2.5V2.5Z" fill="#dfe3ea" ${st} stroke-width="2.5"/><path d="M20 -5H48L52 -2.5V2.5L48 5H20Z" fill="url(#em-brass)" ${st} stroke-width="3"/><path d="M27 -5V5M33 -5V5M39 -5V5" stroke="#7d5216" stroke-width="2"/><path d="M52 0H66" stroke="${INK}" stroke-width="5"/><path d="M60 0L70 -13H90L84 0L90 13H70Z" fill="${k}" ${st} stroke-width="3"/><path d="M70 -13H77L70 0L77 13H70L60 0Z" fill="#fff3dc"/><path d="M60 0H84" stroke="${INK}" stroke-width="2.5"/></g>`;
  const mug = (t, cls = '') => `<g transform="${t}"><g class="${cls}"><path d="M40 14H54C64 14 64 46 54 46H40" fill="none" stroke="${INK}" stroke-width="13"/><path d="M40 14H54C64 14 64 46 54 46H40" fill="none" stroke="#f0dcae" stroke-width="6"/><path d="M-2 4H44L41 58C41 62 38 64 34 64H8C4 64 1 62 1 58Z" fill="url(#em-beer)" ${st}/><path d="M10 14V54M21 14V55M32 14V54" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/><path d="M-5 6C-10 -6 2 -12 7 -8C10 -18 24 -18 27 -9C34 -15 48 -9 46 3C48 12 38 14 35 9C32 18 22 16 20 10C16 17 8 16 7 9C3 13 -4 12 -5 6Z" fill="#fff8e8" ${st}/><path d="M3 -1C5 -5 11 -5 13 -2M25 -4C29 -7 35 -5 36 -1" fill="none" stroke="#dcc79c" stroke-width="2.5" stroke-linecap="round"/></g></g>`;
  // the parts that never change
  const back = both(`<path d="M66 66C40 66 12 50 17 13C28 33 48 42 80 43Z" fill="url(#em-horn)" ${st}/><path d="M22 27C31 42 48 51 70 54" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/>
    <g class="ear"><path d="M60 84C44 64 20 66 7 82C18 102 42 106 60 98Z" fill="url(#em-fur)" ${st}/><path d="M50 87C40 77 27 77 18 84C28 95 41 96 50 93Z" fill="#c9776a"/></g>`);
  const skull = (f = 'em-fur') => `<path d="M100 36C138 36 154 60 151 90C149 112 142 126 137 146C131 172 118 186 100 186C82 186 69 172 63 146C58 126 51 112 49 90C46 60 62 36 100 36Z" fill="url(#${f})" ${st}/>
    <path d="M58 92C54 66 66 47 88 43" fill="none" stroke="#ffd9a0" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>
    <path d="M147 82C148 108 137 128 133 146" fill="none" stroke="#2a0c04" stroke-opacity=".3" stroke-width="9" stroke-linecap="round"/>
    <path d="M91 62C95 78 95 96 88 114H112C105 96 105 78 109 62Z" fill="#fff0d6" opacity=".85"/>`;
  const tuft = `<path d="M66 56C56 38 68 24 82 30C82 14 102 10 107 24C118 12 136 22 131 36C145 38 144 56 133 60C131 50 123 48 118 54C117 62 111 68 104 70C105 60 100 54 95 56C93 64 86 68 79 67C82 58 75 51 66 56Z" fill="url(#em-hair)" ${st}/><path d="M74 42C78 36 84 36 88 41M99 31C104 28 110 32 110 38M120 34C126 34 129 39 128 44" fill="none" stroke="#c4824a" stroke-width="3.5" stroke-linecap="round"/>`;
  const muzzle = `<path d="M100 114C130 112 149 126 148 148C147 173 126 189 100 189C74 189 53 173 52 148C51 126 70 112 100 114Z" fill="url(#em-muz)" ${st}/><path d="M64 139C68 126 80 121 93 121" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`;
  const nose = both(`<path d="M72 133C74 125 87 125 88 133C88 140 74 142 72 133Z" fill="#5a2418"/><path d="M74 131C77 127 84 127 86 131" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
  const ring = `<path d="M92 135C86 153 114 153 108 135" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M92 135C86 153 114 153 108 135" fill="none" stroke="url(#em-brass)" stroke-width="5.5" stroke-linecap="round"/><path d="M93 142C94 146 97 147 99 147" fill="none" stroke="#fff6d8" stroke-width="2" stroke-linecap="round"/>`;
  const eye = (x, y, rx, ry, px, py, pr) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fffdf4" ${st}/><circle cx="${x + px}" cy="${y + py}" r="${pr}" fill="${INK}"/><circle cx="${x + px - pr * .35}" cy="${y + py - pr * .4}" r="${pr * .36}" fill="#fff"/>`;
  const brow = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6b3415" stroke-width="6.5" stroke-linecap="round"/>`;
  const head = (inner, cls, f) => `<g class="${cls}">${back}${skull(f)}${inner}</g>`;
  const drop = (x, y, k = 1, c = '') => `<g transform="translate(${x} ${y}) scale(${k})"><path class="${c}" d="M0 -12C7 -2 9 2 9 6C9 12 5 15 0 15C-5 15 -9 12 -9 6C-9 2 -7 -2 0 -12Z" fill="url(#em-tear)" ${st} stroke-width="3"/></g>`;

  const laugh = coaster('#a81f17', '#ffd257') + head(
    `<path d="M62 98C67 84 84 84 90 97M110 97C116 84 133 84 138 98" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M60 106L68 102M140 106L132 102" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` +
    brow('M60 76Q72 64 86 72') + brow('M140 76Q128 64 114 72') + tuft + muzzle +
    `<g class="jaw"><path d="M64 148C80 156 120 156 136 148C138 178 122 197 100 197C78 197 62 178 64 148Z" fill="#5e0f12" ${st}/><path d="M67 150C82 157 118 157 133 150L131 161C116 167 84 167 69 161Z" fill="#fffdf4"/><path d="M89 156V165M100 157V166M111 156V165" stroke="#d8cbb0" stroke-width="2"/><path d="M76 184C82 170 95 172 100 177C105 172 118 170 124 184C118 193 109 195 100 195C91 195 82 193 76 184Z" fill="#ee6b62"/><path d="M100 178V190" stroke="#b93a3a" stroke-width="3" stroke-linecap="round"/></g>` + nose + ring, 'e-laugh') +
    `<g class="fly">${drop(33, 112, .95, 'spl')}${drop(167, 112, .95, 'spr')}</g>`;

  const angry = coaster('#5a0d08', '#ff9a3c') + head(
    eye(77, 95, 15, 13, 4, 3, 4.5) + eye(123, 95, 15, 13, -4, 3, 4.5) +
    brow('M59 78L93 94') + brow('M141 78L107 94') + tuft +
    `<g class="vein"><path d="M126 46C132 50 132 56 127 60M144 46C138 50 138 56 143 60M127 44C131 49 139 49 143 44M127 63C131 58 139 58 143 63" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M126 46C132 50 132 56 127 60M144 46C138 50 138 56 143 60M127 44C131 49 139 49 143 44M127 63C131 58 139 58 143 63" fill="none" stroke="#c40f0f" stroke-width="4" stroke-linecap="round"/></g>` + muzzle +
    `<path d="M66 159C76 150 124 150 134 159C137 170 132 179 124 180C108 175 92 175 76 180C68 179 63 170 66 159Z" fill="#fffdf4" ${st}/><path d="M66 167C88 161 112 161 134 167M80 154V178M93 152V176M107 152V176M120 154V178" fill="none" stroke="${INK}" stroke-width="3"/>` +
    `<g>${'<path d="M40 176L78 166L80 173L46 187Z" fill="url(#em-brass)" ' + st + '/>'}<path d="M40 176L24 170L14 186L30 196L46 187Z" fill="#2f7fd6" ${st}/><path d="M122 166L158 156L180 152L160 165L124 174Z" fill="url(#em-brass)" ${st}/><path d="M158 156L182 151L160 165Z" fill="#dfe3ea" ${st} stroke-width="3"/></g>` + nose + ring, 'e-angry', 'em-rage') +
    `<g class="steam">${[[-1, 34], [1, 166]].map(([s, x]) => `<g transform="translate(${x} 128) scale(${s} 1)"><path class="pf" d="M-20 8C-24 -2 -14 -8 -7 -5C-5 -15 9 -15 11 -6C21 -10 29 0 22 8C24 17 12 20 7 14C2 21 -8 19 -8 13C-13 16 -20 14 -20 8Z" fill="#fff8ee" ${st}/></g>`).join('')}</g>`;

  const cry = coaster('#1f4d86', '#8cc7ee') + head(
    eye(76, 97, 17, 18, 2, 3, 10) + eye(124, 97, 17, 18, -2, 3, 10) + both(`<circle cx="82" cy="105" r="3.4" fill="#fff"/><path d="M60 104C64 114 88 114 92 104C90 112 84 116 76 116C68 116 62 112 60 104Z" fill="#8fd0ff" stroke="${INK}" stroke-width="2"/>`) +
    brow('M57 80Q68 74 88 64') + brow('M143 80Q132 74 112 64') + tuft + muzzle +
    `<path class="lip" d="M74 173C80 155 92 160 100 160C108 160 120 155 126 173C118 167 110 171 100 171C90 171 82 167 74 173Z" fill="#7a1c1c" ${st}/><path d="M84 180Q100 174 116 180" fill="none" stroke="#a5664c" stroke-width="4" stroke-linecap="round"/>` + nose + ring +
    both(`<path d="M66 113C58 128 53 146 50 172" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M66 113C58 128 53 146 50 172" fill="none" stroke="#6fc0fb" stroke-width="10" stroke-linecap="round"/><path class="run" d="M66 113C58 128 53 146 50 172" fill="none" stroke="#e4f6ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 13"/>`), 'e-cry') +
    mug('translate(128 142) scale(.92)', 'catch') + `<g class="fly">${drop(150, 126, .62, 'drip')}</g>`;

  const smug = coaster('#123f2a', '#6fc98a') + head(
    eye(77, 95, 16, 15, 6, 2, 6) + eye(123, 95, 16, 15, 6, 2, 6) +
    `<path d="M59 96C59 76 95 76 95 96C84 91 70 91 59 96Z" fill="#8a4520" ${st}/><path d="M105 94C105 76 141 76 141 94C130 90 116 90 105 94Z" fill="#8a4520" ${st}/>` + brow('M58 77Q74 74 92 80') + `<g class="up">${brow('M108 67Q124 52 142 66')}</g>` + tuft + muzzle +
    `<path d="M72 166C90 176 118 174 134 154" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/><path d="M130 149C137 150 140 155 139 161" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M84 178Q98 183 112 178" fill="none" stroke="#a5664c" stroke-width="4" stroke-linecap="round"/>` + nose + ring + `<g class="pick">${dart('translate(80 169) rotate(166) scale(.86)', '#8b3fe8')}</g>`, 'e-smug') +
    `<path class="twk" d="M166 62L171 76L185 81L171 86L166 100L161 86L147 81L161 76Z" fill="#fff6c9" ${st} stroke-width="3"/>`;

  const shock = coaster('#4a2a86', '#c5a2f5') + head(
    `<g class="pop1">${eye(74, 92, 21, 25, 1, 1, 4.5)}${eye(126, 92, 21, 25, -1, 1, 4.5)}</g>` + `<g class="up">${brow('M54 58Q66 44 84 54')}${brow('M146 58Q134 44 116 54')}</g>` + tuft + muzzle +
    `<g class="jaw"><path d="M80 158C86 148 114 148 120 158C126 180 118 200 100 200C82 200 74 180 80 158Z" fill="#5e0f12" ${st}/><path d="M83 157C92 151 108 151 117 157L116 163C106 159 94 159 84 163Z" fill="#fffdf4"/><path d="M85 189C89 178 111 178 115 189C111 197 106 198 100 198C94 198 89 197 85 189Z" fill="#ee6b62"/></g>` + nose + ring, 'e-shock') +
    `<g class="stuck">${dart('translate(114 38) rotate(-33) scale(.78)')}</g><path d="M97 14L92 2M112 12L114 0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + `<g class="fly">${drop(38, 62, .75, 'swl')}</g>`;

  const cheers = coaster('#8d5a12', '#f7e2ae') + head(
    eye(77, 95, 16, 17, 3, 0, 8) + `<path d="M108 98C114 86 132 86 138 98" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + brow('M59 75Q73 61 90 72') + brow('M141 80Q126 72 110 80') + tuft + muzzle +
    `<path d="M68 152C84 160 116 160 132 152C132 174 118 184 100 184C82 184 68 174 68 152Z" fill="#5e0f12" ${st}/><path d="M71 154C86 161 114 161 129 154L127 163C113 168 87 168 73 163Z" fill="#fffdf4"/><path d="M83 178C90 169 110 169 117 178C111 183 89 183 83 178Z" fill="#ee6b62"/>` + nose + ring +
    `<ellipse cx="60" cy="116" rx="9" ry="6" fill="#e2543a" opacity=".5"/><ellipse cx="140" cy="116" rx="9" ry="6" fill="#e2543a" opacity=".5"/>`, 'e-cheers') +
    mug('translate(143 122) rotate(9) scale(1.02)', 'raise') + `<g class="fly">${[[152, 104, 4.5], [170, 95, 6.5], [188, 106, 4]].map(([x, y, r]) => `<circle class="fizz" cx="${x}" cy="${y}" r="${r}" fill="#fff8e8" ${st} stroke-width="3"/>`).join('')}</g>`;

  const wrap = s => `<svg viewBox="-4 -6 208 216" aria-hidden="true">${s}</svg>`;
  return [
    { name: 'Laughing', svg: wrap(laugh), tune: [[520, .09, 0, 'square'], [440, .09, .13, 'square'], [520, .09, .26, 'square'], [440, .09, .39, 'square'], [350, .2, .52, 'square']] },
    { name: 'Angry', svg: wrap(angry), tune: [[120, .5, 0, 'sawtooth', 70], [105, .5, .06, 'square', 60]] },
    { name: 'Crying', svg: wrap(cry), tune: [[620, .3, 0, 'triangle', 420], [560, .3, .34, 'triangle', 380], [500, .6, .68, 'triangle', 230]] },
    { name: 'Smug', svg: wrap(smug), tune: [[330, .14, 0, 'triangle', 392], [440, .35, .2, 'triangle', 587]] },
    { name: 'Shocked', svg: wrap(shock), tune: [[260, .28, 0, 'sine', 1250], [1250, .1, .3, 'square', 900]] },
    { name: 'Cheers', svg: wrap(cheers), tune: [[1568, .5, 0, 'sine'], [2093, .7, .05, 'sine'], [784, .16, .3, 'triangle'], [1047, .3, .44, 'triangle']] }];
})();
// shared paint, referenced by every drawing
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="em-fur" cx=".36" cy=".24" r=".9"><stop offset="0" stop-color="#d98a4e"/><stop offset=".45" stop-color="#a4562a"/><stop offset="1" stop-color="#5a2611"/></radialGradient>
<radialGradient id="em-rage" cx=".36" cy=".24" r=".9"><stop offset="0" stop-color="#ff7a4a"/><stop offset=".45" stop-color="#d3331c"/><stop offset="1" stop-color="#7a0f0a"/></radialGradient>
<radialGradient id="em-muz" cx=".36" cy=".2" r=".95"><stop offset="0" stop-color="#ffe9cd"/><stop offset=".55" stop-color="#eebd92"/><stop offset="1" stop-color="#b87250"/></radialGradient>
<linearGradient id="em-horn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b4522"/><stop offset=".3" stop-color="#e6c78e"/><stop offset="1" stop-color="#fff4da"/></linearGradient>
<linearGradient id="em-hair" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#8a4a22"/><stop offset="1" stop-color="#3c1709"/></linearGradient>
<linearGradient id="em-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".5" stop-color="#dda436"/><stop offset="1" stop-color="#8a5c18"/></linearGradient>
<linearGradient id="em-beer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffcf4d"/><stop offset=".5" stop-color="#f2a11d"/><stop offset="1" stop-color="#b8660c"/></linearGradient>
<linearGradient id="em-tear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f8ff"/><stop offset="1" stop-color="#4aa8f0"/></linearGradient>
<radialGradient id="em-lit" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1500" stop-opacity=".35"/></radialGradient>
</defs></svg>`);

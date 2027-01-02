/* Chart symbols, drawn to match the FAA Chart Users' Guide (July 2026). Used by questions with a "pic" and by the Learn more window. */
(() => {
  const B = "#1B75BB", M = "#9B2D8E", box = (w, h, x) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${x}</svg>`;
  const ring = (c, d) => box(200, 110, `<path d="M10 100 A92 92 0 0 1 190 100" fill="none" stroke="${c}" stroke-width="7" ${d ? 'stroke-dasharray="15 8"' : ""}/>`);
  const frac = (c, a, b) => box(200, 110, `<g fill="${c}" font-family="Arial,sans-serif" font-weight="700" font-size="46" text-anchor="middle"><text x="100" y="46">${a}</text><text x="100" y="101">${b}</text></g><path d="M68 56H132" stroke="${c}" stroke-width="5"/>`);
  const band = (c, id) => box(200, 110, `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="M10 30H190V78H10Z" fill="url(#${id})"/>`);
  const apt = (c, x) => box(200, 110, `<circle cx="100" cy="56" r="29" fill="${c}"/><path d="M85 72L115 40M100 76V36" stroke="#fff" stroke-width="7"/>${x}`);
  const ticks = c => `<path d="M100 17V27M100 85V95M61 56H71M129 56H139" stroke="${c}" stroke-width="10"/>`;
  const tower = (x, a, b) => box(200, 110, `<g fill="none" stroke="${B}" stroke-width="6">${x}</g><circle cx="55" cy="88" r="4.5" fill="${B}"/><g fill="${B}" font-family="Arial,sans-serif" font-style="italic" font-weight="700" font-size="32"><text x="88" y="50">${a}</text><text x="88" y="88">(${b})</text></g>`);
  // points on a dial, in degrees clockwise from the top
  const at = (r, d) => `${(100 + r * Math.sin(d * Math.PI / 180)).toFixed(1)} ${(85 - r * Math.cos(d * Math.PI / 180)).toFixed(1)}`;
  const arc = (r, a, b) => `M${at(r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${at(r, b)}`, ray = (a, b, d) => `M${at(a, d)}L${at(b, d)}`;
  // airport signs, markings and lights, drawn from the figures in AIM 2-1 and 2-3
  const sign = (bg, fg, t, edge) => box(200, 110, `<path d="M28 20H172V80H28Z" fill="${bg}" stroke="#0B1520" stroke-width="3"/>${edge ? `<path d="M35 27H165V73H35Z" fill="none" stroke="${fg}" stroke-width="3"/>` : ""}<path d="M55 80V100M145 80V100" stroke="#59636E" stroke-width="6"/><text x="100" y="66" fill="${fg}" font-family="Arial,sans-serif" font-weight="700" font-size="44" text-anchor="middle">${t}</text>`);
  const plane = (x, y) => `<g transform="translate(${x} ${y})" fill="#fff"><path d="M-3 -15Q0 -20 3 -15V14H-3Z"/><path d="M-24 -6H24V1H-24ZM-9 9H9V14H-9Z"/></g>`;
  const lamp = (c, x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c === "R" ? "#E02020" : "#fff"}"/><text x="${x}" y="${y + 5}" fill="${c === "R" ? "#fff" : "#0B1520"}" font-family="Arial,sans-serif" font-weight="700" font-size="14" text-anchor="middle">${c}</text>`;
  const night = x => box(200, 110, `<path d="M0 0H200V110H0Z" fill="#14202B"/>${x}`);
  const papi = s => night(`<path d="M128 110L146 8H166L190 110Z" fill="#3A434C"/>${[...s].map((c, i) => lamp(c, 20 + i * 29, 58, 12)).join("")}`);
  const vasi = (far, near) => night(`<path d="M116 110L138 8H160L188 110Z" fill="#3A434C"/>${lamp(far, 48, 36, 12) + lamp(far, 80, 36, 12) + lamp(near, 34, 80, 12) + lamp(near, 66, 80, 12)}`);
  const gun = (c, t, f) => night(`<circle cx="100" cy="42" r="26" fill="${c}"/>${f ? `<g stroke="${c}" stroke-width="5"><path d="M60 42H46M140 42H154M72 14L62 5M128 14L138 5M72 70L62 79M128 70L138 79"/></g>` : ""}<text x="100" y="100" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="17" text-anchor="middle">${t}</text>`);
  window.PICS = {
    "sg-hold": sign("#C8102E", "#fff", "15-33"), "sg-loc": sign("#0B1520", "#FFCB05", "A", 1), "sg-dir": sign("#FFCB05", "#0B1520", "B \u2192"), "sg-dist": sign("#0B1520", "#fff", "3"),
    "mk-hold": box(200, 110, `<path d="M0 0H200V110H0Z" fill="#6B7480"/><path d="M0 0H200V16H0Z" fill="#2B333B"/><text x="100" y="13" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="12" text-anchor="middle">RUNWAY</text><g stroke="#FFD400" stroke-width="5"><path d="M0 28H200M0 38H200" stroke-dasharray="16 11"/><path d="M0 48H200M0 58H200M100 62V76"/></g>${plane(100, 92)}`),
    "mk-move": box(200, 110, `<path d="M0 0H200V110H0Z" fill="#6B7480"/><g stroke="#FFD400" stroke-width="5"><path d="M0 36H200" stroke-dasharray="16 11"/><path d="M0 48H200"/></g>${plane(100, 84)}<text x="100" y="22" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="14" text-anchor="middle">TAXIWAY</text>`),
    "mk-disp": box(200, 110, `<path d="M0 12H200V98H0Z" fill="#3A434C"/><g stroke="#fff" stroke-width="5" fill="none"><path d="M12 55H50M38 45L50 55L38 65M66 55H104M92 45L104 55L92 65"/></g><path d="M124 12H133V98H124Z" fill="#fff"/><g fill="#fff"><path d="M140 20H160V27H140ZM140 33H160V40H140ZM140 70H160V77H140ZM140 83H160V90H140Z"/></g><text x="180" y="55" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="24" text-anchor="middle" transform="rotate(90 180 55)" dy="8">17</text>`),
    "mk-x": box(200, 110, `<path d="M0 0H200V110H0Z" fill="#8FA383"/><path d="M62 110L86 0H114L138 110Z" fill="#3A434C"/><path d="M76 42L124 92M124 42L76 92" stroke="#FFD400" stroke-width="11"/>`),
    "papi-4r": papi("RRRR"), "papi-2": papi("WWRR"), "papi-3w": papi("WWWR"), "vasi-on": vasi("R", "W"), "vasi-low": vasi("R", "R"),
    "lg-g": gun("#00A651", "STEADY GREEN"), "lg-gf": gun("#00A651", "FLASHING GREEN", 1), "lg-r": gun("#E02020", "STEADY RED"), "lg-rf": gun("#E02020", "FLASHING RED", 1), "lg-w": gun("#fff", "FLASHING WHITE", 1),
    "lg-rg": box(200, 110, `<path d="M0 0H200V110H0Z" fill="#14202B"/><circle cx="66" cy="42" r="26" fill="#E02020"/><circle cx="134" cy="42" r="26" fill="#00A651"/><text x="100" y="98" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="17" text-anchor="middle">RED, THEN GREEN</text>`),
    b: ring(B), c: ring(M), d: ring(B, 1), e: ring(M, 1),
    veil: box(200, 110, `<path d="M10 100 A110 110 0 0 1 190 100" fill="none" stroke="${M}" stroke-width="3"/><text x="100" y="92" fill="${M}" font-family="Arial,sans-serif" font-weight="700" font-size="22" text-anchor="middle">30 NM</text>`),
    m7: band(M, "gm"), b12: band(B, "gb"), balt: frac(B, "90", "20"), calt: frac(M, "70", "15"),
    dalt: box(200, 110, `<path d="M62 18H138V92H62Z" fill="none" stroke="${B}" stroke-width="5" stroke-dasharray="17 9"/><text x="100" y="71" fill="${B}" font-family="Arial,sans-serif" font-weight="700" font-size="44" text-anchor="middle">30</text>`),
    mef: box(200, 110, `<g fill="${B}" font-family="Arial,sans-serif" font-weight="700"><text x="46" y="92" font-size="92">12</text><text x="150" y="60" font-size="50">5</text></g>`),
    tower: tower('<path d="M36 92L55 50L74 92"/>', "1473", "394"), tower2: tower('<path d="M34 92Q53 74 55 18Q57 74 76 92"/>', "3368", "1529"),
    asi: `<svg viewBox="0 0 200 170" role="img" aria-label="Airspeed indicator with white, green and yellow arcs and a red line"><circle cx="100" cy="85" r="82" fill="#0B1520"/><g fill="none" stroke-width="10">
      <path d="${arc(60, 20, 165)}" stroke="#fff"/><path d="${arc(72, 45, 235)}" stroke="#1FA34A"/><path d="${arc(72, 235, 300)}" stroke="#FFC90E"/></g><path d="${ray(64, 79, 300)}" stroke="#F0302B" stroke-width="7"/>
      <path d="M100 85L${at(52, 140)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="85" r="7" fill="#fff"/><text x="100" y="64" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="13" text-anchor="middle">KNOTS</text></svg>`,
    cg: `<svg viewBox="0 0 200 110" role="img" aria-label="A balance point between a front limit and a back limit"><path d="M12 44H188" stroke="#0B1520" stroke-width="8" stroke-linecap="round"/><path d="M76 20V68M128 20V68" stroke="#B3261E" stroke-width="4" stroke-dasharray="7 4"/><path d="M102 48L90 72H114Z" fill="#00703C"/><g font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="#0B1520"><text x="12" y="32">NOSE</text><text x="188" y="32" text-anchor="end">TAIL</text><text x="72" y="88" text-anchor="end">front limit</text><text x="132" y="88">back limit</text><text x="102" y="88" text-anchor="middle" fill="#00703C">CG</text></g></svg>`,
    static: `<svg viewBox="0 0 328 262" role="img" aria-label="Outside air goes in the static port and through tubes to the altimeter, vertical speed and airspeed instruments. The pitot tube feeds only the airspeed."><g fill="none" stroke-width="6" stroke-linejoin="round">
      <path d="M40 176H267M64 176V104M164 176V104M264 176V104" stroke="${B}"/><path d="M190 232H308V82H296" stroke="#59636E" stroke-dasharray="9 5"/></g>
      <g fill="#fff" stroke="#0B1520" stroke-width="4"><circle cx="64" cy="66" r="38"/><circle cx="164" cy="66" r="38"/><circle cx="264" cy="66" r="38"/></g>
      <g stroke="#0B1520" stroke-width="4" stroke-linecap="round"><path d="M64 60V38M64 60L78 52M164 60H142M264 60L282 42"/></g>
      <g font-family="Arial,sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="#0B1520"><text x="64" y="84">Altimeter</text><text x="164" y="82">Vertical</text><text x="164" y="96">speed</text><text x="264" y="84">Airspeed</text></g>
      <circle cx="30" cy="176" r="11" fill="#0B1520"/>
      <g font-family="Arial,sans-serif" font-weight="700" font-size="14"><text x="16" y="206" fill="${B}">Static port: a small hole,</text><text x="16" y="223" fill="${B}">open to still air</text><text x="308" y="254" fill="#59636E" font-size="13" text-anchor="end">Pitot tube: airspeed only</text></g></svg>`,
    aptb: apt(B, ""), aptm: apt(M, ticks(M)), aptg: box(200, 110, `<circle cx="100" cy="56" r="27" fill="none" stroke="${M}" stroke-width="6"/>`)
  };
})();

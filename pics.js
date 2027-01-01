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
  window.PICS = {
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

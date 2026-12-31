/* Chart symbols, drawn to match the FAA Chart Users' Guide (July 2026). Used by questions with a "pic" and by the Learn more window. */
(() => {
  const B = "#1B75BB", M = "#9B2D8E", box = (w, h, x) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${x}</svg>`;
  const ring = (c, d) => box(200, 110, `<path d="M10 100 A92 92 0 0 1 190 100" fill="none" stroke="${c}" stroke-width="7" ${d ? 'stroke-dasharray="15 8"' : ""}/>`);
  const frac = (c, a, b) => box(200, 110, `<g fill="${c}" font-family="Arial,sans-serif" font-weight="700" font-size="46" text-anchor="middle"><text x="100" y="46">${a}</text><text x="100" y="101">${b}</text></g><path d="M68 56H132" stroke="${c}" stroke-width="5"/>`);
  const band = (c, id) => box(200, 110, `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="M10 30H190V78H10Z" fill="url(#${id})"/>`);
  const apt = (c, x) => box(200, 110, `<circle cx="100" cy="56" r="29" fill="${c}"/><path d="M85 72L115 40M100 76V36" stroke="#fff" stroke-width="7"/>${x}`);
  const ticks = c => `<path d="M100 17V27M100 85V95M61 56H71M129 56H139" stroke="${c}" stroke-width="10"/>`;
  const tower = (x, a, b) => box(200, 110, `<g fill="none" stroke="${B}" stroke-width="6">${x}</g><circle cx="55" cy="88" r="4.5" fill="${B}"/><g fill="${B}" font-family="Arial,sans-serif" font-style="italic" font-weight="700" font-size="32"><text x="88" y="50">${a}</text><text x="88" y="88">(${b})</text></g>`);
  window.PICS = {
    b: ring(B), c: ring(M), d: ring(B, 1), e: ring(M, 1),
    veil: box(200, 110, `<path d="M10 100 A110 110 0 0 1 190 100" fill="none" stroke="${M}" stroke-width="3"/><text x="100" y="92" fill="${M}" font-family="Arial,sans-serif" font-weight="700" font-size="22" text-anchor="middle">30 NM</text>`),
    m7: band(M, "gm"), b12: band(B, "gb"), balt: frac(B, "90", "20"), calt: frac(M, "70", "15"),
    dalt: box(200, 110, `<path d="M62 18H138V92H62Z" fill="none" stroke="${B}" stroke-width="5" stroke-dasharray="17 9"/><text x="100" y="71" fill="${B}" font-family="Arial,sans-serif" font-weight="700" font-size="44" text-anchor="middle">30</text>`),
    mef: box(200, 110, `<g fill="${B}" font-family="Arial,sans-serif" font-weight="700"><text x="46" y="92" font-size="92">12</text><text x="150" y="60" font-size="50">5</text></g>`),
    tower: tower('<path d="M36 92L55 50L74 92"/>', "1473", "394"), tower2: tower('<path d="M34 92Q53 74 55 18Q57 74 76 92"/>', "3368", "1529"),
    aptb: apt(B, ""), aptm: apt(M, ticks(M)), aptg: box(200, 110, `<circle cx="100" cy="56" r="27" fill="none" stroke="${M}" stroke-width="6"/>`)
  };
})();

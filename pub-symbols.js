// PUB drawing symbols, shared by pub-drawing.html (phone app) and pub-schematic.html (office sheet).
// Units are pt; the look follows the office's CAD drawings.
export const COLD = '#1f2fb5', HOT = '#e0201b';
export const SYM = 1.3;   // valve / meter / heater symbols 30% bigger than the first sample sizes
export const FONT = 'Arial,Helvetica,sans-serif';

export const f2 = v => (+v).toFixed(2);
export const ptsAttr = pts => pts.map(q => f2(q[0]) + ',' + f2(q[1])).join(' ');
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function txt(x, y, s, o = {}) {
  const size = o.size || 3.9, rot = o.rot ? ` rotate(${-o.rot})` : '';
  const deco = o.underline ? ' text-decoration="underline"' : '';
  return `<g transform="translate(${f2(x)},${f2(y)})${rot}"><text y="${f2(size * 0.355)}" text-anchor="${o.anchor || 'middle'}" font-family="${FONT}" font-size="${size}" font-weight="${o.bold ? 700 : 400}" fill="${o.fill || '#000'}"${deco}>${s}</text></g>`;
}
export function bowtie(c, d, L = 3.2 * SYM, h = 1.1 * SYM) {   // gate valve / stopcock
  const n = [-d[1], d[0]], p = (a, b) => [c[0] + d[0] * a + n[0] * b, c[1] + d[1] * a + n[1] * b];
  return `<path d="M${p(-L / 2, 0)}L${p(L / 2, 0)}" stroke="#fff" stroke-width="1.2" stroke-linecap="butt"/><path d="M${p(-L / 2, h)}L${p(L / 2, -h)}L${p(L / 2, h)}L${p(-L / 2, -h)}Z" fill="#fff" stroke="#000" stroke-width="0.3" stroke-linejoin="round"/>`;
}
export function checkValve(c, d, L = 2.6 * SYM, h = 1.1 * SYM) {
  const n = [-d[1], d[0]], p = (a, b) => [c[0] + d[0] * a + n[0] * b, c[1] + d[1] * a + n[1] * b];
  return `<path d="M${p(-L / 2, 0)}L${p(L / 2, 0)}" stroke="#fff" stroke-width="1.2" stroke-linecap="butt"/><path d="M${p(-L / 2, -h)}L${p(-L / 2, h)}L${p(L / 2, -h)}L${p(L / 2, h)}" fill="none" stroke="#000" stroke-width="0.3" stroke-linejoin="round"/>`;
}
export function breakMark(c, d) {   // "≈" : connects to the existing pipe
  const n = [-d[1], d[0]], w = 1.9 * SYM, out = [];
  for (const off of [-0.45 * SYM, 0.45 * SYM]) {
    const p = (a, b) => [c[0] + d[0] * (a + off) + n[0] * b, c[1] + d[1] * (a + off) + n[1] * b];
    out.push(`<path d="M${p(0, -w)}Q${p(-0.8 * SYM, -w / 2)} ${p(0, 0)}T${p(0, w)}" fill="none" stroke="#000" stroke-width="0.3"/>`);
  }
  return out.join('');
}
export function meterSym(c, size = 2.2 * SYM) {
  return `<circle cx="${f2(c[0])}" cy="${f2(c[1])}" r="${f2(size)}" fill="#fff" stroke="#000" stroke-width="0.4"/>` + txt(c[0], c[1], 'M', { size: 1.4 * size });
}
export function heaterSym(c, r = 3.3 * SYM) {
  return `<circle cx="${f2(c[0])}" cy="${f2(c[1])}" r="${f2(r)}" fill="#fff" stroke="${HOT}" stroke-width="0.84"/>` + txt(c[0], c[1], 'H', { size: 1.3 * r, bold: true });
}

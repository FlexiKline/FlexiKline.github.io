// Checks WCAG contrast of the brand colors defined as --fk-* variables in src/css/custom.css.
// Usage: node scripts/check-contrast.mjs        check, exit 1 on failure
//        node scripts/check-contrast.mjs shades  print Infima shades derived from each --fk-primary
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const css = readFileSync(
  fileURLToPath(new URL('../src/css/custom.css', import.meta.url)),
  'utf8',
);

function vars(selector) {
  const start = css.indexOf(selector);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  const out = {};
  for (const m of body.matchAll(/--fk-([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) out[m[1]] = m[2];
  return out;
}

const themes = {light: vars(':root'), dark: vars("[data-theme='dark']")};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const toHex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (hex, target, t) => toHex(rgb(hex).map((v, i) => v + (target[i] - v) * t));

if (process.argv[2] === 'shades') {
  for (const [name, t] of Object.entries(themes)) {
    const p = t.primary;
    console.log(`${name}:`);
    console.log(`  dark ${mix(p, [0, 0, 0], 0.1)}, darker ${mix(p, [0, 0, 0], 0.15)}, darkest ${mix(p, [0, 0, 0], 0.3)}`);
    console.log(`  light ${mix(p, [255, 255, 255], 0.1)}, lighter ${mix(p, [255, 255, 255], 0.15)}, lightest ${mix(p, [255, 255, 255], 0.3)}`);
  }
  process.exit(0);
}

// [foreground, background, minimum ratio]
const pairs = [
  ['text', 'bg', 4.5],
  ['text', 'surface', 4.5],
  ['text-muted', 'bg', 4.5],
  ['text-muted', 'surface', 4.5],
  ['text-muted', 'border', 4.5], // search box placeholder
  ['primary', 'bg', 4.5],
  ['primary', 'surface', 4.5],
  ['on-primary', 'primary', 4.5],
  ['accent', 'bg', 4.5],
  ['accent', 'surface', 4.5],
  ['on-accent', 'accent', 4.5],
];

let failed = 0;
for (const [name, t] of Object.entries(themes)) {
  for (const [fg, bg, min] of pairs) {
    if (!t[fg] || !t[bg]) {
      console.log(`FAIL ${name}: --fk-${fg} or --fk-${bg} is not defined`);
      failed++;
      continue;
    }
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(
      `${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(5)} ${fg.padEnd(10)} ${t[fg]} on ${bg.padEnd(7)} ${t[bg]}  ${r.toFixed(2)}:1 (min ${min})`,
    );
  }
}
console.log(failed ? `\n${failed} pair(s) below the minimum` : '\nall pairs pass');
process.exit(failed ? 1 : 0);

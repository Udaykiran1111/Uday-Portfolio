// Loads licensed font files dropped into src/assets/fonts (see the README there).
// SackersGothic*.woff2 and EngraversGothic*.woff2 are registered under the names
// 'Sackers Gothic' and 'Engravers Gothic', the first two fonts of --font-main,
// so they replace Montserrat with no other change.
const files = import.meta.glob('/src/assets/fonts/*.woff2', { eager: true, query: '?url', import: 'default' });

const families = { sackers: 'Sackers Gothic', engravers: 'Engravers Gothic' };
const weights = [[/thin/i, 100], [/light/i, 300], [/medium/i, 500], [/semi/i, 600], [/extra|black|heavy/i, 800], [/bold/i, 700]];

const css = Object.entries(files).map(([path, url]) => {
  const name = path.split('/').pop();
  const family = Object.entries(families).find(([key]) => name.toLowerCase().startsWith(key))?.[1];
  if (!family) return '';
  const weight = weights.find(([pattern]) => pattern.test(name))?.[1] ?? 400;
  return `@font-face { font-family: '${family}'; src: url('${url}') format('woff2'); font-weight: ${weight}; font-style: ${/italic/i.test(name) ? 'italic' : 'normal'}; font-display: swap; }`;
}).join('\n');

if (css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
}
